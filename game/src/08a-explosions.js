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
                type.name === "andesite") {
            return 6;
        }
        if (type.glass || type.plant || type.leaves || type.torch || type.fire) {
            return 0.3;
        }
        return max(0, type.hardness || 0);
    };

    var explosionExposure = function(x, y, entity) {
        var visible = 0;
        var samples = 0;
        for (var row = 0; row < 3; row++) {
            for (var column = 0; column < 3; column++) {
                var targetX = entity.x + entity.w * (column + 0.5) / 3;
                var targetY = entity.y + entity.h * (row + 0.5) / 3;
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
                entity.vx += dx / distance * impact * (1 - resistance) * tileSize;
                entity.vy += dy / distance * impact * (1 - resistance) * tileSize;
            }
        }
        var keys = Object.keys(affected);
        for (var blockIndex = 0; blockIndex < keys.length; blockIndex++) {
            var position = affected[keys[blockIndex]];
            var blockId = blockAt(position.x, position.y);
            var block = blockTypes[blockId];
            if (!block || blockId === 0 || isWater(blockId) || isLava(blockId)) {
                continue;
            }
            if (block.tnt) {
                primeTnt(position.x, position.y, 10 + floor(random(20)), this.source);
            } else if (breakBlock(position.x, position.y)) {
                var drop = block.drop || blockDrops[blockId] || block.name;
                var survives = this.source instanceof PrimedTnt || random(1) < 1 / this.power;
                if (drop && itemTypes[drop] && survives) {
                    dropItem(drop, 1, (position.x + 0.375) * tileSize, (position.y + 0.35) * tileSize,
                        random(-0.04, 0.04) * tileSize, -0.14 * tileSize);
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
