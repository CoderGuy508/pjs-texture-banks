    var LivingMob = function(x, y, w, h) {
        LivingEntity.call(this, x, y, w, h);
        this.heldItem = null;
        this.pickedUpItem = false;
        this.pickedUpArmor = [false, false, false, false];
        this.deathTicks = 0;
        this.walkPhase = 0;
        this.previousWalkPhase = 0;
        this.walkAmount = 0;
        this.previousWalkAmount = 0;
        this.facing = 1;
        this.renderYaw = 69;
        this.previousRenderYaw = 69;
        this.headYaw = 69;
        this.previousHeadYaw = 69;
        this.headPitch = 0;
        this.previousHeadPitch = 0;
        this.path = [];
        this.pathDelay = 0;
    };
    LivingMob.prototype = Object.create(LivingEntity.prototype);
    LivingMob.prototype.constructor = LivingMob;
    LivingMob.prototype.equip = function(id, damage, enchantments, repairCost, customName) {
        if (!itemTypes.hasOwnProperty(id)) {
            return false;
        }
        var type = itemTypes[id];
        if (type.armorSlot) {
            this.armorEquipment[type.armorIndex] = makeStack(id, 1, damage, enchantments, repairCost, customName);
        } else {
            this.heldItem = makeStack(id, 1, damage, enchantments, repairCost, customName);
        }
        return true;
    };
    LivingMob.prototype.dropEquipmentSlot = function(slot) {
        var stack = slot === "mainhand" ? this.heldItem : this.armorEquipment[slot];
        var pickedUp = slot === "mainhand" ? this.pickedUpItem : this.pickedUpArmor[slot];
        if (pickedUp && stack) {
            dropItem(stack.id, 1, this.x, this.y + this.h * 0.5, 0, -0.12 * tileSize, 10, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
        }
        if (slot === "mainhand") {
            this.heldItem = null;
            this.pickedUpItem = false;
        } else {
            this.armorEquipment[slot] = null;
            this.pickedUpArmor[slot] = false;
        }
    };
    LivingMob.prototype.dropHeldItem = function() {
        this.dropEquipmentSlot("mainhand");
    };
    LivingMob.prototype.pickUpEquipment = function() {
        for (var i = 0; i < entities.length; i++) {
            var item = entities[i];
            if (!(item instanceof ItemEntity) || item.remove || item.collecting || item.pickupDelay > 0 ||
                    !itemTypes[item.id]) {
                continue;
            }
            var type = itemTypes[item.id];
            if (!type.tool && !type.armorSlot) {
                continue;
            }
            var slot = type.armorSlot ? type.armorIndex : "mainhand";
            var previous = slot === "mainhand" ? this.heldItem : this.armorEquipment[slot];
            var score = slot === "mainhand" ? itemAttackDamage(item) : type.defense || 0;
            var previousType = previous && itemTypes[previous.id];
            var oldScore = previous ? slot === "mainhand" ? itemAttackDamage(previous) : previousType.defense || 0 : -1;
            var better = score > oldScore || score === oldScore && previous &&
                (type.toughness || 0) > (previousType.toughness || 0) ||
                score === oldScore && previous && item.id === previous.id && item.damage < previous.damage;
            if (!better || !overlaps(this.x - 0.35 * tileSize, this.y, this.x + this.w + 0.35 * tileSize,
                    this.y + this.h + 0.15 * tileSize,
                    {left: item.x, top: item.y, right: item.x + item.w, bottom: item.y + item.h})) {
                continue;
            }
            this.dropEquipmentSlot(slot);
            this.equip(item.id, item.damage, item.enchantments, item.repairCost, item.customName);
            this.persistentEquipment = true;
            if (slot === "mainhand") {
                this.pickedUpItem = true;
            } else {
                this.pickedUpArmor[slot] = true;
            }
            item.count--;
            if (item.count <= 0) {
                item.remove = true;
            }
            return;
        }
    };
    LivingMob.prototype.damage = function(amount, cause, source) {
        if (this.statusEffects.fire_resistance && (cause === "fire" || cause === "lava")) {
            return false;
        }
        amount = this.acceptDamage(amount);
        if (!amount) {
            return false;
        }
        if ((this.skeleton || this.zombie) && source && source !== this && source.living && source.health > 0) {
            this.targetMob = source;
            this.targetTicks = 60;
            this.pathDelay = 0;
        }
        if (cause === "player" || cause === "player_projectile") {
            this.lastPlayerHitTick = simulationTicks;
            if (this.zombie) {
                alertZombies(this);
            }
        }
        this.applyDamage(amount, cause, source);
        if (this.health <= 0) {
            this.deathTicks = 1;
            this.projectileTarget = false;
            this.blocksPlacement = false;
            this.dropHeldItem();
            for (var armorIndex = 0; armorIndex < this.armorEquipment.length; armorIndex++) {
                this.dropEquipmentSlot(armorIndex);
            }
            if (this.dropDeathLoot && (cause === "player" || cause === "player_projectile" ||
                    this.lastPlayerHitTick !== undefined && simulationTicks - this.lastPlayerHitTick <= 100)) {
                this.dropDeathLoot();
            }
        }
        return true;
    };

    var zombieFollowRange = 35;
    var alertZombies = function(zombie) {
        zombie.targetTicks = 60;
        zombie.pathDelay = 0;
        for (var i = 0; i < entities.length; i++) {
            var other = entities[i];
            if (other.zombie && other.health > 0 && !other.remove && !other.targetTicks &&
                    abs(other.x - zombie.x) <= zombieFollowRange * tileSize &&
                    abs(other.y - zombie.y) <= 10 * tileSize) {
                other.targetTicks = 60;
                other.pathDelay = 0;
            }
        }
    };

    var mobNodeClear = function(x, feetY) {
        if (!inWorld(x, feetY) || !inWorld(x, feetY - 2)) {
            return false;
        }
        var left = (x + 0.2) * tileSize;
        var top = (feetY - 1.95) * tileSize;
        return areaIsClear(left, top, 0.6 * tileSize, 1.95 * tileSize, true) &&
            !areaIsClear(left, feetY * tileSize + 0.01 * tileSize, 0.6 * tileSize, 0.08 * tileSize, true);
    };
    var mobPathSurfaces = function(mob, x, feet, maxDrop) {
        var center = (x + 0.5) * tileSize;
        var left = center - mob.w / 2;
        var first = feet - 1;
        var last = feet + maxDrop;
        var boxes = getCollisionBoxes(left, first * tileSize, left + mob.w,
            (last + 0.01) * tileSize, true);
        boxes = boxes.concat(naturalTreeTops(left, first * tileSize, left + mob.w,
            (last + 0.01) * tileSize));
        var surfaces = [];
        var seen = {};
        for (var i = 0; i < boxes.length; i++) {
            var box = boxes[i];
            var y = box.top / tileSize;
            var key = round(y * 1024);
            if (box.right <= left || box.left >= left + mob.w || y < first - 0.001 ||
                    y > last + 0.001 || seen[key] ||
                    !inWorld(x, floor(y)) || !inWorld(x, floor(y - mob.h / tileSize)) ||
                    !areaIsClear(left, box.top - mob.h, mob.w, mob.h - 0.001 * tileSize, true)) {
                continue;
            }
            seen[key] = true;
            surfaces.push(y);
        }
        surfaces.sort(function(a, b) {
            return abs(a - feet) - abs(b - feet);
        });
        return surfaces;
    };
    var mobPathTransitionClear = function(mob, from, x, feet) {
        var fromLeft = (from.x + 0.5) * tileSize - mob.w / 2;
        var toLeft = (x + 0.5) * tileSize - mob.w / 2;
        var highFeet = min(from.y, feet) * tileSize;
        var height = mob.h - 0.001 * tileSize;
        if (feet < from.y && !areaIsClear(fromLeft, highFeet - mob.h,
                mob.w, (from.y - feet) * tileSize + height, true)) {
            return false;
        }
        if (feet > from.y && !areaIsClear(toLeft, highFeet - mob.h,
                mob.w, (feet - from.y) * tileSize + height, true)) {
            return false;
        }
        return areaIsClear(min(fromLeft, toLeft), highFeet - mob.h,
            mob.w + abs(toLeft - fromLeft), height, true);
    };
    var searchMobPath = function(mob, targetX, targetY, maxDistance, maxDrop, limit, verticalWeight) {
        var sx = floor((mob.x + mob.w / 2) / tileSize);
        var sy = (mob.y + mob.h) / tileSize;
        var nodes = [{x: sx, y: sy, parent: -1}];
        var visited = {};
        visited[sx + "," + round(sy * 1024)] = true;
        var best = 0;
        var bestScore = abs(targetX - sx) + abs(targetY - sy) * verticalWeight;
        for (var index = 0; index < nodes.length && index < limit; index++) {
            var node = nodes[index];
            var score = abs(targetX - node.x) + abs(targetY - node.y) * verticalWeight;
            if (score < bestScore) {
                best = index;
                bestScore = score;
            }
            if (score < 0.05) {
                break;
            }
            var ladderRow = floor(node.y - 0.01);
            if (blockTypes[blockAt(node.x, ladderRow)].ladder) {
                for (var vertical = -1; vertical <= 1; vertical += 2) {
                    var ladderFeet = node.y + vertical;
                    var ladderKey = node.x + "," + round(ladderFeet * 1024);
                    var ladderX = (node.x + 0.5) * tileSize - mob.w / 2;
                    var ladderTop = min(node.y, ladderFeet) * tileSize - mob.h;
                    if (!visited[ladderKey] && abs(ladderFeet - sy) <= 8 &&
                            inWorld(node.x, floor(ladderFeet - 0.01)) &&
                            areaIsClear(ladderX, ladderTop, mob.w,
                                mob.h + abs(ladderFeet - node.y) * tileSize - 0.001 * tileSize, true)) {
                        visited[ladderKey] = true;
                        nodes.push({x: node.x, y: ladderFeet, parent: index, ladder: true});
                    }
                }
            }
            for (var dir = -1; dir <= 1; dir += 2) {
                var nx = node.x + dir;
                if (abs(nx - sx) > maxDistance) {
                    continue;
                }
                var surfaces = mobPathSurfaces(mob, nx, node.y, maxDrop);
                for (var i = 0; i < surfaces.length; i++) {
                    var ny = surfaces[i];
                    var key = nx + "," + round(ny * 1024);
                    if (visited[key] || abs(ny - sy) > 8 ||
                            !mobPathTransitionClear(mob, node, nx, ny)) {
                        continue;
                    }
                    visited[key] = true;
                    nodes.push({x: nx, y: ny, parent: index});
                }
            }
        }
        var path = [];
        while (best > 0) {
            path.push(nodes[best]);
            best = nodes[best].parent;
        }
        path.reverse();
        return path;
    };
    var findMobPath = function(mob, target) {
        return searchMobPath(mob, floor((target.x + target.w / 2) / tileSize),
            (target.y + target.h) / tileSize, 16, 3, 120, 2);
    };

    var findMobWaterExit = function(mob, current, preferred) {
        var center = (mob.x + mob.w / 2) / tileSize;
        var surface = (mob.y + mob.h) / tileSize - current.depth;
        var feetY = floor(surface + 0.05);
        var first = preferred < 0 ? -1 : 1;
        var closest = 0;
        var bestDistance = Infinity;
        for (var side = 0; side < 2; side++) {
            var direction = side === 0 ? first : -first;
            for (var distance = 1; distance <= 8; distance++) {
                var column = floor(center) + direction * distance;
                var left = (column + 0.5) * tileSize - mob.w / 2;
                var feet = feetY * tileSize;
                if (areaIsClear(left, feet - mob.h, mob.w, mob.h, true) &&
                        !areaIsClear(left, feet + 0.01 * tileSize, mob.w, 0.08 * tileSize, true) &&
                        !waterAtPoint(left + mob.w / 2, feet - 0.05 * tileSize)) {
                    var score = distance + (preferred && direction !== preferred ? 2 : 0);
                    if (score < bestDistance) {
                        closest = direction;
                        bestDistance = score;
                    }
                    break;
                }
            }
        }
        return closest;
    };

    var guideMobOutOfWater = function(mob, current, preferred) {
        mob.waterExitDelay = (mob.waterExitDelay || 0) - 1;
        if (mob.waterExitDelay <= 0) {
            mob.waterExitDirection = findMobWaterExit(mob, current, preferred);
            mob.waterExitDelay = 20;
        }
        var direction = mob.waterExitDirection || preferred;
        if (!direction) {
            return;
        }
        mob.facing = direction;
        if (mob.vx * direction < 0) {
            mob.vx *= 0.5;
        }
        mob.vx += direction * 0.02 * (mob.passiveSpeedFactor || 1) *
            (mob.panicTicks > 0 ? (mob.panicSpeedMultiplier || 1.25) : 1) * tileSize;
        var probe = direction * 0.08 * tileSize;
        var rise = 1.05 * tileSize;
        if (!areaIsClear(mob.x + probe, mob.y, mob.w, mob.h, true) &&
                areaIsClear(mob.x, mob.y - rise, mob.w, mob.h, true) &&
                areaIsClear(mob.x + probe, mob.y - rise, mob.w, mob.h, true)) {
            mob.vy = min(mob.vy, -0.22 * tileSize);
        }
    };

    var Cow = function(x, y, variant) {
        LivingMob.call(this, x, y, 0.9 * tileSize, 1.4 * tileSize);
        this.cow = true;
        this.passiveSpeedFactor = 1;
        this.panicSpeedMultiplier = 2;
        this.variant = variant || "temperate";
        this.maxHealth = 10;
        this.health = 10;
        this.eyeHeight = 1.3;
        this.idleTicks = 0;
        this.panicTicks = 0;
        this.panicStuckTicks = 0;
        this.idleDirection = 0;
        this.baby = false;
        this.growthTicks = 0;
        this.breedCooldown = 0;
        this.loveTicks = 0;
        this.courtshipTicks = 0;
    };
    Cow.prototype = Object.create(LivingMob.prototype);
    Cow.prototype.constructor = Cow;
    Cow.prototype.setBaby = function(baby) {
        var scale = baby ? 0.5 : 1;
        var width = 0.9 * tileSize * scale;
        var height = (this.pig ? 0.9 : this.sheep ? 1.3 : 1.4) * tileSize * scale;
        var left = this.x + (this.w - width) / 2;
        var top = this.y + this.h - height;
        if (!baby && !areaIsClear(left, top, width, height, !this.collidesWithNaturalTrees)) {
            return false;
        }
        this.x = left;
        this.y = top;
        this.w = width;
        this.h = height;
        this.previousH = height;
        this.eyeHeight = (this.pig ? 0.765 : this.sheep ? 1.235 : 1.3) * scale;
        this.baby = baby;
        this.growthTicks = baby ? 24000 : 0;
        return true;
    };
    Cow.prototype.foodMatches = function(stack) {
        return !!stack && (this.pig ? stack.id === "carrot" || stack.id === "potato" || stack.id === "beetroot" : stack.id === "wheat");
    };
    Cow.prototype.sameSpecies = function(other) {
        return !!other && (this.pig && other.pig || this.sheep && other.sheep || this.cow && other.cow);
    };
    Cow.prototype.feed = function(stack, hand) {
        if (!this.foodMatches(stack) || this.health <= 0) {
            return false;
        }
        if (this.baby) {
            this.growthTicks = max(1, this.growthTicks - max(1, floor(this.growthTicks * 0.1)));
        } else if (!this.breedCooldown && !this.loveTicks) {
            this.loveTicks = 600;
            this.courtshipTicks = 0;
        } else {
            return false;
        }
        consumeHeldItem(stack, hand);
        return true;
    };
    var sheepChildColor = function(first, second) {
        if (first === second) {
            return first;
        }
        var mixes = [["red", "yellow", "orange"], ["red", "white", "pink"], ["blue", "white", "light_blue"],
            ["blue", "red", "purple"], ["blue", "green", "cyan"], ["green", "white", "lime"],
            ["black", "white", "gray"], ["gray", "white", "light_gray"], ["purple", "pink", "magenta"]];
        for (var i = 0; i < mixes.length; i++) {
            var mix = mixes[i];
            if (mix[0] === first && mix[1] === second || mix[1] === first && mix[0] === second) {
                return mix[2];
            }
        }
        return random(1) < 0.5 ? first : second;
    };
    Cow.prototype.makeChild = function(partner) {
        var x = (this.x + this.w / 2 + partner.x + partner.w / 2) / 2;
        var feet = max(this.y + this.h, partner.y + partner.h);
        var child = this.pig ? new Pig(x, feet, random(1) < 0.5 ? this.variant : partner.variant) :
            this.sheep ? new Sheep(x, feet) : new Cow(x, feet, random(1) < 0.5 ? this.variant : partner.variant);
        child.x = x - child.w / 2;
        child.y = feet - child.h;
        child.setBaby(true);
        if (child.sheep) {
            child.woolColor = sheepChildColor(this.woolColor, partner.woolColor);
        }
        entities.push(child);
        this.loveTicks = 0;
        partner.loveTicks = 0;
        this.breedCooldown = 6000;
        partner.breedCooldown = 6000;
        this.courtshipTicks = 0;
        partner.courtshipTicks = 0;
        dropExperience(x, feet - tileSize * 0.4, 1 + floor(random(7)));
    };
    Cow.prototype.farmingTarget = function() {
        if (this.loveTicks > 0 && !this.baby) {
            var mate = null;
            var closest = 8 * tileSize;
            for (var i = 0; i < entities.length; i++) {
                var other = entities[i];
                if (other === this || other.remove || other.health <= 0 || other.baby || !other.loveTicks || !this.sameSpecies(other)) {
                    continue;
                }
                var distance = abs(other.x + other.w / 2 - (this.x + this.w / 2));
                if (distance < closest && abs(other.y - this.y) < 4 * tileSize) {
                    closest = distance;
                    mate = other;
                }
            }
            if (mate) {
                if (closest < tileSize && abs((this.y + this.h) - (mate.y + mate.h)) < tileSize &&
                        !mobSightBlocked(this.x + this.w / 2, this.y + this.h / 2,
                            mate.x + mate.w / 2, mate.y + mate.h / 2)) {
                    this.courtshipTicks++;
                    if (this.courtshipTicks >= 60) {
                        this.makeChild(mate);
                    }
                } else {
                    this.courtshipTicks = 0;
                }
                return {entity: mate, stop: tileSize * 0.65, speed: 1};
            }
            this.courtshipTicks = 0;
        }
        if (player && player.health > 0 && (this.foodMatches(selectedStack()) || this.foodMatches(offhand[0]))) {
            var dx = abs(player.x + player.w / 2 - (this.x + this.w / 2));
            if (dx < 10 * tileSize && abs(player.y - this.y) < 6 * tileSize) {
                return {entity: player, stop: tileSize * 2.5, speed: 1.25};
            }
        }
        if (this.baby) {
            var parent = null;
            var nearest = 8 * tileSize;
            for (var p = 0; p < entities.length; p++) {
                var adult = entities[p];
                if (adult !== this && !adult.baby && !adult.remove && adult.health > 0 && this.sameSpecies(adult)) {
                    var separation = abs(adult.x - this.x);
                    if (separation < nearest && separation > 3 * tileSize && abs(adult.y - this.y) < 4 * tileSize) {
                        nearest = separation;
                        parent = adult;
                    }
                }
            }
            if (parent) {
                return {entity: parent, stop: tileSize * 2, speed: 1.25};
            }
        }
        return null;
    };
    Cow.prototype.startPanic = function(source) {
        this.panicTicks = 80;
        this.panicStuckTicks = 0;
        if (source && typeof source.x === "number") {
            this.idleDirection = source.x + (source.w || 0) / 2 > this.x + this.w / 2 ? -1 : 1;
        } else {
            this.idleDirection = random(1) < 0.5 ? -1 : 1;
        }
        this.path = [];
        this.pathDelay = 0;
    };
    Cow.prototype.onIgnited = function() {
        this.startPanic(null);
    };
    Cow.prototype.damage = function(amount, cause, source) {
        if (!LivingMob.prototype.damage.call(this, amount, cause, source)) {
            return false;
        }
        if (this.health > 0 && (cause !== "fire" && cause !== "lava" || !this.panicTicks)) {
            this.startPanic(source);
        }
        return true;
    };
    Cow.prototype.dropDeathLoot = function() {
        if (this.baby) {
            return;
        }
        var leather = floor(random(3));
        if (leather) {
            dropItem("leather", leather, this.x, this.y + this.h * 0.5, 0, -0.1 * tileSize);
        }
        dropItem(this.burnTicks > 0 ? "cooked_beef" : "beef", 1 + floor(random(3)),
            this.x, this.y + this.h * 0.5, 0, -0.1 * tileSize);
        dropExperience(this.x + this.w / 2, this.y + this.h / 2, 1 + floor(random(3)));
    };
    Cow.prototype.update = function() {
        if (this.health <= 0) {
            this.deathTicks++;
            if (this.deathTicks >= 20) {
                spawnMobPoof(this);
                this.remove = true;
            }
            return;
        }
        if (this.baby && this.growthTicks > 0) {
            this.growthTicks--;
            if (this.growthTicks === 0 && !this.setBaby(false)) {
                this.growthTicks = 20;
            }
        }
        if (this.breedCooldown > 0) {
            this.breedCooldown--;
        }
        if (this.loveTicks > 0) {
            this.loveTicks--;
            if (simulationTicks % 10 === 0) {
                addParticle(new EffectParticle("heart", this.x + random(this.w), this.y - random(0.2, 0.5) * tileSize,
                    random(-0.01, 0.01) * tileSize, -0.04 * tileSize, 0.4 * tileSize, 20));
            }
        }
        this.previousWalkPhase = this.walkPhase;
        this.previousWalkAmount = this.walkAmount;
        this.previousRenderYaw = this.renderYaw;
        this.previousHeadYaw = this.headYaw;
        this.previousHeadPitch = this.headPitch;
        if (this.burnTicks > 0) {
            this.panicTicks = max(this.panicTicks, 80);
        }
        if (this.panicTicks > 0) {
            this.panicTicks--;
            if (this.panicTicks === 0) {
                this.idleTicks = 0;
                this.panicStuckTicks = 0;
            }
        }
        if (!this.panicTicks) {
            this.idleTicks--;
            if (this.idleTicks <= 0) {
                this.idleTicks = 30 + floor(random(70));
                this.idleDirection = random(3) < 1 ? 0 : random(1) < 0.5 ? -1 : 1;
                this.pathDelay = 0;
            }
        }
        var target = !this.panicTicks ? this.farmingTarget() : null;
        if (target) {
            var targetDx = target.entity.x + target.entity.w / 2 - (this.x + this.w / 2);
            var targetDirection = abs(targetDx) > target.stop ? (targetDx < 0 ? -1 : 1) : 0;
            if (targetDirection !== this.idleDirection) {
                this.idleDirection = targetDirection;
                this.path = [];
                this.pathDelay = 0;
            }
            this.idleTicks = 20;
        }
        var center = this.x + this.w / 2;
        var feet = (this.y + this.h) / tileSize;
        var wet = entityWaterCurrent(this, false);
        if (this.idleDirection && !wet) {
            this.pathDelay--;
            if (this.pathDelay <= 0) {
                this.path = findAnimalPath(this, this.idleDirection, this.panicTicks ? 8 : 5);
                if (this.panicTicks && !this.path.length) {
                    this.idleDirection = -this.idleDirection;
                    this.path = findAnimalPath(this, this.idleDirection, 8);
                }
                this.pathDelay = this.path.length ? 20 : 10;
            }
            var node = this.path[0];
            if (node && abs((node.x + 0.5) * tileSize - center) < 0.14 * tileSize && abs(feet - node.y) < 0.3) {
                this.path.shift();
                node = this.path[0];
                if (!node && this.panicTicks) {
                    this.pathDelay = 0;
                }
            }
            if (node) {
                var direction = abs((node.x + 0.5) * tileSize - center) < 0.14 * tileSize ? 0 :
                    (node.x + 0.5) * tileSize < center ? -1 : 1;
                if (direction) {
                    this.facing = direction;
                }
                var panicSpeed = this.panicTicks ? this.panicSpeedMultiplier : target ? target.speed : 1;
                this.vx += direction * (this.onGround ? 0.025 : 0.005) * this.passiveSpeedFactor * panicSpeed * tileSize;
                if (node.ladder && entityOnLadder(this)) {
                    this.vy = (node.y < feet ? -0.2 : 0.15) * tileSize;
                } else if (node.y < feet - 0.6 && this.onGround) {
                    this.vy = -0.42 * tileSize;
                }
            } else if (!this.panicTicks) {
                this.idleDirection = 0;
                this.idleTicks = 0;
            }
        }
        if (wet) {
            this.vx += wet.x;
            this.vy = max(this.vy + wet.y - 0.025 * tileSize, -0.12 * tileSize);
            guideMobOutOfWater(this, wet, this.idleDirection);
            if (this.waterExitDirection) {
                this.idleDirection = this.waterExitDirection;
            }
        } else {
            this.waterExitDirection = 0;
            this.waterExitDelay = 0;
        }
        var oldX = this.x;
        var oldY = this.y;
        var wasGrounded = this.onGround;
        this.move(wet ? 0 : tileSize * 0.6);
        this.updateFall(oldY, wasGrounded, !!wet || entityOnLadder(this));
        var distance = abs(this.x - oldX) / tileSize;
        if (this.panicTicks && !wet && this.path.length && this.onGround) {
            if (distance < 0.002) {
                this.panicStuckTicks++;
            } else {
                this.panicStuckTicks = 0;
            }
            if (this.panicStuckTicks >= 12) {
                this.idleDirection = -this.idleDirection;
                this.path = [];
                this.pathDelay = 0;
                this.panicStuckTicks = 0;
            }
        } else {
            this.panicStuckTicks = 0;
        }
        this.walkPhase += distance * 165;
        this.walkAmount += (min(1, distance * 7) - this.walkAmount) * 0.4;
        this.renderYaw += (this.facing * 69 - this.renderYaw) * 0.25;
        var playerDx = player.x + player.w / 2 - center;
        var playerDy = player.y + player.h / 2 - (this.y + this.h / 2);
        var look = !this.panicTicks && abs(playerDx) < 6 * tileSize && abs(playerDy) < 3 * tileSize;
        var head = look ? constrain(playerDx < 0 ? -69 : 69, this.renderYaw - 45, this.renderYaw + 45) : this.renderYaw;
        this.headYaw += (head - this.headYaw) * 0.2;
        this.headPitch += ((look ? constrain(atan2(playerDy, abs(playerDx) + tileSize), -25, 25) : 0) - this.headPitch) * 0.2;
        if (wet) {
            this.vx *= 0.8;
            this.vy = this.vy * 0.8 + 0.005 * tileSize;
        } else {
            this.vx *= this.onGround ? 0.546 : 0.91;
            this.vy = (this.vy + 0.08 * tileSize) * 0.98;
        }
    };
    var Pig = function(x, y, variant) {
        Cow.call(this, x, y, variant);
        this.cow = false;
        this.pig = true;
        this.passiveSpeedFactor = 1.25;
        this.panicSpeedMultiplier = 1.25;
        this.h = 0.9 * tileSize;
        this.previousH = this.h;
        this.eyeHeight = 0.765;
    };
    Pig.prototype = Object.create(Cow.prototype);
    Pig.prototype.constructor = Pig;
    Pig.prototype.dropDeathLoot = function() {
        if (this.baby) {
            return;
        }
        dropItem(this.burnTicks > 0 ? "cooked_porkchop" : "porkchop", 1 + floor(random(3)),
            this.x, this.y + this.h * 0.5, 0, -0.1 * tileSize);
        dropExperience(this.x + this.w / 2, this.y + this.h / 2, 1 + floor(random(3)));
    };
    var Sheep = function(x, y) {
        Cow.call(this, x, y, "temperate");
        this.cow = false;
        this.sheep = true;
        this.passiveSpeedFactor = 1.15;
        this.panicSpeedMultiplier = 1.25;
        this.h = 1.3 * tileSize;
        this.previousH = this.h;
        this.eyeHeight = 1.235;
        var chance = random(1);
        this.woolColor = chance < 0.81836 ? "white" : chance < 0.86836 ? "black" :
            chance < 0.91836 ? "gray" : chance < 0.96836 ? "light_gray" : chance < 0.99836 ? "brown" : "pink";
        this.sheared = false;
    };
    Sheep.prototype = Object.create(Cow.prototype);
    Sheep.prototype.constructor = Sheep;
    Sheep.prototype.dropDeathLoot = function() {
        if (this.baby) {
            return;
        }
        if (!this.sheared) {
            dropItem(this.woolColor + "_wool", 1, this.x, this.y + this.h * 0.5, 0, -0.1 * tileSize);
        }
        dropItem(this.burnTicks > 0 ? "cooked_mutton" : "mutton", 1 + floor(random(2)),
            this.x, this.y + this.h * 0.5, 0, -0.1 * tileSize);
        dropExperience(this.x + this.w / 2, this.y + this.h / 2, 1 + floor(random(3)));
    };
    Sheep.prototype.update = function() {
        Cow.prototype.update.call(this);
        if (this.health > 0 && this.sheared && this.onGround && random(1000) < 1) {
            var grassX = floor((this.x + this.w / 2) / tileSize);
            var grassY = floor((this.y + this.h + 0.05 * tileSize) / tileSize);
            if (blockAt(grassX, grassY) === 1) {
                setBlock(grassX, grassY, 2);
                this.sheared = false;
            }
        }
    };
    var animalSpawnClear = function(x, feet) {
        if (!inWorld(x, feet) || !inWorld(x, feet - 2)) {
            return false;
        }
        return areaIsClear((x + 0.05) * tileSize, (feet - 1.4) * tileSize,
            0.9 * tileSize, 1.4 * tileSize, true) &&
            !areaIsClear((x + 0.05) * tileSize, (feet + 0.01) * tileSize,
                0.9 * tileSize, 0.08 * tileSize, true);
    };
    var findAnimalPath = function(animal, direction, distance) {
        var startX = floor((animal.x + animal.w / 2) / tileSize);
        return searchMobPath(animal, startX + direction * distance,
            (animal.y + animal.h) / tileSize, distance + 2, 2, 80, 0);
    };
    var cowVariantAt = function(x, y) {
        var biome = getBiomeId(x, y);
        if (biome === "snowy_plains" || biome === "taiga") {
            return "cold";
        }
        if (biome === "savanna" || biome === "jungle" || biome === "mangrove_swamp") {
            return "warm";
        }
        return "temperate";
    };
    var pigVariantAt = function(x, y) {
        var biome = getBiomeId(x, y);
        if (biome === "taiga") {
            return "cold";
        }
        if (biome === "savanna" || biome === "jungle") {
            return "warm";
        }
        return "temperate";
    };
    var spawnAnimal = function(kind, Animal, height, variantAt) {
        if (!lighting.sky || lighting.dirty || lighting.pending || simulationTicks % 200 !== 1) {
            return;
        }
        var count = 0;
        for (var i = 0; i < entities.length; i++) {
            if (entities[i][kind] && !entities[i].remove) {
                count++;
            }
        }
        if (count >= 6) {
            return;
        }
        for (var attempt = 0; attempt < 12; attempt++) {
            var direction = random(1) < 0.5 ? -1 : 1;
            var x = floor((player.x + player.w / 2) / tileSize) + direction * floor(random(8, 30));
            if (!inWorld(x, 0) || !cellLoaded(x, 0)) {
                continue;
            }
            var y = terrainSurface(x);
            if (blockAt(x, y) !== 1 || !animalSpawnClear(x, y) ||
                    lightInColumn(lighting.sky, x, y - 1) - worldClock.skyDarkness < 9) {
                continue;
            }
            var animal = new Animal((x + 0.05) * tileSize, (y - height) * tileSize,
                variantAt ? variantAt(x, y) : undefined);
            var occupied = false;
            for (var entityIndex = 0; entityIndex < entities.length; entityIndex++) {
                var other = entities[entityIndex];
                if (other.living && !other.remove && overlaps(animal.x, animal.y, animal.x + animal.w, animal.y + animal.h,
                        {left: other.x, top: other.y, right: other.x + other.w, bottom: other.y + other.h})) {
                    occupied = true;
                    break;
                }
            }
            if (!occupied) {
                if (random(1) < 0.05) {
                    animal.setBaby(true);
                }
                entities.push(animal);
                break;
            }
        }
    };

    var Zombie = function(x, y) {
        LivingMob.call(this, x, y, 0.6 * tileSize, 1.95 * tileSize);
        this.attackDelay = 0;
        this.targetTicks = 0;
        this.pathTargetX = null;
        this.pathTargetY = null;
        this.pathStuckTicks = 0;
        this.despawnAge = 0;
        this.attackSwing = 0;
        this.previousAttackSwing = 0;
        this.burnTicks = 0;
        this.zombie = true;
        this.innateArmor = 2;
        this.effectImmunities.poison = true;
        this.canDrown = false;
        this.eyeHeight = 1.74;
    };
    Zombie.prototype = Object.create(LivingMob.prototype);
    Zombie.prototype.constructor = Zombie;
    Zombie.prototype.dropDeathLoot = function() {
        var flesh = floor(random(3));
        if (flesh) {
            dropItem("rotten_flesh", flesh, this.x, this.y + this.h * 0.5, 0, -0.12 * tileSize);
        }
        if (random(1) < 0.025) {
            var rareDrops = ["iron_ingot", "carrot", "potato"];
            dropItem(rareDrops[floor(random(rareDrops.length))], 1, this.x, this.y + this.h * 0.5, 0, -0.12 * tileSize);
        }
        dropExperience(this.x + this.w / 2, this.y + this.h / 2, 5);
    };
    Zombie.prototype.update = function() {
        var targetMob = this.targetMob && this.targetMob.health > 0 && !this.targetMob.remove ? this.targetMob : player;
        this.targetMob = targetMob;
        if (this.health <= 0) {
            this.deathTicks++;
            if (this.deathTicks >= 20) {
                spawnMobPoof(this);
                this.remove = true;
            }
            return;
        }
        this.previousAttackSwing = this.attackSwing;
        this.previousWalkPhase = this.walkPhase;
        this.previousWalkAmount = this.walkAmount;
        this.previousRenderYaw = this.renderYaw;
        this.previousHeadYaw = this.headYaw;
        this.previousHeadPitch = this.headPitch;
        if (this.attackDelay > 0) {
            this.attackDelay--;
        }
        if (this.attackSwing > 0) {
            this.attackSwing--;
        }
        var dx = targetMob.x + targetMob.w / 2 - (this.x + this.w / 2);
        var dy = targetMob.y + targetMob.h / 2 - (this.y + this.h / 2);
        var distance = sqrt(dx * dx + dy * dy) / tileSize;
        this.despawnAge = distance < 32 ? 0 : this.despawnAge + 1;
        if (!this.persistentEquipment && !this.pickedUpItem &&
                (distance > 128 || (distance > 32 && this.despawnAge > 600 && random(800) < 1))) {
            this.remove = true;
            return;
        }
        var center = this.x + this.w / 2;
        var eyeY = this.y + this.h - this.eyeHeight * tileSize;
        var headX = floor(center / tileSize);
        var headY = floor(eyeY / tileSize);
        var current = entityWaterCurrent(this, false);
        var wet = current !== null;
        var swimming = wet && current.depth >= 0.35;
        if (!this.creeper && simulationTicks % 5 === 0) {
            this.pickUpEquipment();
        }
        var localRain = weather.intensity > 0 && precipitationAt(headX, headY) === "rain";
        if (!this.creeper && !wet && !localRain && lighting.sky && lightInColumn(lighting.sky, headX, headY) >= 15 &&
                max(0, daylightFactor(worldClock.ticks) - 0.4) * 2 > random(30)) {
            igniteEntity(this, 160);
        }

        var canTarget = targetMob.health > 0 && distance <= (this.creeper ? 16 : zombieFollowRange);
        var seesPlayer = canTarget && !mobSightBlocked(center, eyeY, targetMob.x + targetMob.w / 2,
            targetMob.y + targetMob.h - (targetMob.sneaking ? 1.27 : 1.62) * tileSize);
        if (!canTarget) {
            this.targetTicks = 0;
        } else if (seesPlayer) {
            if (this.targetTicks === 0) {
                this.pathDelay = 0;
            }
            this.targetTicks = 60;
        } else if (this.targetTicks > 0) {
            this.targetTicks--;
        }

        var chasing = this.targetTicks > 0 && !(this.creeper && this.fuseProgress > 0);
        var moveAcceleration = this.onGround ? 0.0522 : 0.01035;
        var feetY = (this.y + this.h) / tileSize;
        if (chasing) {
            var targetColumn = floor((targetMob.x + targetMob.w / 2) / tileSize);
            var targetRow = floor((targetMob.y + targetMob.h + 0.05 * tileSize) / tileSize);
            if (targetColumn !== this.pathTargetX || targetRow !== this.pathTargetY) {
                this.pathDelay = min(this.pathDelay, 2);
            }
            this.pathDelay--;
            if (this.pathDelay <= 0) {
                this.path = findMobPath(this, targetMob);
                this.pathTargetX = targetColumn;
                this.pathTargetY = targetRow;
                this.pathDelay = this.path.length ? 6 + floor(random(4)) : 10 + floor(random(5));
            }
            var node = this.path[0];
            if (node && abs((node.x + 0.5) * tileSize - center) < 0.12 * tileSize && abs(feetY - node.y) < 0.3) {
                this.path.shift();
                node = this.path[0];
            }
            if (node && !swimming) {
                var moveDelta = (node.x + 0.5) * tileSize - center;
                if (abs(moveDelta) >= 0.12 * tileSize) {
                    this.facing = moveDelta < 0 ? -1 : 1;
                    this.vx += this.facing * moveAcceleration * tileSize;
                }
                if (node.ladder && entityOnLadder(this)) {
                    this.vy = (node.y < feetY ? -0.2 : 0.15) * tileSize;
                } else if (node.y < feetY - 0.6 && this.onGround) {
                    this.vy = -0.42 * tileSize;
                }
            } else if (seesPlayer && abs(dx) > 0.62 * tileSize && (abs(dy) < 0.75 * tileSize || wet)) {
                var direction = dx < 0 ? -1 : 1;
                if (wet || !this.onGround || mobPathSurfaces(this, headX + direction, feetY, 0.6).length > 0) {
                    this.facing = direction;
                    this.vx += direction * (swimming ? 0.02 : moveAcceleration) * tileSize;
                }
            }
            var reach = 0.8 * tileSize;
            if (!this.creeper && this.attackDelay === 0 && seesPlayer && this.x - reach < targetMob.x + targetMob.w &&
                    this.x + this.w + reach > targetMob.x && this.y < targetMob.y + targetMob.h &&
                    this.y + this.h > targetMob.y) {
                var hit = this.meleeHit(targetMob, 2 + itemAttackDamage(this.heldItem), "mob");
                if (hit && this.burnTicks > 0 && !this.heldItem && random(1) < 0.6) {
                    igniteEntity(targetMob, 80);
                }
                this.attackDelay = 20;
                this.attackSwing = 10;
                this.previousAttackSwing = 10;
            }
        } else if (!this.creeper || this.fuseProgress === 0) {
            this.path.length = 0;
            this.idleTicks = (this.idleTicks || 0) - 1;
            if (this.idleTicks <= 0) {
                this.idleTicks = 40 + floor(random(60));
                this.idleDirection = random(3) < 1 ? 0 : random(1) < 0.5 ? -1 : 1;
            }
            var nextX = floor((this.x + this.w / 2) / tileSize) + this.idleDirection;
            var idleSurfaces = this.idleDirection ? mobPathSurfaces(this, nextX, feetY, 0.6) : [];
            if (idleSurfaces.length && mobPathTransitionClear(this,
                    {x: nextX - this.idleDirection, y: feetY}, nextX, idleSurfaces[0])) {
                if (idleSurfaces[0] < feetY - 0.6 && this.onGround) {
                    this.vy = -0.42 * tileSize;
                }
                this.facing = this.idleDirection;
                this.vx += this.idleDirection * (this.onGround ? 0.03 : 0.00595) * tileSize;
            }
        }
        if (wet) {
            this.vx += current.x;
            var lift = constrain((current.depth - 0.2) / 0.45, 0, 1) * 0.028 * tileSize;
            this.vy = max(this.vy + current.y - lift, -0.12 * tileSize);
            var waterDirection = chasing && abs(dx) > 0.62 * tileSize ? (dx < 0 ? -1 : 1) : this.idleDirection || 0;
            guideMobOutOfWater(this, current, waterDirection);
            if (!chasing && this.waterExitDirection) {
                this.idleDirection = this.waterExitDirection;
            }
        } else {
            this.waterExitDirection = 0;
            this.waterExitDelay = 0;
        }
        var oldX = this.x;
        var oldY = this.y;
        var wasGrounded = this.onGround;
        this.move(swimming ? 0 : 0.6 * tileSize);
        this.updateFall(oldY, wasGrounded, wet || entityOnLadder(this));
        var walkDistance = abs(this.x - oldX) / tileSize;
        if (chasing && !wet && this.onGround && this.path.length && abs(dx) > 0.8 * tileSize) {
            if (walkDistance < 0.003) {
                this.pathStuckTicks++;
                if (this.pathStuckTicks >= 6) {
                    this.pathDelay = 0;
                    this.pathStuckTicks = 0;
                }
            } else {
                this.pathStuckTicks = 0;
            }
        } else {
            this.pathStuckTicks = 0;
        }
        this.walkPhase += walkDistance * 160;
        this.walkAmount += (min(1, walkDistance * 7) - this.walkAmount) * 0.4;
        if (this.walkAmount < 0.005) {
            this.walkAmount = 0;
        }
        if (chasing && walkDistance < 0.005 && abs(dx) > 0.001 * tileSize) {
            this.facing = dx < 0 ? -1 : 1;
        }
        this.renderYaw += (this.facing * 69 - this.renderYaw) * 0.4;
        var looking = chasing;
        var headTarget = looking ? (dx < 0 ? -69 : 69) : this.renderYaw;
        headTarget = constrain(headTarget, this.renderYaw - 55, this.renderYaw + 55);
        var pitchTarget = looking ? constrain(atan2(dy, abs(dx) + tileSize), -45, 45) : 0;
        this.headYaw += (headTarget - this.headYaw) * 0.3;
        this.headPitch += (pitchTarget - this.headPitch) * 0.3;
        if (wet) {
            this.vx *= 0.8;
            this.vy = this.vy * 0.8 + 0.005 * tileSize;
        } else {
            this.vx *= this.onGround ? 0.546 : 0.91;
            this.vy = (this.vy + 0.08 * tileSize) * 0.98;
        }
    };

    var Creeper = function(x, y) {
        Zombie.call(this, x, y);
        this.zombie = false;
        this.creeper = true;
        this.hostile = true;
        this.innateArmor = 0;
        this.h = 1.7 * tileSize;
        this.previousH = this.h;
        this.eyeHeight = 1.53;
        this.effectImmunities.poison = false;
        this.fuseProgress = 0;
        this.ignited = false;
        this.powered = false;
    };
    Creeper.prototype = Object.create(Zombie.prototype);
    Creeper.prototype.constructor = Creeper;
    Creeper.prototype.dropDeathLoot = function() {
        var count = floor(random(3));
        if (count) {
            dropItem("gunpowder", count, this.x, this.y + this.h * 0.5, 0, -0.12 * tileSize);
        }
        dropExperience(this.x + this.w / 2, this.y + this.h / 2, 5);
    };
    Creeper.prototype.updateFall = function(oldY, wasGrounded, wet) {
        var distance = this.fallDistance + max(0, this.y - oldY) / tileSize;
        LivingEntity.prototype.updateFall.call(this, oldY, wasGrounded, wet);
        if (!wet && this.onGround && !wasGrounded && distance > 3 && this.health > 0) {
            this.fuseProgress = min(25, this.fuseProgress + floor(distance * 1.5));
        }
    };
    Creeper.prototype.update = function() {
        if (this.health <= 0) {
            Zombie.prototype.update.call(this);
            return;
        }
        var dx = player.x + player.w / 2 - (this.x + this.w / 2);
        var dy = player.y + player.h / 2 - (this.y + this.h / 2);
        var distance = sqrt(dx * dx + dy * dy) / tileSize;
        var visible = player.health > 0 && !mobSightBlocked(this.x + this.w / 2,
            this.y + this.h - this.eyeHeight * tileSize, player.x + player.w / 2, player.y + player.h * 0.5);
        var swelling = this.ignited || visible && (this.fuseProgress > 0 ? distance <= 7 : distance < 3);
        this.fuseProgress = constrain(this.fuseProgress + (swelling ? 1 : -1), 0, 30);
        if (this.fuseProgress >= 30) {
            this.remove = true;
            new Explosion(this.x + this.w / 2, this.y + this.h / 2, this.powered ? 6 : 3, this).explode();
            return;
        }
        if (this.fuseProgress > 0) {
            this.vx = 0;
        }
        Zombie.prototype.update.call(this);
    };

    var Skeleton = function(x, y) {
        Zombie.call(this, x, y);
        this.zombie = false;
        this.skeleton = true;
        this.hostile = true;
        this.attackDelay = 20;
        this.innateArmor = 0;
        this.eyeHeight = 1.74;
        this.heldItem = makeStack("bow", 1);
        this.targetMob = null;
    };
    Skeleton.prototype = Object.create(Zombie.prototype);
    Skeleton.prototype.constructor = Skeleton;
    Skeleton.prototype.dropDeathLoot = function() {
        var bones = floor(random(3));
        var arrows = floor(random(3));
        if (bones) {
            dropItem("bone", bones, this.x, this.y + this.h * 0.5, 0, -0.12 * tileSize);
        }
        if (arrows) {
            dropItem("arrow", arrows, this.x, this.y + this.h * 0.5, 0, -0.12 * tileSize);
        }
        dropExperience(this.x + this.w / 2, this.y + this.h / 2, 5);
    };
    Skeleton.prototype.update = function() {
        var targetMob = this.targetMob && this.targetMob.health > 0 && !this.targetMob.remove ? this.targetMob : player;
        this.targetMob = targetMob;
        if (this.health <= 0) {
            this.deathTicks++;
            if (this.deathTicks >= 20) {
                spawnMobPoof(this);
                this.remove = true;
            }
            return;
        }
        this.previousAttackSwing = this.attackSwing;
        this.previousWalkPhase = this.walkPhase;
        this.previousWalkAmount = this.walkAmount;
        this.previousRenderYaw = this.renderYaw;
        this.previousHeadYaw = this.headYaw;
        this.previousHeadPitch = this.headPitch;
        if (this.attackDelay > 0) {
            this.attackDelay--;
        }
        if (this.attackSwing > 0) {
            this.attackSwing--;
        }
        var dx = targetMob.x + targetMob.w / 2 - (this.x + this.w / 2);
        var dy = targetMob.y + targetMob.h / 2 - (this.y + this.h / 2);
        var distance = sqrt(dx * dx + dy * dy) / tileSize;
        this.despawnAge = distance < 32 ? 0 : this.despawnAge + 1;
        if (!this.persistentEquipment && !this.pickedUpItem &&
                (distance > 128 || (distance > 32 && this.despawnAge > 600 && random(800) < 1))) {
            this.remove = true;
            return;
        }
        var center = this.x + this.w / 2;
        var eyeY = this.y + this.h - 1.74 * tileSize;
        var headX = floor(center / tileSize);
        var headY = floor(eyeY / tileSize);
        var current = entityWaterCurrent(this, false);
        var wet = current !== null;
        var swimming = wet && current.depth >= 0.35;
        if (simulationTicks % 5 === 0) {
            this.pickUpEquipment();
        }
        var localRain = weather.intensity > 0 && precipitationAt(headX, headY) === "rain";
        if (!wet && !localRain && lighting.sky && lightInColumn(lighting.sky, headX, headY) >= 15 &&
                max(0, daylightFactor(worldClock.ticks) - 0.4) * 2 > random(30)) {
            igniteEntity(this, 160);
        }

        var canTarget = targetMob.health > 0 && distance <= 16;
        var seesPlayer = canTarget && !mobSightBlocked(center, eyeY, targetMob.x + targetMob.w / 2,
            targetMob.y + targetMob.h - (targetMob.sneaking ? 1.27 : 1.62) * tileSize);
        if (!seesPlayer && this.attackDelay < 20) {
            this.attackDelay = 20;
        }
        if (!canTarget) {
            this.targetTicks = 0;
        } else if (seesPlayer) {
            if (this.targetTicks === 0) {
                this.pathDelay = 0;
            }
            this.targetTicks = 60;
        } else if (this.targetTicks > 0) {
            this.targetTicks--;
        }

        var chasing = this.targetTicks > 0;
        var moveAcceleration = this.onGround ? 0.0522 : 0.01035;
        var feetY = (this.y + this.h) / tileSize;
        if (chasing) {
            var targetColumn = floor((targetMob.x + targetMob.w / 2) / tileSize);
            var targetRow = floor((targetMob.y + targetMob.h + 0.05 * tileSize) / tileSize);
            if (targetColumn !== this.pathTargetX || targetRow !== this.pathTargetY) {
                this.pathDelay = min(this.pathDelay, 2);
            }
            this.pathDelay--;
            if (seesPlayer && distance <= 10) {
                this.path = [];
            } else if (this.pathDelay <= 0) {
                this.path = findMobPath(this, targetMob);
                this.pathTargetX = targetColumn;
                this.pathTargetY = targetRow;
                this.pathDelay = this.path.length ? 6 + floor(random(4)) : 10 + floor(random(5));
            }
            var node = this.path[0];
            if (node && abs((node.x + 0.5) * tileSize - center) < 0.12 * tileSize && abs(feetY - node.y) < 0.3) {
                this.path.shift();
                node = this.path[0];
            }
            var retreat = seesPlayer && distance < 5 && !swimming;
            var holdRange = seesPlayer && distance >= 5 && distance <= 10 && !swimming;
            if (retreat) {
                var retreatDirection = dx < 0 ? 1 : -1;
                var retreatX = floor(center / tileSize) + retreatDirection;
                var retreatSurfaces = mobPathSurfaces(this, retreatX, feetY, 0.6);
                if (retreatSurfaces.length && mobPathTransitionClear(this,
                        {x: retreatX - retreatDirection, y: feetY}, retreatX, retreatSurfaces[0])) {
                    this.vx += retreatDirection * moveAcceleration * tileSize;
                    if (retreatSurfaces[0] < feetY - 0.6 && this.onGround) {
                        this.vy = -0.42 * tileSize;
                    }
                }
            } else if (holdRange) {
                this.vx *= 0.6;
            } else if (node && !swimming) {
                var moveDelta = (node.x + 0.5) * tileSize - center;
                if (abs(moveDelta) >= 0.12 * tileSize) {
                    this.facing = moveDelta < 0 ? -1 : 1;
                    this.vx += this.facing * moveAcceleration * tileSize;
                }
                if (node.ladder && entityOnLadder(this)) {
                    this.vy = (node.y < feetY ? -0.2 : 0.15) * tileSize;
                } else if (node.y < feetY - 0.6 && this.onGround) {
                    this.vy = -0.42 * tileSize;
                }
            } else if (seesPlayer && abs(dx) > 0.62 * tileSize && (abs(dy) < 0.75 * tileSize || wet)) {
                var direction = dx < 0 ? -1 : 1;
                if (wet || !this.onGround || mobPathSurfaces(this, headX + direction, feetY, 0.6).length > 0) {
                    this.facing = direction;
                    this.vx += direction * (swimming ? 0.02 : moveAcceleration) * tileSize;
                }
            }
            var hasBow = this.heldItem && this.heldItem.id === "bow";
            if (hasBow && seesPlayer && distance <= 15 && this.attackDelay === 0) {
                var shotX = this.x + this.w / 2;
                var shotY = this.y + this.h - this.eyeHeight * tileSize;
                var aimX = targetMob.x + targetMob.w / 2 - shotX;
                var aimY = targetMob.y + targetMob.h * 0.35 - shotY;
                var shotLength = max(0.001, sqrt(aimX * aimX + aimY * aimY));
                var spreadX = (random(-1, 1) + random(-1, 1)) * 0.035;
                var spreadY = (random(-1, 1) + random(-1, 1)) * 0.035;
                entities.push(new Arrow(shotX, shotY, (aimX / shotLength + spreadX) * 1.6 * tileSize,
                    (aimY / shotLength * 1.6 - 0.15 + spreadY) * tileSize, this, false, false));
                this.attackDelay = 40;
                this.attackSwing = 10;
                this.previousAttackSwing = 10;
            } else if (!hasBow && seesPlayer && distance < 1.5 && this.attackDelay === 0) {
                this.meleeHit(targetMob, 2 + itemAttackDamage(this.heldItem), "mob");
                this.attackDelay = 20;
                this.attackSwing = 10;
                this.previousAttackSwing = 10;
            }
        } else {
            this.path.length = 0;
            this.idleTicks = (this.idleTicks || 0) - 1;
            if (this.idleTicks <= 0) {
                this.idleTicks = 40 + floor(random(60));
                this.idleDirection = random(3) < 1 ? 0 : random(1) < 0.5 ? -1 : 1;
            }
            var nextX = floor((this.x + this.w / 2) / tileSize) + this.idleDirection;
            var idleSurfaces = this.idleDirection ? mobPathSurfaces(this, nextX, feetY, 0.6) : [];
            if (idleSurfaces.length && mobPathTransitionClear(this,
                    {x: nextX - this.idleDirection, y: feetY}, nextX, idleSurfaces[0])) {
                if (idleSurfaces[0] < feetY - 0.6 && this.onGround) {
                    this.vy = -0.42 * tileSize;
                }
                this.facing = this.idleDirection;
                this.vx += this.idleDirection * (this.onGround ? 0.03 : 0.00595) * tileSize;
            }
        }
        if (wet) {
            this.vx += current.x;
            var lift = constrain((current.depth - 0.2) / 0.45, 0, 1) * 0.028 * tileSize;
            this.vy = max(this.vy + current.y - lift, -0.12 * tileSize);
            var waterDirection = chasing && abs(dx) > 0.62 * tileSize ? (dx < 0 ? -1 : 1) : this.idleDirection || 0;
            guideMobOutOfWater(this, current, waterDirection);
            if (!chasing && this.waterExitDirection) {
                this.idleDirection = this.waterExitDirection;
            }
        } else {
            this.waterExitDirection = 0;
            this.waterExitDelay = 0;
        }
        var oldX = this.x;
        var oldY = this.y;
        var wasGrounded = this.onGround;
        this.move(swimming ? 0 : 0.6 * tileSize);
        this.updateFall(oldY, wasGrounded, wet || entityOnLadder(this));
        var walkDistance = abs(this.x - oldX) / tileSize;
        if (chasing && !wet && this.onGround && this.path.length && abs(dx) > 0.8 * tileSize) {
            if (walkDistance < 0.003) {
                this.pathStuckTicks++;
                if (this.pathStuckTicks >= 6) {
                    this.pathDelay = 0;
                    this.pathStuckTicks = 0;
                }
            } else {
                this.pathStuckTicks = 0;
            }
        } else {
            this.pathStuckTicks = 0;
        }
        this.walkPhase += walkDistance * 160;
        this.walkAmount += (min(1, walkDistance * 7) - this.walkAmount) * 0.4;
        if (this.walkAmount < 0.005) {
            this.walkAmount = 0;
        }
        if (chasing && walkDistance < 0.005 && abs(dx) > 0.001 * tileSize) {
            this.facing = dx < 0 ? -1 : 1;
        }
        if (chasing && abs(dx) > 0.001 * tileSize) {
            this.facing = dx < 0 ? -1 : 1;
        }
        this.renderYaw += (this.facing * 69 - this.renderYaw) * 0.4;
        var looking = chasing;
        var headTarget = looking ? (dx < 0 ? -69 : 69) : this.renderYaw;
        headTarget = constrain(headTarget, this.renderYaw - 55, this.renderYaw + 55);
        var pitchTarget = looking ? constrain(atan2(dy, abs(dx) + tileSize), -45, 45) : 0;
        this.headYaw += (headTarget - this.headYaw) * 0.3;
        this.headPitch += (pitchTarget - this.headPitch) * 0.3;
        if (wet) {
            this.vx *= 0.8;
            this.vy = this.vy * 0.8 + 0.005 * tileSize;
        } else {
            this.vx *= this.onGround ? 0.546 : 0.91;
            this.vy = (this.vy + 0.08 * tileSize) * 0.98;
        }
    };

    var mobSpawnCap = 8;
    var updateMobSpawning = function() {
        if (!lighting.sky || lighting.dirty || lighting.pending || simulationTicks % 40 !== 0) {
            return;
        }
        var count = 0;
        for (var i = 0; i < entities.length; i++) {
            if ((entities[i].zombie || entities[i].skeleton || entities[i].creeper) && !entities[i].remove) {
                count++;
            }
        }
        if (count >= mobSpawnCap) {
            return;
        }
        for (var attempt = 0; attempt < 6; attempt++) {
            var side = random(1) < 0.5 ? -1 : 1;
            var x = floor((player.x + player.w / 2) / tileSize) + side * floor(random(24, 57));
            var y = floor((player.y + player.h) / tileSize) + floor(random(-12, 13));
            if (!inWorld(x, y) || !cellLoaded(x, y) || !mobNodeClear(x, y)) {
                continue;
            }
            var lightY = y - 1;
            if (isWater(blockAt(x, lightY)) || isWater(blockAt(x, y - 2))) {
                continue;
            }
            if (blockLightAt(x, lightY, false) > 0 || lightInColumn(lighting.sky, x, lightY) - worldClock.skyDarkness > 4) {
                continue;
            }
            var choice = random(1);
            var zombie = choice < 0.3 ? new Skeleton((x + 0.2) * tileSize, (y - 1.95) * tileSize) :
                choice < 0.6 ? new Creeper((x + 0.2) * tileSize, (y - 1.7) * tileSize) :
                    new Zombie((x + 0.2) * tileSize, (y - 1.95) * tileSize);
            var occupied = false;
            for (var entityIndex = 0; entityIndex < entities.length; entityIndex++) {
                var other = entities[entityIndex];
                if (!other.remove && (other.living || other === player) &&
                        overlaps(zombie.x, zombie.y, zombie.x + zombie.w, zombie.y + zombie.h,
                            {left: other.x, top: other.y, right: other.x + other.w, bottom: other.y + other.h})) {
                    occupied = true;
                    break;
                }
            }
            if (occupied) {
                continue;
            }
            entities.push(zombie);
            break;
        }
    };

    var updateMobCollisions = function() {
        var living = [];
        var pushes = [];
        for (var i = 0; i < entities.length; i++) {
            if (entities[i] !== player && entities[i].living && entities[i].health > 0 && !entities[i].remove) {
                living.push(entities[i]);
                pushes.push(0);
            }
        }
        for (var a = 0; a < living.length; a++) {
            var first = living[a];
            var crowd = 0;
            for (var b = 0; b < living.length; b++) {
                var second = living[b];
                if (a === b || first.y + first.h <= second.y || first.y >= second.y + second.h ||
                        first.x + first.w <= second.x || first.x >= second.x + second.w) {
                    continue;
                }
                crowd++;
                if (b > a) {
                    var overlap = min(first.x + first.w, second.x + second.w) - max(first.x, second.x);
                    var direction = first.x + first.w / 2 < second.x + second.w / 2 ? -1 : 1;
                    var push = direction * min(overlap * 0.035, 0.012 * tileSize);
                    pushes[a] += push;
                    pushes[b] -= push;
                }
            }
            if (crowd >= 24 && random(4) < 1) {
                first.damage(6, "suffocation");
            }
        }
        for (var index = 0; index < living.length; index++) {
            living[index].vx += constrain(pushes[index], -0.022 * tileSize, 0.022 * tileSize);
        }
    };

    var buildAnimalFaces = function(assets) {
        if (assets.status !== "building") {
            return;
        }
        for (var assetIndex = 0; assetIndex < 2 && assets.queue.length; assetIndex++) {
            var part = assets.queue.shift();
            var graphic = createGraphics(part[4] * 2, part[5] * 2, P2D);
            graphic.noSmooth();
            graphic.background(0, 0, 0, 0);
            graphic.noStroke();
            var hurtGraphic = createGraphics(part[4] * 2, part[5] * 2, P2D);
            hurtGraphic.noSmooth();
            hurtGraphic.background(0, 0, 0, 0);
            hurtGraphic.noStroke();
            for (var y = 0; y < part[5]; y++) {
                for (var x = 0; x < part[4]; x++) {
                    var pixel = texturePixel(assets.definitions[part[0]], part[2] + x, part[3] + y);
                    if (pixel && pixel[3] > 0) {
                        graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                        graphic.rect(x * 2, y * 2, 2, 2);
                        hurtGraphic.fill(pixel[0] * 0.5 + 127.5, pixel[1] * 0.5, pixel[2] * 0.5, pixel[3]);
                        hurtGraphic.rect(x * 2, y * 2, 2, 2);
                    }
                }
            }
            var faceImage = graphic.get();
            var hurtFaceImage = hurtGraphic.get();
            assets.hurtImages[part[0]][part[1]] = hurtFaceImage;
            assets.images[part[0]][part[1]] = faceImage;
            if (worldRenderer.surface && worldRenderer.gl && !worldRenderer.gl.isContextLost()) {
                worldRenderer.bindTexture(faceImage);
                worldRenderer.bindTexture(hurtFaceImage);
            }
            if (!assets.queue.length || assets.queue[0][0] !== part[0]) {
                assets.readyVariants[part[0]] = true;
            }
        }
        if (!assets.queue.length) {
            assets.status = "ready";
        }
    };
    var queueAnimalFaces = function(assets, variant, boxes) {
        assets.images[variant] = {};
        assets.hurtImages[variant] = {};
        for (var b = 0; b < boxes.length; b++) {
            var box = boxes[b];
            var name = box[0], u = box[1], v = box[2], w = box[3], h = box[4], d = box[5];
            assets.queue.push([variant, name + "Right", u, v + d, d, h],
                [variant, name + "Front", u + d, v + d, w, h],
                [variant, name + "Left", u + d + w, v + d, d, h],
                [variant, name + "Back", u + 2 * d + w, v + d, w, h],
                [variant, name + "Top", u + d, v, w, d],
                [variant, name + "Bottom", u + d + w, v, w, d]);
        }
        assets.totalFaces = assets.queue.length;
    };
    var creeperAssets = {status: "idle", definitions: null, queue: [], images: {}, hurtImages: {}, readyVariants: {}};
    var updateCreeperAssets = function() {
        if (creeperAssets.status === "idle" && textureDefinitions.creeper_skin) {
            creeperAssets.definitions = {creeper: textureDefinitions.creeper_skin};
            queueAnimalFaces(creeperAssets, "creeper", [
                ["head", 0, 0, 8, 8, 8], ["body", 16, 16, 8, 12, 4], ["leg", 0, 16, 4, 6, 4]
            ]);
            creeperAssets.status = "building";
        }
        buildAnimalFaces(creeperAssets);
    };
    var creeperFlashImages = {};
    var creeperFlashFaces = function(faces) {
        var names = Object.keys(faces);
        for (var i = 0; i < names.length; i++) {
            var name = names[i];
            if (!creeperFlashImages[name]) {
                var source = faces[name];
                var graphic = createGraphics(source.width, source.height, P2D);
                graphic.background(0, 0, 0, 0);
                graphic.image(source, 0, 0);
                var context = graphic.externals.context;
                context.globalCompositeOperation = "source-in";
                context.fillStyle = "rgba(255,255,255,0.65)";
                context.fillRect(0, 0, source.width, source.height);
                context.globalCompositeOperation = "source-over";
                creeperFlashImages[name] = graphic.get();
            }
        }
        return creeperFlashImages;
    };
    Creeper.prototype.render = function(x, y, renderHeight, alpha) {
        if (creeperAssets.status !== "ready" || !worldRenderer.actor) {
            return;
        }
        var yaw = this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var headYaw = this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        var phase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var amount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var body = playerAxes(yaw, 0, 0);
        var head = playerAxes(headYaw, -this.headPitch, 0);
        var stride = sin(phase) * amount * 30;
        var parts = [
            {base: "body", center: [0, -12, 0], axes: body, w: 8, h: 12, d: 4, zoom: 1, singleLayer: true},
            {base: "head", center: [0, -22, 0], axes: head, w: 8, h: 8, d: 8, zoom: 1, singleLayer: true}
        ];
        for (var side = -1; side <= 1; side += 2) {
            for (var depth = -1; depth <= 1; depth += 2) {
                var legAxes = playerAxes(yaw, side * depth * stride, 0);
                var pivot = playerPoint([0, -6, 0], body, side * 2, 0, depth * 3);
                parts.push({base: "leg", center: playerPoint(pivot, legAxes, 0, 3, 0), axes: legAxes,
                    w: 4, h: 6, d: 4, zoom: 1, singleLayer: true});
            }
        }
        parts.sort(function(first, second) {
            return first.center[2] - second.center[2];
        });
        var faces = simulationTicks < this.hurtFlashUntilTick ? creeperAssets.hurtImages.creeper : creeperAssets.images.creeper;
        if (this.fuseProgress > 0 && floor(this.fuseProgress / 5) % 2 === 0) {
            faces = creeperFlashFaces(creeperAssets.images.creeper);
        }
        var actorScale = worldRenderer.actor.unit;
        var swell = this.fuseProgress / 30;
        worldRenderer.actor.unit *= 1 + swell * swell * swell * swell * 0.2;
        for (var part = 0; part < parts.length; part++) {
            drawPlayerBox(parts[part], faces, false);
        }
        worldRenderer.actor.unit = actorScale;
    };
    var cowAssets = {status: "idle", retryAt: 0, definitions: null, queue: [], images: {}, hurtImages: {}, readyVariants: {}};
    var prepareCowAssetQueue = function() {
        var variants = ["temperate", "warm", "cold"];
        for (var i = 0; i < variants.length; i++) {
            var variant = variants[i];
            var boxes = [
                ["head", 0, 0, 8, 8, 6],
                ["snout", variant === "cold" ? 9 : 1, 33, 6, 3, 1],
                ["body", 18, 4, 12, 18, 10],
                ["udder", 52, 0, 4, 6, 1],
                ["leg", 0, 16, 4, 12, 4]
            ];
            if (variant === "temperate") {
                boxes.push(["horn", 22, 0, 1, 3, 1]);
            } else if (variant === "warm") {
                boxes.push(["horn", 27, 0, 4, 2, 2]);
                boxes.push(["hornTip", 39, 0, 2, 2, 2]);
            } else {
                boxes.push(["horn", 0, 32, 2, 6, 2]);
                boxes.push(["coat", 20, 32, 12, 18, 10]);
            }
            queueAnimalFaces(cowAssets, variant, boxes);
        }
    };
    var updateCowAssets = function() {
        if ((cowAssets.status === "idle" || cowAssets.status === "error") && millis() >= cowAssets.retryAt && hasBankLoader()) {
            cowAssets.status = "loading";
            loadBankScript(cowBankUrl, function(incoming) {
                if (!incoming || !incoming.temperate || !incoming.warm || !incoming.cold) {
                    cowAssets.status = "error";
                    cowAssets.retryAt = millis() + 5000;
                    return;
                }
                cowAssets.definitions = incoming;
                textureDefinitions.beef = incoming.beef;
                textureDefinitions.cooked_beef = incoming.cooked_beef;
                requestTexture("beef");
                requestTexture("cooked_beef");
                prepareCowAssetQueue();
                cowAssets.status = "building";
            }, function() {
                cowAssets.status = "error";
                cowAssets.retryAt = millis() + 5000;
            });
        }
        buildAnimalFaces(cowAssets);
    };
    var pigAssets = {status: "idle", retryAt: 0, definitions: null, queue: [], images: {}, hurtImages: {}, readyVariants: {}};
    var preparePigAssetQueue = function() {
        var variants = ["temperate", "warm", "cold"];
        for (var i = 0; i < variants.length; i++) {
            var variant = variants[i];
            var boxes = [
                ["head", 0, 0, 8, 8, 8],
                ["snout", 16, 16, 4, 3, 1],
                ["body", 28, 8, 10, 16, 8],
                ["coat", 28, 32, 10, 16, 8],
                ["leg", 0, 16, 4, 6, 4]
            ];
            queueAnimalFaces(pigAssets, variant, boxes);
        }
    };
    var updatePigAssets = function() {
        if ((pigAssets.status === "idle" || pigAssets.status === "error") && millis() >= pigAssets.retryAt && hasBankLoader()) {
            pigAssets.status = "loading";
            loadBankScript(pigBankUrl, function(incoming) {
                if (!incoming || !incoming.temperate || !incoming.warm || !incoming.cold) {
                    pigAssets.status = "error";
                    pigAssets.retryAt = millis() + 5000;
                    return;
                }
                pigAssets.definitions = incoming;
                textureDefinitions.porkchop = incoming.porkchop;
                textureDefinitions.cooked_porkchop = incoming.cooked_porkchop;
                requestTexture("porkchop");
                requestTexture("cooked_porkchop");
                preparePigAssetQueue();
                pigAssets.status = "building";
            }, function() {
                pigAssets.status = "error";
                pigAssets.retryAt = millis() + 5000;
            });
        }
        buildAnimalFaces(pigAssets);
    };
    var sheepAssets = {status: "idle", retryAt: 0, definitions: null, queue: [], images: {}, hurtImages: {}, readyVariants: {}};
    var prepareSheepAssetQueue = function() {
        var variants = ["sheep_skin"];
        for (var colorIndex = 0; colorIndex < woolColors.length; colorIndex++) {
            variants.push("sheep_fur_" + woolColors[colorIndex]);
        }
        for (var i = 0; i < variants.length; i++) {
            var variant = variants[i];
            var boxes = [
                ["head", 0, 0, 6, 6, variant === "sheep_skin" ? 8 : 6],
                ["body", 28, 8, 8, 16, 6],
                ["leg", 0, 16, 4, variant === "sheep_skin" ? 12 : 6, 4]
            ];
            queueAnimalFaces(sheepAssets, variant, boxes);
        }
    };
    var updateSheepAssets = function() {
        if ((sheepAssets.status === "idle" || sheepAssets.status === "error") && millis() >= sheepAssets.retryAt && hasBankLoader()) {
            sheepAssets.status = "loading";
            loadBankScript(sheepBankUrl, function(incoming) {
                if (!incoming || !incoming.sheep_skin || !incoming.sheep_fur_white) {
                    sheepAssets.status = "error";
                    sheepAssets.retryAt = millis() + 5000;
                    return;
                }
                sheepAssets.definitions = incoming;
                var names = Object.keys(incoming);
                for (var textureIndex = 0; textureIndex < names.length; textureIndex++) {
                    var textureName = names[textureIndex];
                    if (textureName !== "sheep_skin" && textureName.indexOf("sheep_fur_") !== 0) {
                        textureDefinitions[textureName] = incoming[textureName];
                        requestTexture(textureName);
                    }
                }
                prepareSheepAssetQueue();
                sheepAssets.status = "building";
            }, function() {
                sheepAssets.status = "error";
                sheepAssets.retryAt = millis() + 5000;
            });
        }
        buildAnimalFaces(sheepAssets);
    };
    Cow.prototype.render = function(x, y, renderHeight, alpha) {
        if (!cowAssets.readyVariants[this.variant] || !worldRenderer.actor) {
            return;
        }
        var yaw = this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var headYaw = this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        var pitch = this.previousHeadPitch + (this.headPitch - this.previousHeadPitch) * alpha;
        var phase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var amount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var stride = sin(phase) * amount * 40;
        var body = playerAxes(yaw, 0, 0);
        var head = playerAxes(headYaw, -pitch, 0);
        var sideBody = playerAxes(yaw, 90, 0);
        var hip = [0, -12, 0];
        var parts = [];
        var addBox = function(name, center, axes, w, h, d) {
            var box = {base: name, center: center, axes: axes, w: w, h: h, d: d,
                shell: 0, zoom: 1, singleLayer: true};
            parts.push(box);
        };
        addBox("body", playerPoint(hip, body, 0, -5, -1), sideBody, 12, 18, 10);
        if (this.variant === "cold") {
            addBox("coat", playerPoint(hip, body, 0, -5, -1), sideBody, 13, 19, 11);
        }
        addBox("udder", playerPoint(hip, body, 0, 0, -3), sideBody, 4, 6, 1);
        var neck = playerPoint(hip, body, 0, -8, 9);
        addBox("head", playerPoint(neck, head, 0, 0, 3), head, 8, 8, 6);
        addBox("snout", playerPoint(neck, head, 0, 2.5, 6.5), head, 6, 3, 1);
        for (var side = -1; side <= 1; side += 2) {
            if (this.variant === "warm") {
                addBox("horn", playerPoint(neck, head, side * 6, -2, 3), head, 4, 2, 2);
                addBox("hornTip", playerPoint(neck, head, side * 7, -4, 3), head, 2, 2, 2);
            } else if (this.variant === "cold") {
                addBox("horn", playerPoint(neck, head, side * 5, -3, 3), playerAxes(headYaw, 90 - pitch, 0), 2, 6, 2);
            } else {
                addBox("horn", playerPoint(neck, head, side * 4.5, -3.5, 3), head, 1, 3, 1);
            }
            for (var front = -1; front <= 1; front += 2) {
                var legPivot = playerPoint(hip, body, side * 4, 0, front * 6.5);
                var leg = playerAxes(yaw, stride * side * front, 0);
                addBox("leg", playerPoint(legPivot, leg, 0, 6, 0), leg, 4, 12, 4);
            }
        }
        if (this.baby) {
            for (var babyPartIndex = 0; babyPartIndex < parts.length; babyPartIndex++) {
                var babyPart = parts[babyPartIndex];
                if (babyPart.base === "head") {
                    babyPart.w *= 1.3;
                    babyPart.h *= 1.3;
                    babyPart.d *= 1.3;
                }
            }
        }
        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        var hurt = typeof this.hurtFlashUntilTick === "number" && simulationTicks < this.hurtFlashUntilTick;
        var faces = hurt ? cowAssets.hurtImages[this.variant] : cowAssets.images[this.variant];
        for (var i = 0; i < parts.length; i++) {
            drawPlayerBox(parts[i], faces, false);
        }
    };

    Pig.prototype.render = function(x, y, renderHeight, alpha) {
        if (!pigAssets.readyVariants[this.variant] || !worldRenderer.actor) {
            return;
        }
        var yaw = this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var headYaw = this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        var pitch = this.previousHeadPitch + (this.headPitch - this.previousHeadPitch) * alpha;
        var phase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var amount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var stride = sin(phase) * amount * 40;
        var body = playerAxes(yaw, 0, 0);
        var head = playerAxes(headYaw, -pitch, 0);
        var sideBody = playerAxes(yaw, 90, 0);
        var hip = [0, -6, 0];
        var parts = [];
        var addBox = function(name, center, axes, w, h, d) {
            parts.push({base: name, center: center, axes: axes, w: w, h: h, d: d,
                shell: 0, zoom: 1, singleLayer: true});
        };
        addBox("body", playerPoint(hip, body, 0, -4, 0), sideBody, 10, 16, 8);
        if (this.variant === "cold") {
            addBox("coat", playerPoint(hip, body, 0, -4, 0), sideBody, 11, 17, 9);
        }
        var neck = playerPoint(hip, body, 0, -6, 7);
        addBox("head", playerPoint(neck, head, 0, 0, 4), head, 8, 8, 8);
        addBox("snout", playerPoint(neck, head, 0, 1.5, 8.5), head, 4, 3, 1);
        for (var side = -1; side <= 1; side += 2) {
            for (var front = -1; front <= 1; front += 2) {
                var legPivot = playerPoint(hip, body, side * 3, 0, front * 6);
                var leg = playerAxes(yaw, stride * side * front, 0);
                addBox("leg", playerPoint(legPivot, leg, 0, 3, 0), leg, 4, 6, 4);
            }
        }
        if (this.baby) {
            for (var babyPartIndex = 0; babyPartIndex < parts.length; babyPartIndex++) {
                var babyPart = parts[babyPartIndex];
                if (babyPart.base === "head") {
                    babyPart.w *= 1.3;
                    babyPart.h *= 1.3;
                    babyPart.d *= 1.3;
                }
            }
        }
        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        var hurt = typeof this.hurtFlashUntilTick === "number" && simulationTicks < this.hurtFlashUntilTick;
        var faces = hurt ? pigAssets.hurtImages[this.variant] : pigAssets.images[this.variant];
        for (var i = 0; i < parts.length; i++) {
            drawPlayerBox(parts[i], faces, false);
        }
    };

    Sheep.prototype.render = function(x, y, renderHeight, alpha) {
        var furName = "sheep_fur_" + this.woolColor;
        if (!sheepAssets.readyVariants.sheep_skin || !worldRenderer.actor ||
                !this.sheared && !sheepAssets.readyVariants[furName]) {
            return;
        }
        var yaw = this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var headYaw = this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        var pitch = this.previousHeadPitch + (this.headPitch - this.previousHeadPitch) * alpha;
        var phase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var amount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var stride = sin(phase) * amount * 40;
        var body = playerAxes(yaw, 0, 0);
        var head = playerAxes(headYaw, -pitch, 0);
        var sideBody = playerAxes(yaw, 90, 0);
        var hip = [0, -12, 0];
        var parts = [];
        var addBox = function(name, center, axes, w, h, d) {
            parts.push({base: name, center: center, axes: axes, w: w, h: h, d: d,
                shell: 0, zoom: 1, singleLayer: true});
        };
        addBox("body", playerPoint(hip, body, 0, -3, -1), sideBody, 8, 16, 6);
        var neck = playerPoint(hip, body, 0, -7, 7);
        addBox("head", playerPoint(neck, head, 0, 0, 4), head, 6, 6, 8);
        for (var side = -1; side <= 1; side += 2) {
            for (var front = -1; front <= 1; front += 2) {
                var pivot = playerPoint(hip, body, side * 3, 0, front * 6);
                var leg = playerAxes(yaw, stride * side * front, 0);
                addBox("leg", playerPoint(pivot, leg, 0, 6, 0), leg, 4, 12, 4);
            }
        }
        if (this.baby) {
            for (var babyPartIndex = 0; babyPartIndex < parts.length; babyPartIndex++) {
                var babyPart = parts[babyPartIndex];
                if (babyPart.base === "head") {
                    babyPart.w *= 1.3;
                    babyPart.h *= 1.3;
                    babyPart.d *= 1.3;
                }
            }
        }
        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        var hurt = typeof this.hurtFlashUntilTick === "number" && simulationTicks < this.hurtFlashUntilTick;
        var images = hurt ? sheepAssets.hurtImages : sheepAssets.images;
        for (var i = 0; i < parts.length; i++) {
            drawPlayerBox(parts[i], images.sheep_skin, false);
            if (!this.sheared) {
                var part = parts[i];
                var extra = part.base === "body" ? 3.5 : part.base === "head" ? 1.2 : 1;
                var furCenter = part.center;
                var furHeight = part.h;
                var furDepth = part.d;
                if (part.base === "head") {
                    furCenter = playerPoint(part.center, part.axes, 0, 0, -1);
                    furDepth = part.d * 0.75;
                } else if (part.base === "leg") {
                    furCenter = playerPoint(part.center, part.axes, 0, -3, 0);
                    furHeight = 6;
                }
                drawPlayerBox({base: part.base, center: furCenter, axes: part.axes, w: part.w + extra,
                    h: furHeight + extra, d: furDepth + extra, shell: 0, zoom: 1, singleLayer: true}, images[furName], false);
            }
        }
    };

    var zombieFaces = {images: {}, hurtImages: {}, parts: null, index: 0, ready: false};
    var updateZombieFaces = function() {
        if (zombieFaces.ready || !textureDefinitions.zombie_skin) {
            return;
        }
        if (!zombieFaces.parts) {
            var boxes = [
                ["head", 0, 0, 8, 8, 8], ["hat", 32, 0, 8, 8, 8],
                ["body", 16, 16, 8, 4, 12], ["jacket", 16, 32, 8, 4, 12],
                ["rightArm", 40, 16, 4, 4, 12], ["rightSleeve", 40, 32, 4, 4, 12],
                ["leftArm", 40, 16, 4, 4, 12], ["leftSleeve", 48, 48, 4, 4, 12],
                ["rightLeg", 0, 16, 4, 4, 12], ["rightPants", 0, 32, 4, 4, 12],
                ["leftLeg", 0, 16, 4, 4, 12], ["leftPants", 0, 48, 4, 4, 12]
            ];
            zombieFaces.parts = [];
            for (var b = 0; b < boxes.length; b++) {
                var box = boxes[b];
                var name = box[0], u = box[1], v = box[2], w = box[3], d = box[4], h = box[5];
                zombieFaces.parts.push([name + "Right", u, v + d, d, h],
                    [name + "Front", u + d, v + d, w, h],
                    [name + "Left", u + d + w, v + d, d, h],
                    [name + "Back", u + 2 * d + w, v + d, w, h],
                    [name + "Top", u + d, v, w, d],
                    [name + "Bottom", u + d + w, v, w, d]);
            }
        }
        var part = zombieFaces.parts[zombieFaces.index];
        var graphic = createGraphics(part[3] * playerFaceResolution, part[4] * playerFaceResolution, P2D);
        var hurtGraphic = createGraphics(part[3] * playerFaceResolution, part[4] * playerFaceResolution, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        hurtGraphic.noSmooth();
        hurtGraphic.background(0, 0, 0, 0);
        hurtGraphic.noStroke();
        var shaded = /(?:Right|Left|Back|Bottom)$/.test(part[0]);
        var shade = shaded ? 0.8 : 1;
        for (var y = 0; y < part[4]; y++) {
            for (var x = 0; x < part[3]; x++) {
                var pixel = texturePixel(textureDefinitions.zombie_skin, part[1] + x, part[2] + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0] * shade, pixel[1] * shade, pixel[2] * shade, pixel[3]);
                    graphic.rect(x * playerFaceResolution, y * playerFaceResolution, playerFaceResolution, playerFaceResolution);
                    hurtGraphic.fill((pixel[0] * 0.5 + 127.5) * shade, pixel[1] * 0.5 * shade,
                        pixel[2] * 0.5 * shade, pixel[3]);
                    hurtGraphic.rect(x * playerFaceResolution, y * playerFaceResolution, playerFaceResolution, playerFaceResolution);
                }
            }
        }
        zombieFaces.images[part[0]] = graphic.get();
        zombieFaces.hurtImages[part[0]] = hurtGraphic.get();
        zombieFaces.index++;
        if (zombieFaces.index >= zombieFaces.parts.length) {
            zombieFaces.ready = true;
        }
    };
    Zombie.prototype.render = function(x, y, renderHeight, alpha) {
        if (!zombieFaces.ready) {
            return;
        }
        alpha = alpha === undefined ? 1 : alpha;
        var yaw = this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var body = playerAxes(yaw, 0, 0);
        var headYaw = this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        var headPitch = this.previousHeadPitch + (this.headPitch - this.previousHeadPitch) * alpha;
        var headAxes = playerAxes(headYaw, -headPitch, 0);
        var hip = [0, -12, 0];
        var neck = playerPoint(hip, body, 0, -12, 0);
        var walkPhase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var walkAmount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var step = sin(walkPhase) * walkAmount * 38;
        var swing = this.previousAttackSwing + (this.attackSwing - this.previousAttackSwing) * alpha;
        var attackLift = swing > 0 ? sin((1 - swing / 10) * 180) * 35 : 0;
        var armPitch = 90 + attackLift + sin(walkPhase) * walkAmount * 3;
        var parts = [playerBox("body", "jacket", hip, body, 8, 12, 4, 0.22, -6, 1),
            playerBox("head", "hat", neck, headAxes, 8, 8, 8, 0.42, -4, 1)];
        for (var side = -1; side <= 1; side += 2) {
            var name = side < 0 ? "right" : "left";
            var legPivot = playerPoint(hip, body, side * 2, 0, 0);
            parts.push(playerBox(name + "Leg", name + "Pants", legPivot,
                playerAxes(yaw, side * step, 0), 4, 12, 4, 0.2, 6, 1));
            var shoulder = playerPoint(neck, body, side * 6, 0, 0);
            var arm = playerAxes(yaw, armPitch, 0);
            var armBox = playerBox(name + "Arm", name + "Sleeve", shoulder, arm, 4, 12, 4, 0.22, 6, 1);
            if (side < 0 && this.heldItem) {
                armBox.stack = this.heldItem;
                armBox.grip = playerPoint(armBox.center, arm, 0, 4.35, 1.1);
            }
            parts.push(armBox);
        }
        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        if (!worldRenderer.actor) {
            pushMatrix();
            noSmooth();
            translate(x + this.w / 2, y + renderHeight);
            if (this.deathTicks) {
                rotate(min(90, (this.deathTicks + alpha) * 6) * this.facing);
            }
            scale(tileSize * 1.8 / 32);
        }
        var hurt = typeof this.hurtFlashUntilTick === "number" && simulationTicks < this.hurtFlashUntilTick;
        var faces = hurt ? zombieFaces.hurtImages : zombieFaces.images;
        for (var p = 0; p < parts.length; p++) {
            if (parts[p].stack) {
                drawHeldItem(parts[p]);
            }
            drawPlayerBox(parts[p], faces, false, this.armorEquipment);
        }
        if (!worldRenderer.actor) {
            popMatrix();
        }
    };
    var skeletonFaces = {images: {}, hurtImages: {}, parts: null, index: 0, ready: false};
    var updateSkeletonFaces = function() {
        if (skeletonFaces.ready || !textureDefinitions.skeleton_skin) {
            return;
        }
        if (!skeletonFaces.parts) {
            var boxes = [
                ["head", 0, 0, 8, 8, 8], ["body", 16, 16, 8, 4, 12],
                ["rightArm", 40, 16, 2, 2, 12], ["leftArm", 40, 16, 2, 2, 12],
                ["rightLeg", 0, 16, 2, 2, 12], ["leftLeg", 0, 16, 2, 2, 12]
            ];
            skeletonFaces.parts = [];
            for (var b = 0; b < boxes.length; b++) {
                var box = boxes[b];
                var name = box[0], u = box[1], v = box[2], w = box[3], d = box[4], h = box[5];
                skeletonFaces.parts.push([name + "Right", u, v + d, d, h],
                    [name + "Front", u + d, v + d, w, h],
                    [name + "Left", u + d + w, v + d, d, h],
                    [name + "Back", u + 2 * d + w, v + d, w, h],
                    [name + "Top", u + d, v, w, d],
                    [name + "Bottom", u + d + w, v, w, d]);
            }
        }
        var part = skeletonFaces.parts[skeletonFaces.index];
        var graphic = createGraphics(part[3] * playerFaceResolution, part[4] * playerFaceResolution, P2D);
        var hurtGraphic = createGraphics(part[3] * playerFaceResolution, part[4] * playerFaceResolution, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        hurtGraphic.noSmooth();
        hurtGraphic.background(0, 0, 0, 0);
        hurtGraphic.noStroke();
        var shaded = /(?:Right|Left|Back|Bottom)$/.test(part[0]);
        var shade = shaded ? 0.8 : 1;
        for (var y = 0; y < part[4]; y++) {
            for (var x = 0; x < part[3]; x++) {
                var pixel = texturePixel(textureDefinitions.skeleton_skin, part[1] + x, part[2] + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0] * shade, pixel[1] * shade, pixel[2] * shade, pixel[3]);
                    graphic.rect(x * playerFaceResolution, y * playerFaceResolution, playerFaceResolution, playerFaceResolution);
                    hurtGraphic.fill((pixel[0] * 0.5 + 127.5) * shade, pixel[1] * 0.5 * shade,
                        pixel[2] * 0.5 * shade, pixel[3]);
                    hurtGraphic.rect(x * playerFaceResolution, y * playerFaceResolution, playerFaceResolution, playerFaceResolution);
                }
            }
        }
        skeletonFaces.images[part[0]] = graphic.get();
        skeletonFaces.hurtImages[part[0]] = hurtGraphic.get();
        skeletonFaces.index++;
        if (skeletonFaces.index >= skeletonFaces.parts.length) {
            skeletonFaces.ready = true;
        }
    };
    Skeleton.prototype.render = function(x, y, renderHeight, alpha) {
        if (!skeletonFaces.ready) {
            return;
        }
        alpha = alpha === undefined ? 1 : alpha;
        var yaw = this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var body = playerAxes(yaw, 0, 0);
        var headYaw = this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        var headPitch = this.previousHeadPitch + (this.headPitch - this.previousHeadPitch) * alpha;
        var headAxes = playerAxes(headYaw, -headPitch, 0);
        var hip = [0, -12, 0];
        var neck = playerPoint(hip, body, 0, -12, 0);
        var walkPhase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var walkAmount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var step = sin(walkPhase) * walkAmount * 38;
        var swing = this.previousAttackSwing + (this.attackSwing - this.previousAttackSwing) * alpha;
        var attackLift = swing > 0 ? sin((1 - swing / 10) * 180) * 35 : 0;
        var armPitch = this.targetTicks > 0 ? 75 + this.headPitch : sin(walkPhase) * walkAmount * 35;
        var parts = [playerBox("body", "jacket", hip, body, 8, 12, 4, 0.22, -6, 1),
            playerBox("head", "hat", neck, headAxes, 8, 8, 8, 0.42, -4, 1)];
        for (var side = -1; side <= 1; side += 2) {
            var name = side < 0 ? "right" : "left";
            var legPivot = playerPoint(hip, body, side * 2, 0, 0);
            parts.push(playerBox(name + "Leg", name + "Pants", legPivot,
                playerAxes(yaw, side * step, 0), 2, 12, 2, 0, 6, 1));
            var shoulder = playerPoint(neck, body, side * 6, 0, 0);
            var arm = playerAxes(yaw, armPitch, 0);
            var armBox = playerBox(name + "Arm", name + "Sleeve", shoulder, arm, 2, 12, 2, 0, 6, 1);
            if (side < 0 && this.heldItem) {
                armBox.stack = this.heldItem;
                armBox.bowDraw = this.targetTicks > 0 ? constrain((20 - this.attackDelay) / 20, 0, 1) : 0;
                armBox.grip = playerPoint(armBox.center, arm, 0, 4.35, 1.1);
            }
            parts.push(armBox);
        }
        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        if (!worldRenderer.actor) {
            pushMatrix();
            noSmooth();
            translate(x + this.w / 2, y + renderHeight);
            if (this.deathTicks) {
                rotate(min(90, (this.deathTicks + alpha) * 6) * this.facing);
            }
            scale(tileSize * 1.8 / 32);
        }
        var hurt = typeof this.hurtFlashUntilTick === "number" && simulationTicks < this.hurtFlashUntilTick;
        var faces = hurt ? skeletonFaces.hurtImages : skeletonFaces.images;
        for (var p = 0; p < parts.length; p++) {
            if (parts[p].stack) {
                drawHeldItem(parts[p]);
            }
            drawPlayerBox(parts[p], faces, false, this.armorEquipment);
        }
        if (!worldRenderer.actor) {
            popMatrix();
        }
    };
    var entityFireFrames = {};
    var entityFireFrame = function(name, tick) {
        var definition = textureDefinitions[name];
        if (!definition || !definition.mcmeta || !definition.mcmeta.animation) {
            return null;
        }
        var metadata = definition.mcmeta.animation;
        var count = floor(definition.height / definition.width);
        var frames = metadata.frames;
        var frameTime = max(1, metadata.frametime || 1);
        var frameNumber = floor(tick / frameTime) % (frames ? frames.length : count);
        var frame = frames ? frames[frameNumber] : frameNumber;
        if (typeof frame !== "number") {
            frame = frame.index;
        }
        var key = name + ":" + frame;
        if (entityFireFrames[key]) {
            return entityFireFrames[key];
        }
        var size = definition.width;
        var graphic = createGraphics(size * 2, size * 2, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < size; y++) {
            for (var x = 0; x < size; x++) {
                var pixel = texturePixel(definition, x, frame * size + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x * 2, y * 2, 2, 2);
                }
            }
        }
        entityFireFrames[key] = graphic.get();
        return entityFireFrames[key];
    };

    var spawnMobPoof = function(mob) {
        for (var i = 0; i < 20; i++) {
            addParticle(new EffectParticle("poof", mob.x + random(mob.w), mob.y + random(mob.h),
                random(-0.04, 0.04) * tileSize, random(-0.07, 0.01) * tileSize,
                random(0.18, 0.32) * tileSize, floor(random(12, 20))));
        }
    };
    var spawnCritParticles = function(mob) {
        for (var i = 0; i < 10; i++) {
            addParticle(new EffectParticle("crit", mob.x + random(mob.w), mob.y + random(mob.h),
                random(-0.08, 0.08) * tileSize, random(-0.09, 0.02) * tileSize,
                random(0.12, 0.24) * tileSize, floor(random(10, 18))));
        }
    };

    var spawnMaceSmashParticles = function(target) {
        var centerX = target.x + target.w / 2;
        var centerY = target.y + target.h / 2;
        for (var i = 0; i < 10; i++) {
            var angle = i * 36 + random(-12, 12);
            var speed = random(0.035, 0.1) * tileSize;
            addParticle(new EffectParticle("poof", centerX + cos(angle) * tileSize * 0.2,
                centerY + sin(angle) * tileSize * 0.2, cos(angle) * speed, sin(angle) * speed,
                random(0.35, 0.6) * tileSize, floor(random(9, 15))));
        }
        if (!target.onGround) {
            return;
        }
        var blockX = floor(centerX / tileSize);
        var blockY = floor((target.y + target.h + 0.05 * tileSize) / tileSize);
        var id = blockAt(blockX, blockY);
        if (!id || !blockTypes[id] || !blockTypes[id].solid) {
            return;
        }
        for (var j = 0; j < 16; j++) {
            var direction = random(-1, 1);
            var debris = new Particle(centerX + random(-0.3, 0.3) * tileSize,
                (blockY - 0.02) * tileSize, random(0.15, 0.85) * tileSize,
                direction * random(0.04, 0.16) * tileSize, -random(0.08, 0.22) * tileSize,
                random(-0.08, 0.08) * tileSize, id, blockX, blockY);
            debris.lifetime = floor(random(12, 22));
            addParticle(debris);
        }
    };

