    var Projectile = function(x, y, vx, vy, owner) {
        var size = tileSize * 0.25;
        Entity.call(this, x - size / 2, y - size / 2, size, size);
        this.vx = vx;
        this.vy = vy;
        this.owner = owner;
        this.leftOwner = !owner;
        this.blocksPlacement = false;
        this.age = 0;
    };
    Projectile.prototype = Object.create(Entity.prototype);
    Projectile.prototype.constructor = Projectile;
    Projectile.prototype.trace = function(dx, dy) {
        var x = this.x + this.w / 2;
        var y = this.y + this.h / 2;
        var boxes = getCollisionBoxes(min(x, x + dx), min(y, y + dy),
            max(x, x + dx) + 0.0001, max(y, y + dy) + 0.0001, !this.collidesWithNaturalTrees);
        var hit = null;
        var i;
        for (i = 0; i < boxes.length; i++) {
            var fraction = projectileBoxFraction(x, y, dx, dy, boxes[i]);
            if (fraction !== null && (!hit || fraction < hit.fraction)) {
                hit = {fraction: fraction, block: true, blockX: boxes[i].blockX, blockY: boxes[i].blockY};
            }
        }
        for (i = 0; i < entities.length; i++) {
            var target = entities[i];
            if (target === this || target.remove ||
                    !target.projectileTarget || target.living && target.health <= 0 ||
                    target === this.owner && !this.leftOwner) {
                continue;
            }
            var margin = tileSize * 0.3;
            var targetBox = {
                left: target.x - margin,
                top: target.y - margin,
                right: target.x + target.w + margin,
                bottom: target.y + target.h + margin
            };
            var entityFraction = projectileBoxFraction(x, y, dx, dy, targetBox);
            if (entityFraction !== null && (!hit || entityFraction < hit.fraction)) {
                hit = {fraction: entityFraction, entity: target};
            }
        }
        return hit;
    };
    Projectile.prototype.update = function() {
        var centerX = this.x + this.w / 2;
        var centerY = this.y + this.h / 2;
        if (!this.leftOwner && this.owner &&
                !overlaps(this.x, this.y, this.x + this.w, this.y + this.h, {
                    left: this.owner.x - tileSize * 0.3,
                    top: this.owner.y - tileSize * 0.3,
                    right: this.owner.x + this.owner.w + tileSize * 0.3,
                    bottom: this.owner.y + this.owner.h + tileSize * 0.3
                })) {
            this.leftOwner = true;
        }

        var drag = waterAtPoint(centerX, centerY) ? 0.8 : 0.99;
        this.vy += tileSize * 0.03;
        this.vx *= drag;
        this.vy *= drag;
        var hit = this.trace(this.vx, this.vy);
        var fraction = hit ? hit.fraction : 1;
        this.x += this.vx * fraction;
        this.y += this.vy * fraction;
        this.age++;
        if (hit) {
            this.onHit(hit);
        }
    };
    Projectile.prototype.onHit = function(hit) {
        this.remove = true;
    };

    var Snowball = function(x, y, vx, vy, owner) {
        Projectile.call(this, x, y, vx, vy, owner);
    };
    Snowball.prototype = Object.create(Projectile.prototype);
    Snowball.prototype.constructor = Snowball;
    Snowball.prototype.onHit = function(hit) {
        if (hit.entity && hit.entity.isBlaze && hit.entity.damage) {
            hit.entity.damage(3, "snowball");
        }
        for (var i = 0; i < 8; i++) {
            var particle = new Particle(this.x + this.w / 2, this.y + this.h / 2, 0,
                random(-0.09, 0.09) * tileSize, random(-0.12, 0.02) * tileSize, 0, snowBlockId, 0, 0);
            particle.itemTexture = "snowball";
            particle.sample = random(1) < 0.5 ? 5 : 10;
            particle.visualSize = tileSize * random(0.06, 0.12);
            particle.lifetime = floor(random(6, 13));
            addParticle(particle);
        }
        this.remove = true;
    };

    var Arrow = function(x, y, vx, vy, owner, pickup, critical) {
        Projectile.call(this, x, y, vx, vy, owner);
        this.w = this.h = tileSize * 0.5;
        this.x = x - this.w / 2;
        this.y = y - this.h / 2;
        this.previousX = this.x;
        this.previousY = this.y;
        this.type = "arrow";
        this.pickup = pickup;
        this.critical = critical;
        this.baseDamage = 2;
        this.punchLevel = 0;
        this.flame = false;
        this.angle = atan2(vy, vx);
        this.inGround = false;
        this.inGroundTicks = 0;
    };
    Arrow.prototype = Object.create(Projectile.prototype);
    Arrow.prototype.constructor = Arrow;
    Arrow.prototype.update = function() {
        if (this.inGround) {
            this.inGroundTicks++;
            if (this.pickup && this.inGroundTicks > 1 && player.health > 0 &&
                    overlaps(this.x, this.y, this.x + this.w, this.y + this.h,
                        {left: player.x, top: player.y, right: player.x + player.w, bottom: player.y + player.h}) &&
                    addItem("arrow", 1) === 0) {
                this.remove = true;
            }
            if (this.inGroundTicks >= 1200) {
                this.remove = true;
            }
            return;
        }
        Projectile.prototype.update.call(this);
        if (!this.inGround && !this.remove && (this.vx || this.vy)) {
            this.angle = atan2(this.vy, this.vx);
        }
    };
    Arrow.prototype.onHit = function(hit) {
        if (hit.entity) {
            var speed = sqrt(this.vx * this.vx + this.vy * this.vy) / tileSize;
            var amount = ceil(speed * this.baseDamage);
            if (this.critical) {
                amount += floor(random(amount / 2 + 2));
            }
            if (hit.entity.damage && hit.entity.damage(amount, this.owner === player ? "player_projectile" : "projectile", this.owner)) {
                if (hit.entity === player) {
                    if (!hit.entity.embeddedArrows) {
                        hit.entity.embeddedArrows = [];
                    }
                    if (hit.entity.embeddedArrows.length >= 16) {
                        hit.entity.embeddedArrows.shift();
                    }
                    var impactX = constrain((this.x + this.w / 2 - hit.entity.x) / hit.entity.w, 0.15, 0.85);
                    var impactY = constrain((this.y + this.h / 2 - hit.entity.y) / hit.entity.h, 0.1, 0.9);
                    var impactPart = impactY < 0.28 ? "head" : impactY < 0.66 ? "body" :
                        impactX < 0.5 ? "rightLeg" : "leftLeg";
                    var partTop = impactPart === "head" ? 0 : impactPart === "body" ? 0.28 : 0.66;
                    var partBottom = impactPart === "head" ? 0.28 : impactPart === "body" ? 0.66 : 1;
                    hit.entity.embeddedArrows.push({
                        x: impactX,
                        y: impactY,
                        part: impactPart,
                        localX: (impactX - 0.5) * 0.8,
                        localY: constrain((impactY - partTop) / (partBottom - partTop) - 0.5, -0.4, 0.4),
                        angle: this.angle,
                        directionX: cos(this.angle) * cos(hit.entity.renderYaw || 0),
                        directionY: sin(this.angle),
                        directionZ: cos(this.angle) * sin(hit.entity.renderYaw || 0),
                        until: simulationTicks + 1200
                    });
                }
                if (hit.entity.applyKnockback) {
                    hit.entity.applyKnockback(this.x - this.vx, 0.1 + this.punchLevel * 0.6, 0.05);
                }
                if (this.flame) {
                    igniteEntity(hit.entity, 100);
                }
            }
            this.remove = true;
        } else if (this.flame && hit.blockX !== undefined &&
                blockTypes[blockAt(hit.blockX, hit.blockY)].tnt && primeTnt(hit.blockX, hit.blockY, 80, this.owner)) {
            this.remove = true;
        } else {
            this.inGround = true;
            this.vx = 0;
            this.vy = 0;
        }
    };

    var WindCharge = function(x, y, vx, vy, owner) {
        Projectile.call(this, x, y, vx, vy, owner);
        this.w = this.h = tileSize * 0.3125;
        this.x = x - this.w / 2;
        this.y = y - this.h / 2;
        this.previousX = this.x;
        this.previousY = this.y;
        this.type = "wind_charge";
    };
    WindCharge.prototype = Object.create(Projectile.prototype);
    WindCharge.prototype.constructor = WindCharge;
    WindCharge.prototype.update = function() {
        if (!this.leftOwner && this.owner && !overlaps(this.x, this.y, this.x + this.w, this.y + this.h, {
                left: this.owner.x - tileSize * 0.3,
                top: this.owner.y - tileSize * 0.3,
                right: this.owner.x + this.owner.w + tileSize * 0.3,
                bottom: this.owner.y + this.owner.h + tileSize * 0.3
            })) {
            this.leftOwner = true;
        }
        var hit = this.trace(this.vx, this.vy);
        var fraction = hit ? hit.fraction : 1;
        this.x += this.vx * fraction;
        this.y += this.vy * fraction;
        this.age++;
        if (hit) {
            this.onHit(hit);
        } else if (this.age > 1200 || !inWorld(floor(this.x / tileSize), floor(this.y / tileSize))) {
            this.remove = true;
        }
    };
    var windBurstExposure = function(x, y, entity) {
        var visible = 0;
        var samples = 0;
        for (var row = 0; row < 5; row++) {
            for (var col = 0; col < 3; col++) {
                var sampleX = entity.x + entity.w * (col + 0.5) / 3;
                var sampleY = entity.y + entity.h * (row + 0.5) / 5;
                var dx = sampleX - x;
                var dy = sampleY - y;
                var length = sqrt(dx * dx + dy * dy);
                var offset = min(length * 0.1, tileSize * 0.05);
                var rayX = length > 0 ? x + dx / length * offset : x;
                var rayY = length > 0 ? y + dy / length * offset : y;
                if (collisionRayFraction(rayX, rayY, sampleX - rayX, sampleY - rayY,
                        !entity.collidesWithNaturalTrees) === null) {
                    visible++;
                }
                samples++;
            }
        }
        return visible / samples;
    };
    WindCharge.prototype.onHit = function(hit, burst) {
        var cx = this.x + this.w / 2;
        var cy = this.y + this.h / 2;
        if (hit.entity && hit.entity.damage) {
            hit.entity.damage(1, "projectile", this.owner);
        }
        var changedDoors = {};
        var blockRadius = burst ? 3.5 : 1.2;
        var entityRadius = burst ? 7 : 2.4;
        var burstStrength = burst ? burst.strength : 1.22;
        var minBlockX = floor(cx / tileSize - blockRadius);
        var maxBlockX = floor(cx / tileSize + blockRadius);
        var minBlockY = floor(cy / tileSize - blockRadius);
        var maxBlockY = floor(cy / tileSize + blockRadius);
        for (var by = minBlockY; by <= maxBlockY; by++) {
            for (var bx = minBlockX; bx <= maxBlockX; bx++) {
                if (!inWorld(bx, by)) {
                    continue;
                }
                if (burst && sqrt(pow((bx + 0.5) * tileSize - cx, 2) + pow((by + 0.5) * tileSize - cy, 2)) > blockRadius * tileSize) {
                    continue;
                }
                var blockId = blockAt(bx, by);
                var blockType = blockTypes[blockId];
                if (!blockType) {
                    continue;
                }
                var blockState = blockStates[blockKey(bx, by)];
                if (blockType.fenceGate) {
                    setBlockState(bx, by, {open: !(blockState && blockState.open)});
                } else if (blockType.door && blockState && blockType.name.indexOf("iron_") !== 0 &&
                        blockType.name.indexOf("copper_") < 0) {
                    var lowerY = blockState.upper ? by + 1 : by;
                    var doorKey = blockKey(bx, lowerY);
                    if (!changedDoors[doorKey]) {
                        changedDoors[doorKey] = true;
                        toggleDoor(bx, lowerY);
                    }
                }
            }
        }
        for (var i = 0; i < entities.length; i++) {
            var target = entities[i];
            if (target.remove || !(target instanceof PrimedTnt) && (!target.living || target.health <= 0)) {
                continue;
            }
            var dx = target.x + target.w / 2 - cx;
            var feetY = target.y + target.h;
            var feetDy = feetY - cy;
            var distance = sqrt(dx * dx + feetDy * feetDy);
            if (distance >= tileSize * entityRadius) {
                continue;
            }
            var eyeHeight = target.sneaking ? 1.27 : target.eyeHeight || 1.62;
            var eyeY = target instanceof PrimedTnt ? target.y + target.h / 2 :
                feetY - min(target.h, eyeHeight * tileSize);
            var eyeDy = eyeY - cy;
            var directionLength = sqrt(dx * dx + eyeDy * eyeDy);
            if (directionLength < 0.00001) {
                continue;
            }
            var exposure = windBurstExposure(cx, cy, target);
            if (exposure <= 0) {
                continue;
            }
            var resistance = constrain(target.explosionKnockbackResistance || 0, 0, 1);
            var force = (1 - distance / (tileSize * entityRadius)) * exposure * burstStrength *
                (1 - resistance) * tileSize;
            target.vx += dx / directionLength * force;
            target.vy += eyeDy / directionLength * force;
            if (target === player && this.owner === player && eyeDy < 0 && force > 0) {
                target.windFallStart = feetY;
                target.fallDistance = 0;
            }
        }
        for (var j = 0; j < 8; j++) {
            var angle = j * 45;
            var puff = new EffectParticle("gust", cx, cy, cos(angle) * tileSize * 0.04,
                sin(angle) * tileSize * 0.04, tileSize * 0.7, 12);
            addParticle(puff);
        }
        this.remove = true;
    };

