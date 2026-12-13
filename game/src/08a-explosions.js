    var blastResistance = function(id) {
        var type = blockTypes[id];
        if (!type || id === 0) {
            return 0;
        }
        if (type.blastResistance !== undefined) {
            return type.blastResistance;
        }
        if (isWater(id) || isLava(id)) {
            return 100;
        }
        if (type.hardness < 0 || type.name === "obsidian") {
            return 1200;
        }
        if (type.name === "stone" || type.name === "cobblestone" || type.name === "deepslate" ||
                type.name === "cobbled_deepslate" || type.name === "granite" || type.name === "diorite" ||
                type.name === "andesite" || type.name === "iron_block" || type.name === "gold_block" ||
                type.name === "diamond_block" || type.name === "emerald_block") {
            return 6;
        }
        if (type.name.indexOf("_ore") >= 0) {
            return 3;
        }
        if (type.plant || type.torch || type.fire) {
            return 0;
        }
        if (type.leaves) {
            return 0.2;
        }
        if (type.glass) {
            return 0.3;
        }
        if (type.log) {
            return 2;
        }
        if (type.wood || type.fence || type.fenceGate || type.name.indexOf("planks") >= 0 ||
                (type.slab || type.stair) && type.texture && type.texture.indexOf("planks") >= 0) {
            return 3;
        }
        return max(0, type.hardness || 0);
    };

    var explosionBlockDrops = function(id, state) {
        var type = blockTypes[id];
        var drops = [];
        var add = function(name, count) {
            if (name && itemTypes[name] && count > 0) {
                drops.push({id: name, count: count});
            }
        };
        if (type.glass) {
            return drops;
        }
        if (type.crop && type.cropAge !== undefined) {
            var crop = type.crop;
            if (type.cropAge === crop.maxAge) {
                add(crop.produce, 1);
                var seeds = 1;
                for (var roll = 0; roll < 3; roll++) {
                    if (random(1) < 4 / 7) {
                        seeds++;
                    }
                }
                add(crop.seed, seeds);
                if (crop.produce === "potato" && random(1) < 0.02) {
                    add("poisonous_potato", 1);
                }
            } else {
                add(crop.seed, 1);
            }
            return drops;
        }
        if (type.leaves) {
            var tree = type.leaves;
            if (!tree.hanging && random(1) < (tree.saplingChance || 0.05)) {
                add(tree.plantItem, 1);
            }
            if (random(1) < 0.02) {
                add("stick", 1 + floor(random(2)));
            }
            if (tree.apples && random(1) < 0.005) {
                add("apple", 1);
            }
            return drops;
        }
        if (id === 22) {
            if (random(1) < 0.125) {
                add("wheat_seeds", 1);
            }
        } else if (id === bookshelfId) {
            add("book", 3);
        } else if (id === snowBlockId || type.snowLayers) {
            add("snowball", type.snowLayers || 4);
        } else if (type.cropAge === undefined) {
            var name = type.farmland ? "dirt" : type.oreDrop ? type.oreDrop.drop :
                type.drop || blockDrops[id] || type.name;
            if (id === 18 && random(1) < 0.1) {
                name = "flint";
            }
            var count = type.slab && state && state.double ? 2 : type.oreDrop ? type.oreDrop.minDrop || 1 : 1;
            if (type.oreDrop && type.oreDrop.maxDrop) {
                count += floor(random(type.oreDrop.maxDrop - count + 1));
            }
            add(name, count);
        }
        return drops;
    };

    var explosionExposure = function(x, y, entity) {
        var visible = 0;
        var samples = 0;
        var stepX = 1 / (entity.w / tileSize * 2 + 1);
        var stepY = 1 / (entity.h / tileSize * 2 + 1);
        var offsetX = (1 - floor(1 / stepX) * stepX) / 2;
        for (var row = 0; row <= 1; row += stepY) {
            for (var column = 0; column <= 1; column += stepX) {
                var targetX = entity.x + entity.w * column + offsetX * tileSize;
                var targetY = entity.y + entity.h * row;
                if (!mobSightBlocked(x, y, targetX, targetY)) {
                    visible++;
                }
                samples++;
            }
        }
        return visible / samples;
    };

    var Explosion = function(x, y, power, source) {
        this.x = x;
        this.y = y;
        this.power = power;
        this.source = source || null;
    };

    Explosion.prototype.explode = function() {
        addParticle(new EffectParticle("explosion", this.x, this.y, 0, 0,
            this.power * tileSize, 6));
        var affected = {};
        for (var ray = 0; ray < 128; ray++) {
            var angle = ray * 360 / 128;
            var strength = this.power * random(0.7, 1.3);
            var x = this.x / tileSize;
            var y = this.y / tileSize;
            var stepX = cos(angle) * 0.3;
            var stepY = sin(angle) * 0.3;
            while (strength > 0) {
                var blockX = floor(x);
                var blockY = floor(y);
                if (!inWorld(blockX, blockY)) {
                    break;
                }
                var id = blockAt(blockX, blockY);
                if (id !== 0) {
                    strength -= (blastResistance(id) + 0.3) * 0.3;
                }
                if (strength > 0 && id !== 0) {
                    affected[blockKey(blockX, blockY)] = {x: blockX, y: blockY};
                }
                x += stepX;
                y += stepY;
                strength -= 0.225;
            }
        }
        var keys = Object.keys(affected);
        for (var primingIndex = 0; primingIndex < keys.length; primingIndex++) {
            var primingPosition = affected[keys[primingIndex]];
            var primingType = blockTypes[blockAt(primingPosition.x, primingPosition.y)];
            if (primingType && primingType.tnt) {
                primeTnt(primingPosition.x, primingPosition.y, 10 + floor(random(20)), this.source);
            }
        }
        var victims = entities.slice();
        for (var i = 0; i < victims.length; i++) {
            var entity = victims[i];
            if (entity === this.source || entity.remove) {
                continue;
            }
            var dx = entity.x + entity.w / 2 - this.x;
            var dy = entity.y + entity.h / 2 - this.y;
            var distance = sqrt(dx * dx + dy * dy);
            var radius = 2 * this.power * tileSize;
            if (distance > radius) {
                continue;
            }
            var impact = (1 - distance / radius) * explosionExposure(this.x, this.y, entity);
            if (entity.damage && impact > 0) {
                var amount = floor((impact * impact + impact) * 7 * this.power + 1);
                entity.damage(amount, "explosion", this.source || {x: this.x, y: this.y, w: 0, h: 0});
            }
            if (distance > 0 && impact > 0) {
                var resistance = constrain(entity.explosionKnockbackResistance || 0, 0, 1);
                var equipment = entity === player ? armor : entity.armorEquipment || [];
                var blastProtection = 0;
                for (var armorIndex = 0; armorIndex < equipment.length; armorIndex++) {
                    blastProtection = max(blastProtection, enchantmentLevel(equipment[armorIndex], "blast_protection"));
                }
                var knockback = impact * (1 - resistance) * max(0, 1 - 0.15 * blastProtection);
                var eyeY = entity.living ? entity.y + entity.h - (entity.eyeHeight || 0) * tileSize : entity.y + entity.h / 2;
                var knockbackY = eyeY - this.y;
                var directionLength = sqrt(dx * dx + knockbackY * knockbackY);
                if (directionLength > 0) {
                    entity.vx += dx / directionLength * knockback * tileSize;
                    entity.vy += knockbackY / directionLength * knockback * tileSize;
                }
            }
        }
        for (var blockIndex = 0; blockIndex < keys.length; blockIndex++) {
            var position = affected[keys[blockIndex]];
            var blockId = blockAt(position.x, position.y);
            var block = blockTypes[blockId];
            if (!block || blockId === 0 || isWater(blockId) || isLava(blockId)) {
                continue;
            }
            if (!block.tnt) {
                var drops = explosionBlockDrops(blockId, blockStates[blockKey(position.x, position.y)]);
                if (!breakBlock(position.x, position.y)) {
                    continue;
                }
                for (var dropIndex = 0; dropIndex < drops.length; dropIndex++) {
                    var stack = drops[dropIndex];
                    var count = 0;
                    for (var itemIndex = 0; itemIndex < stack.count; itemIndex++) {
                        if (this.source instanceof PrimedTnt || random(1) < 1 / this.power) {
                            count++;
                        }
                    }
                    if (count) {
                        dropItem(stack.id, count, (position.x + 0.375) * tileSize, (position.y + 0.35) * tileSize,
                            random(-0.04, 0.04) * tileSize, -0.14 * tileSize);
                    }
                }
            }
        }
    };

    var PrimedTnt = function(x, y, fuse, owner) {
        FallingBlock.call(this, x, y, tntBlockId, null);
        this.w = 0.98 * tileSize;
        this.h = 0.98 * tileSize;
        this.x += 0.01 * tileSize;
        this.previousX = this.x;
        this.previousH = this.h;
        this.fuse = fuse;
        this.owner = owner || null;
        var angle = random(360);
        this.vx = -sin(angle) * 0.02 * tileSize;
        this.vy = -0.2 * tileSize;
        this.blocksPlacement = true;
    };
    PrimedTnt.prototype = Object.create(FallingBlock.prototype);
    PrimedTnt.prototype.constructor = PrimedTnt;
    PrimedTnt.prototype.update = function() {
        this.vy += 0.04 * tileSize;
        var fallingSpeed = this.vy;
        this.move();
        this.vx *= 0.98;
        this.vy *= 0.98;
        if (this.onGround) {
            this.vx *= 0.7;
            this.vy = -0.5 * fallingSpeed;
        }
        this.fuse--;
        if (this.fuse > 0 && this.fuse % 4 === 0) {
            var smoke = new EffectParticle("steam", this.x + this.w / 2, this.y,
                0, -0.02 * tileSize, 0.2 * tileSize, 12);
            smoke.smokeShade = 90;
            addParticle(smoke);
        }
        if (this.fuse <= 0) {
            this.remove = true;
            new Explosion(this.x + this.w / 2, this.y + this.h / 2, 4, this).explode();
        }
    };

    var primeTnt = function(x, y, fuse, owner) {
        if (!blockTypes[blockAt(x, y)].tnt || !setBlock(x, y, 0)) {
            return false;
        }
        entities.push(new PrimedTnt(x, y, fuse, owner));
        return true;
    };
