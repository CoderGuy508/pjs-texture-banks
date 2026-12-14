    var Entity = function(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.previousX = x;
        this.previousY = y;
        this.w = w;
        this.h = h;
        this.previousH = h;
        this.vx = 0;
        this.vy = 0;
        this.previousVx = 0;
        this.previousVy = 0;
        this.onGround = false;
        this.remove = false;
        this.blocksPlacement = true;
        this.collidesWithNaturalTrees = false;
        this.burnTicks = 0;
        this.hurtTime = -10000;
        this.statusEffects = {};
        this.absorptionHealth = 0;
    };
    Entity.prototype.addStatusEffect = function(type, duration, amplifier) {
        if (!statusEffectTypes[type] || duration <= 0 || this.effectImmunities && this.effectImmunities[type]) {
            return false;
        }
        amplifier = max(0, floor(amplifier || 0));
        var current = this.statusEffects[type];
        if (!current || amplifier > current.amplifier || amplifier === current.amplifier && duration > current.duration) {
            this.statusEffects[type] = new StatusEffect(type, floor(duration), amplifier);
            if (type === "absorption") {
                this.absorptionHealth = max(this.absorptionHealth || 0, 4 * (amplifier + 1));
            }
            return true;
        }
        return false;
    };
    Entity.prototype.updateStatusEffects = function() {
        var names = Object.keys(this.statusEffects);
        var colors = [0, 0, 0];
        var weight = 0;
        for (var i = 0; i < names.length; i++) {
            var effect = this.statusEffects[names[i]];
            effect.tick(this);
            if (effect.duration <= 0) {
                if (effect.type === "absorption") {
                    this.absorptionHealth = 0;
                }
                delete this.statusEffects[names[i]];
            } else {
                var color = statusEffectTypes[effect.type].color;
                var strength = effect.amplifier + 1;
                colors[0] += color[0] * strength;
                colors[1] += color[1] * strength;
                colors[2] += color[2] * strength;
                weight += strength;
            }
        }
        if (weight && random(1) < 0.15) {
            addParticle(new StatusEffectParticle(this, [colors[0] / weight, colors[1] / weight, colors[2] / weight]));
        }
    };

    Entity.prototype.meleeHit = function(target, damage, cause) {
        if (!target || target === this || !target.damage || !target.damage(damage, cause, this)) {
            return false;
        }
        var knockback = cause === "mob" ? 0.15 : 0.25;
        var lift = cause === "mob" ? 0.12 : 0.2;
        if (target.applyKnockback) {
            target.applyKnockback(this.x, knockback, lift);
        }
        return true;
    };

    var markEntityHurt = function(entity) {
        entity.hurtTime = millis();
        entity.hurtFlashUntilTick = simulationTicks + 10;
    };

    var clipHorizontalMove = function(left, top, right, bottom, amount, boxes) {
        for (var i = 0; i < boxes.length; i++) {
            var box = boxes[i];
            if (box.ladderLip) {
                continue;
            }
            if (bottom > box.top && top < box.bottom) {
                if (amount > 0 && right <= box.left) {
                    amount = min(amount, box.left - right);
                } else if (amount < 0 && left >= box.right) {
                    amount = max(amount, box.right - left);
                } else if (right > box.left && left < box.right) {
                    var entityCenter = left + right;
                    var blockCenter = box.left + box.right;
                    if (amount > 0 && entityCenter < blockCenter || amount < 0 && entityCenter > blockCenter) {
                        amount = 0;
                    }
                }
            }
        }
        return amount;
    };

    var entityOnLadder = function(entity) {
        var x = floor((entity.x + entity.w / 2) / tileSize);
        var y = floor((entity.y + entity.h - 0.01 * tileSize) / tileSize);
        return blockTypes[blockAt(x, y)].ladder === true;
    };

    var ladderLipBoxes = function(left, top, right, bottom) {
        var boxes = [];
        var minX = floor(left / tileSize);
        var maxX = floor((right - 0.000001) / tileSize);
        var minY = floor(top / tileSize);
        var maxY = floor(bottom / tileSize);
        for (var y = minY; y <= maxY; y++) {
            for (var x = minX; x <= maxX; x++) {
                if (!blockTypes[blockAt(x, y)].ladder) {
                    continue;
                }
                var state = getBlockState(x, y);
                var rightWall = !state || state.support === "right";
                boxes.push({left: (x + (rightWall ? 0.875 : 0)) * tileSize,
                    right: (x + (rightWall ? 1 : 0.125)) * tileSize,
                    top: y * tileSize, bottom: (y + 1) * tileSize, ladderLip: true});
            }
        }
        return boxes;
    };

    Entity.prototype.move = function(stepHeight) {
        var onLadder = this.living && entityOnLadder(this);
        if (onLadder) {
            this.vx = constrain(this.vx, -0.15 * tileSize, 0.15 * tileSize);
            this.vy = min(this.vy, 0.15 * tileSize);
            this.fallDistance = 0;
        }
        var dx = this.vx;
        var dy = this.vy;
        var left = this.x;
        var top = this.y;
        var right = left + this.w;
        var bottom = top + this.h;
        var sweepLeft = min(left, left + dx);
        var sweepTop = min(top, top + dy);
        var sweepRight = max(right, right + dx);
        var sweepBottom = max(bottom, bottom + dy);
        var boxes = getCollisionBoxes(sweepLeft, sweepTop, sweepRight, sweepBottom, !this.collidesWithNaturalTrees);
        if (!onLadder) {
            boxes = boxes.concat(ladderLipBoxes(sweepLeft, sweepTop, sweepRight, sweepBottom));
        }
        var i;
        var box;
        var moveY = dy;
        var landingBed = false;
        this.landedOnBed = false;
        for (i = 0; i < boxes.length; i++) {
            box = boxes[i];
            if (right > box.left && left < box.right) {
                if (moveY > 0 && bottom <= box.top) {
                    var distanceToTop = box.top - bottom;
                    if (distanceToTop < moveY) {
                        moveY = distanceToTop;
                        landingBed = box.bed;
                    } else if (distanceToTop === moveY && box.bed) {
                        landingBed = true;
                    }
                } else if (moveY < 0 && top >= box.bottom) {
                    moveY = max(moveY, box.bottom - top);
                }
            }
        }
        if (this.living && !this.collidesWithNaturalTrees && moveY > 0) {
            var treeTops = naturalTreeTops(left, bottom, right, bottom + moveY);
            for (i = 0; i < treeTops.length; i++) {
                var treeTop = treeTops[i];
                if (right > treeTop.left && left < treeTop.right && bottom <= treeTop.top && treeTop.top - bottom < moveY) {
                    moveY = treeTop.top - bottom;
                    landingBed = false;
                }
            }
        }
        this.y += moveY;
        this.onGround = dy > 0 && moveY !== dy;
        if (moveY !== dy) {
            this.vy = 0;
            if (this.onGround && landingBed) {
                this.landedOnBed = true;
                if (!this.sneaking && !(this instanceof FallingBlock)) {
                    this.vy = -dy * 0.66 * (this.living ? 1 : 0.8);
                }
            }
        }
        top += moveY;
        bottom += moveY;
        var moveX = clipHorizontalMove(left, top, right, bottom, dx, boxes);
        if (stepHeight && this.onGround && moveX !== dx) {
            var stepUp = 0;
            var sweptLeft = min(left, left + dx);
            var sweptRight = max(right, right + dx);
            for (i = 0; i < boxes.length; i++) {
                box = boxes[i];
                if (box.ladderLip) {
                    continue;
                }
                var rise = bottom - box.top;
                if (rise <= 0 || rise > stepHeight || box.right <= sweptLeft || box.left >= sweptRight) {
                    continue;
                }
                var raisedTop = box.top - this.h;
                if (!areaIsClear(left, raisedTop, this.w, bottom - raisedTop, !this.collidesWithNaturalTrees)) {
                    continue;
                }
                var raisedBoxes = getCollisionBoxes(sweptLeft, raisedTop, sweptRight, box.top, !this.collidesWithNaturalTrees);
                var raisedMove = clipHorizontalMove(left, raisedTop, right, box.top, dx, raisedBoxes);
                if ((abs(raisedMove) > abs(moveX) || raisedMove === moveX && stepUp > rise) &&
                        areaIsClear(left + raisedMove, raisedTop, this.w, this.h - 0.0001, !this.collidesWithNaturalTrees)) {
                    moveX = raisedMove;
                    stepUp = rise;
                }
            }
            if (stepUp) {
                this.y = bottom - stepUp - this.h;
                this.previousY = this.y;
            }
        }
        this.x += moveX;
        if (moveX !== dx) {
            this.vx = 0;
            if (onLadder && this !== player && dx !== 0) {
                this.vy = -0.2 * tileSize;
            }
        }
    };

    Entity.prototype.update = function() {
    };
    Entity.prototype.render = function(x, y) {
    };

    var FallingBlock = function(x, y, id, state) {
        Entity.call(this, x * tileSize, y * tileSize, tileSize, tileSize);
        this.id = id;
        this.blockState = state;
        this.collidesWithNaturalTrees = true;
        this.age = 0;
        this.startY = this.y;
    };
    FallingBlock.prototype = Object.create(Entity.prototype);
    FallingBlock.prototype.constructor = FallingBlock;
    FallingBlock.prototype.update = function() {
        this.age++;
        this.vy += 0.04 * tileSize;
        this.move();
        this.vy *= 0.98;
        if (this.onGround) {
            var x = floor((this.x + this.w / 2) / tileSize);
            var y = floor((this.y + this.h / 2) / tileSize);
            var replaced = blockAt(x, y);
            if (blockTypes[this.id].anvil) {
                var distance = max(0, (this.y - this.startY) / tileSize);
                var impact = min(40, max(0, ceil(distance - 1)) * 2);
                if (impact > 0) {
                    for (var targetIndex = 0; targetIndex < entities.length; targetIndex++) {
                        var target = entities[targetIndex];
                        if (target !== this && target.living && !target.remove && target.health > 0 && target.damage &&
                                overlaps(target.x, target.y, target.x + target.w, target.y + target.h,
                                    {left: this.x, top: this.y, right: this.x + this.w, bottom: this.y + this.h + tileSize * 0.1})) {
                            target.damage(impact, "anvil", this);
                        }
                    }
                    if (random(1) < min(1, ceil(distance - 1) * 0.05)) {
                        var nextDamage = blockTypes[this.id].anvilDamage + 1;
                        if (nextDamage >= anvilIds.length) {
                            this.remove = true;
                            return;
                        }
                        this.id = anvilIds[nextDamage];
                    }
                }
            }
            if (fallingBlockCanPass(x, y) && !fallingBlockCanPass(x, y + 1) && setBlock(x, y, this.id)) {
                if (this.blockState) {
                    setBlockState(x, y, this.blockState);
                }
                if (blockTypes[replaced].plant && replaced !== 22 && itemTypes[blockTypes[replaced].name]) {
                    dropItem(blockTypes[replaced].name, 1, x * tileSize, y * tileSize, 0, 0);
                }
            } else if (itemTypes[blockTypes[this.id].name]) {
                dropItem(blockTypes[this.id].name, 1, this.x + tileSize * 0.375, this.y + tileSize * 0.375, 0, 0);
            }
            this.remove = true;
        } else if (this.age > 600 || this.y > worldHeight * tileSize) {
            this.remove = true;
        }
    };

    var particleTexture = function(id, blockX, blockY, sample, itemTexture) {
        var name = itemTexture || blockTypes[id].texture;
        var definition = textureDefinitions[name];
        if (!definition) {
            requestTexture(name);
            return null;
        }
        var leafType = !itemTexture && blockTypes[id].leaves;
        var foliage = leafType && leafType.foliage;
        var tint = foliage === true ? biomeTint(blockX, blockY, true) : foliage;
        if (name === "short_grass") {
            tint = biomeTint(blockX, blockY, false);
        }
        var key = name + ":" + sample + ":" + (tint ? tint.join(",") : "");
        if (particleTextures[key]) {
            return particleTextures[key];
        }
        var sourceWidth = definition.width || definition.pixels[0].length;
        var sourceHeight = definition.height || definition.pixels.length;
        var sourceX = sample % 4 * 4;
        var sourceY = floor(sample / 4) * 4;
        var graphic = createGraphics(4, 4, P2D);
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < 4; y++) {
            for (var x = 0; x < 4; x++) {
                var colorValue = texturePixel(definition, floor((sourceX + x) * sourceWidth / 16), floor((sourceY + y) * sourceHeight / 16));
                if (!colorValue || colorValue.length > 3 && colorValue[3] === 0) {
                    continue;
                }
                var r = colorValue[0];
                var g = colorValue[1];
                var b = colorValue[2];
                if (tint) {
                    r *= tint[0] / 255;
                    g *= tint[1] / 255;
                    b *= tint[2] / 255;
                }
                graphic.fill(r, g, b, colorValue.length > 3 ? colorValue[3] : 255);
                graphic.rect(x, y, 1, 1);
            }
        }
        particleTextures[key] = graphic.get();
        return particleTextures[key];
    };

    var Particle = function(x, y, z, vx, vy, vz, id, blockX, blockY) {
        Entity.call(this, x - tileSize * 0.1, y - tileSize * 0.1, tileSize * 0.2, tileSize * 0.2);
        this.z = z;
        this.previousZ = z;
        this.vx = vx;
        this.vy = vy;
        this.vz = vz;
        this.blockId = id;
        this.blockX = blockX;
        this.blockY = blockY;
        this.sample = floor(random(16));
        this.visualSize = tileSize * random(0.12, 0.25);
        this.age = 0;
        this.lifetime = floor(4 / random(0.1, 1));
        this.blocksPlacement = false;
    };
    Particle.prototype = Object.create(Entity.prototype);
    Particle.prototype.constructor = Particle;
    Particle.prototype.update = function() {
        var blockX = floor((this.x + this.w / 2) / tileSize);
        var blockY = floor((this.y + this.h / 2) / tileSize);
        if (entityBlockIsSolid(blockX, blockY, this.collidesWithNaturalTrees)) {
            ItemEntity.prototype.escapeBlocks.call(this);
        }
        this.previousX = this.x;
        this.previousY = this.y;
        this.previousZ = this.z;
        this.vy += 0.04 * tileSize;
        this.move();
        this.z += this.vz;
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.vz *= 0.98;
        if (this.onGround) {
            this.vx *= 0.7;
            this.vz *= 0.7;
        }
        this.age++;
        if (this.age >= this.lifetime) {
            this.remove = true;
        }
    };

    var FallingDustParticle = function(x, y, id) {
        Particle.call(this, (x + random(0.15, 0.85)) * tileSize, (y + 1.11) * tileSize,
            random(0.1, 0.9) * tileSize, random(-0.006, 0.006) * tileSize,
            random(0.005, 0.015) * tileSize, 0, id, x, y);
        this.visualSize = random(0.09, 0.15) * tileSize;
        this.lifetime = floor(random(16, 28));
    };
    FallingDustParticle.prototype = Object.create(Particle.prototype);
    FallingDustParticle.prototype.constructor = FallingDustParticle;
    FallingDustParticle.prototype.update = function() {
        this.previousX = this.x;
        this.previousY = this.y;
        this.previousZ = this.z;
        this.vy += 0.006 * tileSize;
        this.move();
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.age++;
        if (this.onGround || this.age >= this.lifetime) {
            this.remove = true;
        }
    };

    var addParticle = function(particle) {
        if (settings.particles > 0 && random(1) < (settings.particles === 1 ? 0.5 : 0.9)) {
            return;
        }
        if (particles.length >= particleLimit) {
            particles.shift();
        }
        particles.push(particle);
    };

    var EffectParticle = function(kind, x, y, vx, vy, size, lifetime) {
        this.kind = kind;
        this.x = this.previousX = x;
        this.y = this.previousY = y;
        this.vx = vx;
        this.vy = vy;
        this.size = size;
        this.lifetime = lifetime;
        this.age = 0;
        this.foreground = true;
    };
    EffectParticle.prototype.update = function() {
        this.previousX = this.x;
        this.previousY = this.y;
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.9;
        this.vy *= 0.9;
        this.age++;
        this.remove = this.age >= this.lifetime;
    };
    var EnchantmentGlyphParticle = function(tableX, tableY, shelfX, shelfY) {
        this.targetX = (tableX + 0.5) * tileSize;
        this.originY = (tableY - 1) * tileSize;
        this.targetZ = tileSize * 0.5;
        this.offsetX = (shelfX + random(1)) * tileSize - this.targetX;
        this.offsetY = (shelfY + random(1)) * tileSize - this.originY;
        this.offsetZ = random(-0.4, 0.4) * tileSize;
        this.x = this.previousX = this.targetX + this.offsetX;
        this.y = this.previousY = this.originY + this.offsetY;
        this.z = this.previousZ = this.targetZ + this.offsetZ;
        this.size = random(0.09, 0.16) * tileSize;
        this.lifetime = 30 + floor(random(10));
        this.age = 0;
        this.glyph = String.fromCharCode(97 + floor(random(26)));
        this.brightness = random(0.4, 1);
    };
    EnchantmentGlyphParticle.prototype.update = function() {
        this.previousX = this.x;
        this.previousY = this.y;
        this.previousZ = this.z;
        this.age++;
        var progress = min(1, this.age / this.lifetime);
        var remaining = 1 - progress;
        var rise = progress * progress;
        rise *= rise;
        this.x = this.targetX + this.offsetX * remaining;
        this.y = this.originY + this.offsetY * remaining + tileSize * 1.2 * rise;
        this.z = this.targetZ + this.offsetZ * remaining;
        this.remove = this.age >= this.lifetime;
    };
    var updateEnchantingParticles = function() {
        if (!player) {
            return;
        }
        var playerX = (player.x + player.w / 2) / tileSize;
        var playerY = (player.y + player.h / 2) / tileSize;
        var firstChunk = floor((playerX - 16) / chunkSize);
        var lastChunk = floor((playerX + 16) / chunkSize);
        for (var chunkX = firstChunk; chunkX <= lastChunk; chunkX++) {
            var chunk = chunks[chunkX];
            if (!chunk) {
                continue;
            }
            var sections = Object.keys(chunk.subchunks);
            for (var sectionIndex = 0; sectionIndex < sections.length; sectionIndex++) {
                var section = chunk.subchunks[sections[sectionIndex]];
                if (!section.enchantingTables) {
                    continue;
                }
                var tableKeys = Object.keys(section.enchantingTables);
                for (var tableIndex = 0; tableIndex < tableKeys.length; tableIndex++) {
                    var table = section.enchantingTables[tableKeys[tableIndex]];
                    if (abs(table.x + 0.5 - playerX) > 16 || abs(table.y + 0.5 - playerY) > 12) {
                        continue;
                    }
                    forEachEnchantingShelf(table.x, table.y, function(shelfX, shelfY) {
                        if (random(16) < 1) {
                            addParticle(new EnchantmentGlyphParticle(table.x, table.y, shelfX, shelfY));
                        }
                    });
                }
            }
        }
    };
    var spawnSteamParticle = function(x, y, large) {
        var particle = new EffectParticle("steam", x, y,
            random(-0.015, 0.015) * tileSize, -random(0.015, 0.045) * tileSize,
            random(large ? 0.35 : 0.18, large ? 0.55 : 0.3) * tileSize,
            floor(random(20, 40)));
        particle.smokeShade = floor(random(70, 115));
        addParticle(particle);
    };
    var spawnSteamBurst = function(x, y) {
        for (var i = 0; i < 8; i++) {
            spawnSteamParticle((x + random(1)) * tileSize,
                (y - random(0.01, 0.15)) * tileSize, true);
        }
    };
    var StatusEffectParticle = function(entity, color) {
        this.x = this.previousX = entity.x + random(-0.25, 1.25) * entity.w;
        this.y = this.previousY = entity.y + random(1) * entity.h;
        this.z = this.previousZ = random(0.15, 0.95) * tileSize;
        this.vx = random(-0.01, 0.01) * tileSize;
        this.vy = -random(0.012, 0.035) * tileSize;
        this.vz = random(-0.01, 0.01) * tileSize;
        this.color = color;
        this.size = random(0.15, 0.22) * tileSize;
        this.lifetime = floor(random(24, 40));
        this.age = 0;
    };
    StatusEffectParticle.prototype.update = function() {
        this.previousX = this.x;
        this.previousY = this.y;
        this.previousZ = this.z;
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.vz *= 0.96;
        this.age++;
        this.remove = this.age >= this.lifetime;
    };
    var spawnBoneMealParticles = function(x, y) {
        for (var i = 0; i < 15; i++) {
            addParticle(new EffectParticle("bonemeal",
                (x + random(0.1, 0.9)) * tileSize,
                (y + random(0.05, 0.95)) * tileSize,
                random(-0.025, 0.025) * tileSize,
                -random(0.02, 0.075) * tileSize,
                random(0.20, 0.31) * tileSize, floor(random(12, 22))));
        }
    };
    var spawnDamageParticles = function(entity, amount) {
        var count = min(12, max(1, floor(amount / 2)));
        for (var i = 0; i < count; i++) {
            addParticle(new EffectParticle("damage",
                entity.x + random(entity.w), entity.y + random(entity.h * 0.7),
                random(-0.025, 0.025) * tileSize, -random(0.04, 0.09) * tileSize,
                tileSize * 0.35, floor(random(16, 25))));
        }
    };

    var waterContact = function(entity) {
        var left = floor(entity.x / tileSize);
        var right = floor((entity.x + entity.w - 0.001) / tileSize);
        var top = floor(entity.y / tileSize);
        var bottom = floor((entity.y + entity.h - 0.001) / tileSize);
        for (var y = top; y <= bottom; y++) {
            for (var x = left; x <= right; x++) {
                var id = blockAt(x, y);
                if (!isWater(id)) {
                    continue;
                }
                var tileLeft = x * tileSize;
                var leftHeight = waterCornerHeight(id, x, y, -1);
                var rightHeight = waterCornerHeight(id, x, y, 1);
                var overlapLeft = max(entity.x, tileLeft);
                var overlapRight = min(entity.x + entity.w, tileLeft + tileSize) - 0.001;
                var wetX = (overlapLeft + overlapRight) / 2;
                if (leftHeight !== rightHeight) {
                    wetX = leftHeight > rightHeight ? overlapLeft : overlapRight;
                }
                var height = leftHeight + (rightHeight - leftHeight) * (wetX - tileLeft) / tileSize;
                var surface = (y + 1 - height) * tileSize;
                if (entity.y + entity.h > surface) {
                    return {x: wetX, y: surface};
                }
            }
        }
        return null;
    };

    var lavaContact = function(entity) {
        var left = floor(entity.x / tileSize);
        var right = floor((entity.x + entity.w - 0.001) / tileSize);
        var top = floor(entity.y / tileSize);
        var bottom = floor((entity.y + entity.h - 0.001) / tileSize);
        for (var y = top; y <= bottom; y++) {
            for (var x = left; x <= right; x++) {
                var id = blockAt(x, y);
                if (!isLava(id)) {
                    continue;
                }
                var surface = (y + 1 - max(lavaCornerHeight(id, x, y, -1), lavaCornerHeight(id, x, y, 1))) * tileSize;
                if (entity.y + entity.h > surface) {
                    return {x: (x + 0.5) * tileSize, y: surface};
                }
            }
        }
        return null;
    };

    var WaterParticle = function(x, y, vx, vy, bubble) {
        this.x = this.previousX = x;
        this.y = this.previousY = y;
        this.vx = vx;
        this.vy = vy;
        this.bubble = bubble;
        this.age = 0;
        this.lifetime = bubble ? floor(random(8, 21)) : floor(random(8, 15));
        this.size = tileSize * random(0.10, 0.23);
        this.foreground = true;
    };
    WaterParticle.prototype.update = function() {
        this.previousX = this.x;
        this.previousY = this.y;
        this.x += this.vx;
        this.y += this.vy;
        this.age++;
        if (this.bubble) {
            this.vx *= 0.85;
            this.vy = (this.vy - tileSize * 0.002) * 0.85;
            this.remove = this.age >= this.lifetime || !waterAtPoint(this.x, this.y);
        } else {
            this.vx *= 0.93;
            this.vy += tileSize * 0.025;
            this.remove = this.age >= this.lifetime ||
                this.age > 2 && (this.vy > 0 && waterAtPoint(this.x, this.y) || entityBlockIsSolid(floor(this.x / tileSize), floor(this.y / tileSize), this.collidesWithNaturalTrees));
        }
    };

    var updateWaterEntry = function(entity, wasWet) {
        var contact = waterContact(entity);
        entity.waterEntryWet = !!contact;
        if (!contact) {
            entity.waterParticleDelay = 0;
            return;
        }
        if (wasWet) {
            if ((!entity.living && entity !== player) || entity.health <= 0 ||
                    abs(entity.x - entity.previousX) + abs(entity.y - entity.previousY) < 0.025 * tileSize) {
                return;
            }
            if (entity.waterParticleDelay > 0) {
                entity.waterParticleDelay--;
                return;
            }
            entity.waterParticleDelay = 7;
            var bubbleX = entity.x + entity.w / 2;
            var swimBubbleY = min(entity.y + entity.h - 1, max(entity.y + entity.h * 0.55, contact.y + tileSize * 0.12));
            if (waterAtPoint(bubbleX, swimBubbleY)) {
                addParticle(new WaterParticle(bubbleX, swimBubbleY, -entity.vx * 0.1, -tileSize * 0.035, true));
            }
            var surface = contact.y;
            if (surface >= entity.y && surface <= entity.y + entity.h &&
                    !waterAtPoint(contact.x, surface - 0.015 * tileSize)) {
                addParticle(new WaterParticle(contact.x, surface, entity.vx * 0.2, -tileSize * 0.07, false));
            }
            return;
        }
        entity.waterParticleDelay = 7;
        var count = ceil(1 + entity.w / tileSize * 20);
        var impact = min(tileSize * 0.16, max(0, entity.previousVy) * 0.3);
        for (var i = 0; i < count; i++) {
            var spread = random(-entity.w, entity.w);
            var drift = entity.previousVx * 0.25 + spread * 0.1;
            var x = contact.x + spread;
            var bubbleY = contact.y + tileSize * random(0.08, 0.24);
            if (waterAtPoint(x, bubbleY)) {

                var bubbleVy = max(0, entity.previousVy) * 0.2 + tileSize * random(0, 0.04);
                addParticle(new WaterParticle(x, bubbleY, drift * 0.4, bubbleVy, true));
            }

            addParticle(new WaterParticle(x, contact.y, drift, -tileSize * random(0.025, 0.10) - impact, false));
        }
    };

    var spawnFoodParticles = function(eater, food, count) {
        var direction = sin(eater.headYaw);
        var mouthX = eater.x + eater.w / 2 + direction * tileSize * 0.22;
        var mouthY = eater.y + eater.h - (eater.sneaking ? 1.47 : 1.6) * tileSize;
        for (var i = 0; i < count; i++) {
            var crumb = new Particle(mouthX + random(-0.08, 0.08) * tileSize,
                mouthY + random(-0.06, 0.06) * tileSize, tileSize * 0.3,
                (direction * random(0.035, 0.11) + random(-0.06, 0.06)) * tileSize,
                random(-0.18, -0.07) * tileSize, random(-0.04, 0.04) * tileSize, 0, 0, 0);
            crumb.itemTexture = food.texture;
            crumb.sample = (random(1) < 0.5 ? 4 : 8) + (random(1) < 0.5 ? 1 : 2);
            crumb.visualSize = tileSize * random(0.07, 0.15);
            crumb.lifetime = floor(random(7, 15));
            addParticle(crumb);
        }
    };

    var spawnBlockParticles = function(blockX, blockY, id) {
        if (!blockTypes[id] || !blockTypes[id].texture) {
            return;
        }
        var divisions = blockTypes[id].plant ? 2 : 4;
        for (var y = 0; y < divisions; y++) {
            for (var x = 0; x < divisions; x++) {
                for (var z = 0; z < divisions; z++) {
                    var ox = (x + 0.5) / divisions;
                    var oy = (y + 0.5) / divisions;
                    var oz = (z + 0.5) / divisions;
                    var dx = ox - 0.5 + random(-0.2, 0.2);
                    var dy = oy - 0.5 + random(-0.2, 0.2);
                    var dz = oz - 0.5 + random(-0.2, 0.2);
                    var length = sqrt(dx * dx + dy * dy + dz * dz);
                    if (length < 0.0001) {
                        length = 1;
                    }
                    var speed = random(0.06, 0.18) * tileSize / length;
                    addParticle(new Particle((blockX + ox) * tileSize, (blockY + oy) * tileSize, oz * tileSize, dx * speed, dy * speed - 0.1 * tileSize, dz * speed, id, blockX, blockY));
                }
            }
        }
    };

    var spawnFootParticle = function(entity, sprinting) {
        var blockX = floor((entity.x + entity.w / 2) / tileSize);
        var blockY = floor((entity.y + entity.h + 0.1) / tileSize);
        var id = blockAt(blockX, blockY);
        if (!blockTypes[id] || !blockTypes[id].solid || !blockTypes[id].texture) {
            return;
        }
        var x = entity.x + random(entity.w);
        var y = entity.y + entity.h - tileSize * 0.11;
        var vx = -entity.vx * 0.25 + random(-0.03, 0.03) * tileSize;
        var vy = -random(0.03, sprinting ? 0.10 : 0.07) * tileSize;
        var particle = new Particle(x, y, tileSize / 2, vx, vy, 0, id, blockX, blockY);
        particle.lifetime = min(particle.lifetime, 14);
        addParticle(particle);
    };

    var updateFallingDust = function() {
        if (!camera.initialized || particles.length >= particleLimit) {
            return;
        }
        var left = max(worldMinX, floor(camera.x / tileSize) - 1);
        var right = min(worldMaxX, floor((camera.x + width / camera.zoom) / tileSize) + 1);
        var top = max(0, floor(camera.y / tileSize) - 1);
        var bottom = min(worldHeight - 2, floor((camera.y + height / camera.zoom) / tileSize) + 1);
        if (right < left || bottom < top) {
            return;
        }
        for (var i = 0; i < 32; i++) {
            var x = floor(random(left, right + 1));
            var y = floor(random(top, bottom + 1));
            var id = blockAt(x, y);
            if (blockTypes[id].falling && blockAt(x, y + 1) === 0 && random(4) < 1) {
                addParticle(new FallingDustParticle(x, y, id));
            }
        }
    };

    var updateParticles = function() {
        for (var i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            if (particles[i].remove) {
                particles.splice(i, 1);
            }
        }
    };

    var makeStack = function(id, count, damage, enchantments, repairCost, customName) {
        var stack = {
            id: id,
            count: count
        };
        if (itemTypes[id].durability) {
            stack.damage = damage || 0;
        }
        if (enchantments) {
            stack.enchantments = copyEnchantments(enchantments);
        }
        if (repairCost) {
            stack.repairCost = repairCost;
        }
        if (customName) {
            stack.customName = customName;
        }
        return stack;
    };

    var stacksCompatible = function(first, second) {
        return !!first && !!second && first.id === second.id && (first.customName || null) === (second.customName || null) &&
            (first.repairCost || 0) === (second.repairCost || 0) &&
            JSON.stringify(first.enchantments || null) === JSON.stringify(second.enchantments || null);
    };

    var addItem = function(id, count, damage, includeOffhand, enchantments, repairCost, customName) {
        var type = itemTypes[id];
        if (!type || count <= 0) {
            return count;
        }
        var groups = [hotbar, inventory];
        var amount;
        for (var pass = 0; pass < 2; pass++) {

            if (pass === 1 && includeOffhand && count > 0 && type.maxStack > 1) {
                var held = offhand[0];
                if (held && held.id === id && (held.customName || null) === (customName || null) &&
                        (held.repairCost || 0) === (repairCost || 0) && held.count < type.maxStack) {
                    amount = min(count, type.maxStack - held.count);
                    held.count += amount;
                    count -= amount;
                }
            }
            for (var group = 0; group < groups.length; group++) {
                var slots = groups[group];
                for (var i = 0; i < slots.length && count > 0; i++) {
                    var stack = slots[i];
                    if (pass === 0 && stack && stack.id === id && (stack.customName || null) === (customName || null) &&
                            (stack.repairCost || 0) === (repairCost || 0) && stack.count < type.maxStack) {
                        amount = min(count, type.maxStack - stack.count);
                        stack.count += amount;
                        count -= amount;
                    } else if (pass === 1 && !stack) {
                        amount = min(count, type.maxStack);
                        slots[i] = makeStack(id, amount, damage, enchantments, repairCost, customName);
                        count -= amount;
                    }
                }
            }
        }
        return count;
    };

    var projectileBoxFraction = function(x, y, dx, dy, box) {
        var start = 0;
        var end = 1;
        var origins = [x, y];
        var steps = [dx, dy];
        var lows = [box.left, box.top];
        var highs = [box.right, box.bottom];
        for (var axis = 0; axis < 2; axis++) {
            if (abs(steps[axis]) < 0.0000001) {
                if (origins[axis] < lows[axis] || origins[axis] > highs[axis]) {
                    return null;
                }
            } else {
                var first = (lows[axis] - origins[axis]) / steps[axis];
                var last = (highs[axis] - origins[axis]) / steps[axis];
                if (first > last) {
                    var swap = first;
                    first = last;
                    last = swap;
                }
                start = max(start, first);
                end = min(end, last);
                if (start > end) {
                    return null;
                }
            }
        }
        return start;
    };

    var collisionRayFraction = function(x, y, dx, dy, ignoreNaturalTrees) {
        var epsilon = 0.0001;
        var boxes = getCollisionBoxes(min(x, x + dx) - epsilon, min(y, y + dy) - epsilon,
            max(x, x + dx) + epsilon, max(y, y + dy) + epsilon, ignoreNaturalTrees);
        var nearest = null;
        for (var i = 0; i < boxes.length; i++) {
            var fraction = projectileBoxFraction(x, y, dx, dy, boxes[i]);
            if (fraction !== null && (nearest === null || fraction < nearest)) {
                nearest = fraction;
            }
        }
        return nearest;
    };
    var mobSightBlocked = function(x, y, targetX, targetY) {
        return collisionRayFraction(x, y, targetX - x, targetY - y, true) !== null;
    };

