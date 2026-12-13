    var ItemEntity = function(x, y, id, count, vx, vy, damage, enchantments, repairCost, customName) {
        Entity.call(this, x, y, tileSize * 0.25, tileSize * 0.25);
        this.id = id;
        this.count = count;
        this.damage = damage || 0;
        this.enchantments = copyEnchantments(enchantments);
        this.repairCost = repairCost || 0;
        this.customName = customName || null;
        this.vx = vx || 0;
        this.vy = vy || 0;
        this.age = 0;
        this.pickupDelay = 10;
        this.collecting = false;
        this.collectTicks = 0;
        this.collectStartX = x;
        this.collectStartY = y;
        this.spinOffset = random(360);
        this.blocksPlacement = false;
    };
    ItemEntity.prototype = Object.create(Entity.prototype);
    ItemEntity.prototype.constructor = ItemEntity;

    ItemEntity.prototype.escapeBlocks = function() {
        var boxes = getCollisionBoxes(this.x, this.y, this.x + this.w, this.y + this.h, !this.collidesWithNaturalTrees);
        var candidates = [];
        var epsilon = 0.01;
        for (var i = 0; i < boxes.length; i++) {
            var box = boxes[i];
            if (!overlaps(this.x, this.y, this.x + this.w, this.y + this.h, box)) {
                continue;
            }
            candidates.push({
                x: box.left - this.w - epsilon,
                y: this.y
            });
            candidates.push({
                x: box.right + epsilon,
                y: this.y
            });
            candidates.push({
                x: this.x,
                y: box.top - this.h - epsilon
            });
            candidates.push({
                x: this.x,
                y: box.bottom + epsilon
            });
        }
        var best = null;
        var bestDistance = Infinity;
        for (var j = 0; j < candidates.length; j++) {
            var candidate = candidates[j];
            var nearby = getCollisionBoxes(candidate.x, candidate.y, candidate.x + this.w, candidate.y + this.h, !this.collidesWithNaturalTrees);
            var clear = true;
            for (var k = 0; k < nearby.length; k++) {
                if (overlaps(candidate.x, candidate.y, candidate.x + this.w, candidate.y + this.h, nearby[k])) {
                    clear = false;
                    break;
                }
            }
            var distance = abs(candidate.x - this.x) + abs(candidate.y - this.y);
            if (clear && distance < bestDistance) {
                best = candidate;
                bestDistance = distance;
            }
        }
        if (best) {
            var dx = best.x - this.x;
            var dy = best.y - this.y;
            this.x = best.x;
            this.y = best.y;
            this.previousX = this.x;
            this.previousY = this.y;
            if (dx !== 0) {
                this.vx = dx < 0 ? -tileSize * 0.05 : tileSize * 0.05;
            }
            if (dy !== 0) {
                this.vy = dy < 0 ? -tileSize * 0.05 : tileSize * 0.05;
            }
        }
    };

    ItemEntity.prototype.update = function() {
        if (this.collecting) {
            this.collectTicks++;
            var progress = min(1, this.collectTicks / 3);
            progress = 1 - (1 - progress) * (1 - progress);
            var targetX = player.x + player.w / 2 - this.w / 2;
            var targetY = player.y + player.h * 0.45 - this.h / 2;
            this.x = this.collectStartX + (targetX - this.collectStartX) * progress;
            this.y = this.collectStartY + (targetY - this.collectStartY) * progress;
            if (this.collectTicks > 3) {
                this.remove = true;
            }
            return;
        }
        this.escapeBlocks();
        this.age++;
        if (this.pickupDelay > 0) {
            this.pickupDelay--;
        }
        var oldBlockX = floor((this.x + this.w / 2) / tileSize);
        var oldBlockY = floor((this.y + this.h / 2) / tileSize);
        this.move();
        var movedBlock = oldBlockX !== floor((this.x + this.w / 2) / tileSize) || oldBlockY !== floor((this.y + this.h / 2) / tileSize);
        if (this.age % (movedBlock ? 2 : 40) === 0) {
            this.mergeNearby();
        }
        var current = waterMotionAt(this.x + this.w / 2, this.y + this.h * 0.8);
        if (current) {
            this.vx = this.vx * 0.99 + current.x * 0.014 * tileSize;
            this.vy = max(-tileSize * 0.06, this.vy * 0.8 - tileSize * (current.y ? 0.002 : 0.01));
        } else {
            this.vx *= this.onGround ? 0.588 : 0.98;
            this.vy = (this.vy + 0.04 * tileSize) * 0.98;
        }
        if (this.pickupDelay === 0 && touchingPickupArea(this)) {
            var previousCount = this.count;
            var remaining = addItem(this.id, previousCount, this.damage, true, this.enchantments, this.repairCost, this.customName);
            var collected = previousCount - remaining;
            if (collected > 0) {
                if (remaining === 0) {
                    this.collecting = true;
                    this.collectTicks = 0;
                    this.collectStartX = this.x;
                    this.collectStartY = this.y;
                } else {
                    this.count = remaining;
                    var collectedItem = new ItemEntity(this.x, this.y, this.id, collected, 0, 0, this.damage, this.enchantments, this.repairCost, this.customName);
                    collectedItem.collecting = true;
                    entities.push(collectedItem);
                }
            }
        }
        if (this.age >= 6000) {
            this.remove = true;
        }
    };

    ItemEntity.prototype.mergeNearby = function() {
        var maxStack = itemTypes[this.id].maxStack;
        for (var i = 0; i < entities.length; i++) {
            var other = entities[i];
            if (other === this || other.remove || other.collecting || !(other instanceof ItemEntity) || !stacksCompatible(other, this)) {
                continue;
            }
            if (this.count + other.count > maxStack) {
                continue;
            }
            if (this.x < other.x + other.w + tileSize * 0.5 &&
                this.x + this.w > other.x - tileSize * 0.5 &&
                this.y < other.y + other.h && this.y + this.h > other.y) {
                this.count += other.count;
                this.pickupDelay = max(this.pickupDelay, other.pickupDelay);
                this.age = min(this.age, other.age);
                other.remove = true;
            }
        }
    };

    var dropItem = function(id, count, x, y, vx, vy, pickupDelay, damage, enchantments, repairCost, customName) {
        if (!itemTypes[id] || count <= 0) {
            return false;
        }
        var item = new ItemEntity(x, y, id, count, vx, vy, damage, enchantments, repairCost, customName);
        if (pickupDelay !== undefined) {
            item.pickupDelay = pickupDelay;
        }
        entities.push(item);
        return true;
    };

    var touchingPickupArea = function(entity) {
        return player && player.health > 0 &&
            entity.x < player.x + player.w + tileSize &&
            entity.x + entity.w > player.x - tileSize &&
            entity.y < player.y + player.h + tileSize * 0.5 &&
            entity.y + entity.h > player.y - tileSize * 0.5;
    };

    var experienceValues = [1, 3, 7, 17, 37, 73, 149, 307, 617, 1237, 2477];
    var experienceFrameCount = 4;
    var nextExperienceGroup = 0;

    var ExperienceOrb = function(x, y, size) {
        var hitbox = tileSize * 0.5;
        Entity.call(this, x - hitbox / 2, y - hitbox / 2, hitbox, hitbox);
        this.blocksPlacement = false;
        this.size = size;
        this.count = 1;
        this.age = 0;
        this.ticks = 0;
        this.group = nextExperienceGroup;
        nextExperienceGroup = (nextExperienceGroup + 1) % 40;
        this.vx = random(-0.2, 0.2) * tileSize;
        this.vy = -random(0.4) * tileSize;
    };
    ExperienceOrb.prototype = Object.create(Entity.prototype);
    ExperienceOrb.prototype.constructor = ExperienceOrb;

    var canMergeExperience = function(orb, size, group) {
        return orb instanceof ExperienceOrb && !orb.remove && orb.size === size && orb.group === group;
    };

    var dropExperience = function(x, y, points) {
        var remaining = floor(points);
        for (var size = experienceValues.length - 1; size >= 0 && remaining > 0; size--) {
            var value = experienceValues[size];
            while (remaining >= value) {
                var group = floor(random(40));
                var half = tileSize * 0.5;
                var merged = false;
                for (var i = 0; i < entities.length; i++) {
                    var orb = entities[i];
                    if (canMergeExperience(orb, size, group) &&
                            overlaps(x - half, y - half, x + half, y + half,
                                {left: orb.x, top: orb.y, right: orb.x + orb.w, bottom: orb.y + orb.h})) {
                        orb.count++;
                        orb.age = 0;
                        merged = true;
                        break;
                    }
                }
                if (!merged) {
                    entities.push(new ExperienceOrb(x, y, size));
                }
                remaining -= value;
            }
        }
    };

    ExperienceOrb.prototype.mergeNearby = function() {
        var reach = tileSize * 0.5;
        for (var i = 0; i < entities.length; i++) {
            var other = entities[i];
            if (other !== this && canMergeExperience(other, this.size, this.group) &&
                    overlaps(this.x - reach, this.y - reach, this.x + this.w + reach, this.y + this.h + reach,
                        {left: other.x, top: other.y, right: other.x + other.w, bottom: other.y + other.h})) {
                this.count += other.count;
                this.age = min(this.age, other.age);
                other.remove = true;
            }
        }
    };

    ExperienceOrb.prototype.update = function() {
        if (!areaIsClear(this.x, this.y, this.w, this.h, !this.collidesWithNaturalTrees)) {
            ItemEntity.prototype.escapeBlocks.call(this);
        }
        var current = waterMotionAt(this.x + this.w / 2, this.y + this.h * 0.8);
        if (current) {
            this.vx = this.vx * 0.99 + current.x * 0.014 * tileSize;
            this.vy = max(-tileSize * 0.05, this.vy * 0.8 - tileSize * (current.y ? 0.002 : 0.01));
        } else {
            this.vy += tileSize * 0.03;
        }
        if (++this.ticks % 20 === 1) {
            this.mergeNearby();
        }
        if (player && player.health > 0) {
            var dx = player.x + player.w / 2 - (this.x + this.w / 2);
            var feet = player.y + player.h;
            var orbBase = this.y + this.h;
            var feetDelta = feet - orbBase;
            var radius = tileSize * 8;
            if (dx * dx + feetDelta * feetDelta < radius * radius) {
                var dy = feetDelta - (player.sneaking ? 1.27 : 1.62) * tileSize / 2;
                var distance = sqrt(dx * dx + dy * dy);
                if (distance > 0.001 && distance < radius) {
                    var strength = (1 - distance / radius);
                    var pull = strength * strength * tileSize * 0.10 / distance;
                    this.vx += dx * pull;
                    this.vy += dy * pull;
                }
            }
        }
        var fallSpeed = this.vy;
        this.move();
        var drag = this.onGround ? 0.588 : 0.98;
        this.vx *= drag;
        this.vy *= drag;
        if (this.onGround && !this.landedOnBed && fallSpeed > tileSize * 0.03) {
            this.vy = -fallSpeed * 0.4;
        }
        if (++this.age >= 6000) {
            this.remove = true;
        }
    };

    var collectExperienceOrbs = function() {
        if (!player || player.health <= 0 || player.xpPickupDelay > 0) {
            return;
        }
        var choice = null;
        var count = 0;
        for (var i = 0; i < entities.length; i++) {
            var orb = entities[i];
            if (orb instanceof ExperienceOrb && !orb.remove && touchingPickupArea(orb)) {
                count++;
                if (count === 1 || random(count) < 1) {
                    choice = orb;
                }
            }
        }
        if (choice) {
            player.xpPickupDelay = 2;
            var experience = experienceValues[choice.size];
            var mendingEquipment = [selectedStack(), offhand[0]].concat(armor);
            var damagedMending = [];
            for (var mendIndex = 0; mendIndex < mendingEquipment.length; mendIndex++) {
                var mendStack = mendingEquipment[mendIndex];
                if (mendStack && mendStack.damage > 0 && enchantmentLevel(mendStack, "mending")) {
                    damagedMending.push(mendStack);
                }
            }
            if (damagedMending.length) {
                var mendTarget = damagedMending[floor(random(damagedMending.length))];
                var repaired = min(mendTarget.damage, experience * 2);
                mendTarget.damage -= repaired;
                experience -= floor(repaired / 2);
            }
            player.addExperience(experience);
            choice.count--;
            if (choice.count === 0) {
                choice.remove = true;
            }
        }
    };

    var blockTool = function(id) {
        if (blockTypes[id].mineTool) {
            return blockTypes[id].mineTool;
        }
        if (id === 1 || id === 2 || id === 17 || id === 18 || id === snowBlockId || blockTypes[id].farmland || blockTypes[id].snowLayers) {
            return "shovel";
        }
        if (blockTypes[id].log || blockTypes[id].wood || id === 12 || id === 13) {
            return "axe";
        }
        if (blockTypes[id].leaves) {
            return "hoe";
        }
        if (id === 3 || id === 4 || id === 6 || id === 7 || id === 8 || id === 9 || id === 14 || id === 15 || id === 16 || id === 19 || id === 20 || id === 21 || id === furnaceBlockId || id === tuffId || id === rawIronBlockId) {
            return "pickaxe";
        }
        return null;
    };

    var miningProperties = function(id, stack) {
        var block = blockTypes[id];
        var item = stack && itemTypes[stack.id];
        var correctTool = !!(item && item.tool && item.tool === blockTool(id));
        var speed = correctTool ? item.speed : 1;
        if (block.leaves && item && item.tool === "shears") {
            speed = 15;
        } else if (block.leaves && item && item.tool === "sword") {
            speed = 1.5;
        }
        if (correctTool && speed > 1 && enchantmentLevel(stack, "efficiency")) {
            var efficiency = enchantmentLevel(stack, "efficiency");
            speed += efficiency * efficiency + 1;
        }
        var requiredTier = block.harvestTier || (id === 7 || id === 9 || id === rawIronBlockId ? 1 : 0);
        var harvest = block.handHarvest || (correctTool && (item.tier || 0) >= requiredTier);
        return {
            speed: speed,
            harvest: harvest
        };
    };

    var dropCrop = function(x, y, id, fortune) {
        var type = blockTypes[id];
        var crop = type.crop;
        var dropX = (x + 0.375) * tileSize;
        var dropY = (y + 0.35) * tileSize;
        var mature = type.cropAge === crop.maxAge;
        var count = 1;
        if (mature && crop.produce !== crop.seed) {
            dropItem(crop.produce, 1, dropX, dropY, 0, -0.14 * tileSize);
        }
        if (mature) {
            if (crop.produce === crop.seed) {
                count++;
            }
            for (var roll = 0; roll < 3 + max(0, floor(fortune || 0)); roll++) {
                if (random(1) < 4 / 7) {
                    count++;
                }
            }
        }
        if (count) {
            dropItem(crop.seed, count, dropX, dropY, random(-0.04, 0.04) * tileSize, -0.14 * tileSize);
        }
        if (mature && crop.produce === "potato" && random(1) < 0.02) {
            dropItem("poisonous_potato", 1, dropX, dropY, 0, -0.14 * tileSize);
        }
    };

    var wearTool = function(stack, hand, amount) {
        var unbreaking = enchantmentLevel(stack, "unbreaking");
        for (var wearIndex = 0; wearIndex < amount; wearIndex++) {
            if (!unbreaking || random(unbreaking + 1) < 1) {
                stack.damage = (stack.damage || 0) + 1;
            }
        }
        if (stack.damage >= itemTypes[stack.id].durability) {
            if (hand === "off") {
                offhand[0] = null;
            } else {
                hotbar[selectedSlot] = null;
            }
        }
    };

    var blockDrops = {1: "dirt", 2: "dirt", 3: "cobblestone", 4: "cobbled_deepslate", 6: "coal", 7: "raw_iron", 8: "coal", 9: "raw_iron", 10: "oak_log", 12: "oak_planks", 13: "crafting_table", 14: "granite", 15: "diorite", 16: "andesite", 17: "sand", 18: "gravel", 19: "sandstone", 20: "cobblestone", 21: "cobbled_deepslate", 23: "dandelion", 24: "poppy", 25: "cornflower", 26: "azure_bluet", 27: "oxeye_daisy", 29: "torch", 30: "furnace", 31: "tuff", 32: "raw_iron_block"};

    var mineBlock = function(x, y) {
        var id = blockAt(x, y);
        var type = blockTypes[id];
        var held = selectedStack();
        var properties = miningProperties(id, held);
        var minedState = blockStates[blockKey(x, y)];
        var silk = enchantmentLevel(held, "silk_touch") > 0;
        var fortune = enchantmentLevel(held, "fortune");
        if (!breakBlock(x, y)) {
            return false;
        }
        var droppedId = type.oreDrop ? type.oreDrop.drop : (type.drop || blockDrops[id]);
        if (type.log || type.wood || type.sapling || type.hangingPropagule) {
            droppedId = type.name;
        }
        var silkDrop = silk && (type.oreDrop || id === 1 || id === 3 || id === 4 || id === 6 || id === 7 ||
            id === 8 || id === 9 || id === 18 || id === glassBlockId || id === bookshelfId ||
            id === snowBlockId || type.snowLayers || type.leaves);
        if (silkDrop && itemTypes[type.name]) {
            droppedId = type.name;
        } else if (id === 18 && random(1) < [0.1, 1 / 7, 0.25, 1][min(3, fortune)]) {
            droppedId = "flint";
        } else if (id === 22 && random(1) < 0.125) {
            droppedId = "wheat_seeds";
        } else if (type.leaves && held && itemTypes[held.id].tool === "shears") {
            droppedId = type.name;
        }
        if (player) {
            if (player.swingTicks === 0) {
                player.swingTicks = swingDuration;
                player.previousSwingTicks = swingDuration;
            }
            player.addExhaustion(0.005);
            if (!silkDrop && properties.harvest && (id === 6 || id === 8)) {
                dropExperience((x + 0.5) * tileSize, (y + 0.5) * tileSize, floor(random(3)));
            } else if (!silkDrop && properties.harvest && type.oreDrop && type.oreDrop.minXp) {
                var oreXp = type.oreDrop.minXp + floor(random(type.oreDrop.maxXp - type.oreDrop.minXp + 1));
                dropExperience((x + 0.5) * tileSize, (y + 0.5) * tileSize, oreXp);
            }
        }
        if (properties.harvest) {
            if (type.cropAge !== undefined) {
                dropCrop(x, y, id, fortune);
            } else if (type.snowLayers || id === snowBlockId) {
                var snowItem = silkDrop ? (type.snowLayers && type.snowLayers < 8 ? "snow" : "snow_block") : "snowball";
                var snowCount = silkDrop && (id === snowBlockId || type.snowLayers === 8) ? 1 : type.snowLayers || 4;
                dropItem(snowItem, snowCount, (x + 0.375) * tileSize, (y + 0.35) * tileSize,
                    random(-0.04, 0.04) * tileSize, -0.14 * tileSize);
            } else if (type.leaves && !droppedId) {
                dropLeafLoot(x, y, type.leaves, true, fortune);
            } else if (droppedId) {
                var dropCount = silkDrop ? 1 : id === bookshelfId ? 3 : type.slab && minedState && minedState.double ? 2 :
                    type.oreDrop ? (type.oreDrop.minDrop || 1) : 1;
                if (!silkDrop && type.oreDrop && type.oreDrop.maxDrop) {
                    dropCount += floor(random(type.oreDrop.maxDrop - dropCount + 1));
                }
                if (id === 22 && droppedId === "wheat_seeds" && fortune > 0) {
                    dropCount += floor(random(2 * fortune + 1));
                }
                if (!silkDrop && fortune > 0 && (type.oreDrop || id === 6 || id === 7 || id === 8 || id === 9)) {
                    if (type.oreDrop && type.oreDrop.drop === "redstone") {
                        dropCount += floor(random(fortune + 1));
                    } else {
                        dropCount *= max(1, floor(random(fortune + 2)));
                    }
                }
                dropItem(droppedId, dropCount, (x + 0.375) * tileSize, (y + 0.35) * tileSize, random(-0.04, 0.04) * tileSize, -0.14 * tileSize);
            }
        }
        if (held && type.hardness > 0 && itemTypes[held.id].durability && (itemTypes[held.id].tool !== "shears" || type.leaves)) {
            wearTool(held, "main", itemTypes[held.id].tool === "sword" || itemTypes[held.id].tool === "mace" ? 2 : 1);
        }
        return true;
    };

    var farmlandNeighborChanged = function(worldObject, x, y) {
        if (blockTypes[blockAt(x, y - 1)].solid) {
            setBlock(x, y, 2);
        }
    };
    blockTypes[dryFarmland].onNeighborChanged = farmlandNeighborChanged;
    blockTypes[wetFarmland].onNeighborChanged = farmlandNeighborChanged;
    var wheatNeighborChanged = function(worldObject, x, y) {
        if (!blockTypes[blockAt(x, y + 1)].farmland) {
            var id = blockAt(x, y);
            if (breakBlock(x, y)) {
                dropCrop(x, y, id);
            }
        }
    };
    for (var cropNeighborIndex = 0; cropNeighborIndex < cropNames.length; cropNeighborIndex++) {
        var supportedCrop = crops[cropNames[cropNeighborIndex]];
        for (var cropId = 0; cropId <= supportedCrop.maxAge; cropId++) {
            blockTypes[supportedCrop.start + cropId].onNeighborChanged = wheatNeighborChanged;
        }
    }

    blockTypes[sugarCaneId].onNeighborChanged = function(worldObject, x, y) {
        if (!sugarCaneCanStay(x, y) && setBlock(x, y, 0)) {
            dropItem("sugar_cane", 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, 0);
        }
    };
    var plantNeighborChanged = function(worldObject, x, y) {
        var support = blockAt(x, y + 1);
        if (support !== 1 && support !== 2) {
            var id = blockAt(x, y);
            if (id !== 22) {
                dropItem(blockTypes[id].name, 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, -0.05 * tileSize);
            }
            setBlock(x, y, 0);
        }
    };
    for (var plantId = 22; plantId <= 27; plantId++) {
        blockTypes[plantId].onNeighborChanged = plantNeighborChanged;
    }
    for (var plantTree = 0; plantTree < treeNames.length; plantTree++) {
        blockTypes[trees[treeNames[plantTree]].sapling].onNeighborChanged = plantNeighborChanged;
    }
    blockTypes[trees.mangrove.hanging].onNeighborChanged = function(worldObject, x, y) {
        if (blockAt(x, y - 1) !== trees.mangrove.leaves && setBlock(x, y, 0)) {
            dropItem(trees.mangrove.plantItem, 1, (x + 0.375) * tileSize, y * tileSize, 0, 0);
        }
    };
    var snowNeighborChanged = function(worldObject, x, y) {
        if (!canSupportSnow(x, y)) {
            setBlock(x, y, 0);
        }
    };
    var snowRandomTick = function(x, y) {
        if (!lighting.dirty && !lighting.pending && blockLightAt(x, y, false) >= 12) {
            setBlock(x, y, 0);
        }
    };
    for (var snowIndex = 1; snowIndex <= 8; snowIndex++) {
        blockTypes[snowLayerIds[snowIndex]].onNeighborChanged = snowNeighborChanged;
        blockTypes[snowLayerIds[snowIndex]].randomTick = snowRandomTick;
    }

    var doorNeighborChanged = function(worldObject, x, y) {
        if (changingDoor) {
            return;
        }
        var id = blockAt(x, y);
        var state = blockStates[blockKey(x, y)];
        if (!state) {
            return;
        }
        var lowerY = state.upper ? y + 1 : y;
        if (blockAt(x, lowerY - 1) !== id || blockAt(x, lowerY) !== id ||
                !hasFullTopSupport(x, lowerY + 1)) {
            var doorName = blockTypes[id].name;
            if (blockAt(x, lowerY - 1) === id) {
                setBlock(x, lowerY - 1, 0);
            }
            if (blockAt(x, lowerY) === id) {
                setBlock(x, lowerY, 0);
            }
            dropItem(doorName, 1, (x + 0.375) * tileSize, (lowerY + 0.35) * tileSize, 0, -0.05 * tileSize);
        }
    };
    for (var doorHandlerIndex = 0; doorHandlerIndex < doorMaterials.length; doorHandlerIndex++) {
        blockTypes[doorMaterials[doorHandlerIndex][3]].onNeighborChanged = doorNeighborChanged;
    }

    blockTypes[29].onNeighborChanged = function(worldObject, x, y) {
        var state = getBlockState(x, y);
        var support = state && state.support ? state.support : "floor";
        if (!hasTorchSupport(x, y, support)) {
            setBlock(x, y, 0);
            dropItem("torch", 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, -0.05 * tileSize);
        }
    };

    blockTypes[ladderId].onNeighborChanged = function(worldObject, x, y) {
        var state = getBlockState(x, y);
        if (!state || !getLadderSupport(x, y, state.support)) {
            if (setBlock(x, y, 0)) {
                dropItem("ladder", 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, -0.05 * tileSize);
            }
        }
    };

    var selectedStack = function() {
        return hotbar[selectedSlot];
    };

    var stackForHand = function(hand) {
        return hand === "off" ? offhand[0] : selectedStack();
    };

    var selectedBlockId = function(hand) {
        var stack = stackForHand(hand);
        return stack && itemTypes[stack.id] && typeof itemTypes[stack.id].block === "number" ? itemTypes[stack.id].block : null;
    };

    var useSelectedBlock = function(x, y, hand, support) {
        var stack = stackForHand(hand);
        var block = selectedBlockId(hand);
        if (!stack || block === null || !placeBlock(x, y, block, support)) {
            return false;
        }
        stack.count--;
        if (stack.count <= 0) {
            if (hand === "off") {
                offhand[0] = null;
            } else {
                hotbar[selectedSlot] = null;
            }
        }
        return true;
    };

    var dropSelectedItem = function() {
        var stack = selectedStack();
        if (!player || !stack) {
            return;
        }
        var x = player.x + player.w / 2 - tileSize * 0.125;
        var y = player.y + player.h * 0.35;
        if (dropItem(stack.id, 1, x, y, player.facing * 0.2 * tileSize, -0.18 * tileSize, 40, stack.damage, stack.enchantments, stack.repairCost, stack.customName)) {
            player.swingTicks = swingDuration;
            player.previousSwingTicks = swingDuration;
            stack.count--;
            if (stack.count <= 0) {
                hotbar[selectedSlot] = null;
            }
        }
    };

    var LivingEntity = function(x, y, w, h) {
        Entity.call(this, x, y, w, h);
        this.living = true;
        this.projectileTarget = true;
        this.hurtCooldown = 0;
        this.lastDamage = 0;
        this.maxHealth = 20;
        this.attributes = {attackDamage: 1, attackSpeed: 4};
        this.health = this.maxHealth;
        this.air = 300;
        this.fallDistance = 0;
        this.armorEquipment = [null, null, null, null];
        this.effectImmunities = {};
        this.canDrown = true;
        this.eyeHeight = 1.62;
    };
    LivingEntity.prototype = Object.create(Entity.prototype);
    LivingEntity.prototype.constructor = LivingEntity;
    LivingEntity.prototype.heal = function(amount) {
        if (amount <= 0 || this.health <= 0 || this.health >= this.maxHealth) {
            return false;
        }
        var before = this.health;
        this.health = min(this.maxHealth, this.health + amount);
        if (this.onHealed) {
            this.onHealed(before);
        }
        return true;
    };
    LivingEntity.prototype.acceptDamage = function(amount) {
        if (amount <= 0 || this.health <= 0) {
            return 0;
        }
        if (this.hurtCooldown > 0) {
            if (amount <= this.lastDamage) {
                return 0;
            }
            var difference = amount - this.lastDamage;
            this.lastDamage = amount;
            return difference;
        }
        this.lastDamage = amount;
        this.hurtCooldown = 10;
        return amount;
    };
    LivingEntity.prototype.applyKnockback = function(sourceX, strength, lift) {
        this.vx += (this.x < sourceX ? -1 : 1) * strength * tileSize;
        this.vy = min(this.vy, -lift * tileSize);
    };
    LivingEntity.prototype.applyDamage = function(amount, cause, source) {
        amount = armorDamage(amount, cause, this.armorEquipment, this.innateArmor || 0, source);
        if (this.statusEffects.resistance && cause !== "void" && cause !== "starvation") {
            amount *= max(0, 1 - 0.2 * (this.statusEffects.resistance.amplifier + 1));
        }
        var absorbed = min(this.absorptionHealth || 0, amount);
        this.absorptionHealth = max(0, (this.absorptionHealth || 0) - absorbed);
        amount -= absorbed;
        var previous = this.health;
        this.health = max(0, this.health - amount);
        markEntityHurt(this);
        spawnDamageParticles(this, min(amount, previous));
        return previous;
    };
    LivingEntity.prototype.updateBreathing = function() {
        if (!this.canDrown) {
            return;
        }
        var respiration = enchantmentLevel(this.getEquipment("head"), "respiration");
        if (eyesInWater(this)) {
            if (!respiration || random(respiration + 1) < 1) {
                this.air--;
            }
        } else {
            this.air = min(300, this.air + 4);
        }
        if (this.air <= -20) {
            this.air = 0;
            this.damage(2, "drowning");
        }
    };
    LivingEntity.prototype.updateFall = function(oldY, wasGrounded, wet) {
        if (wet) {
            this.fallDistance = 0;
            this.windFallStart = undefined;
        } else if (this.y > oldY) {
            this.fallDistance += (this.y - oldY) / tileSize;
        }
        if (this.onGround) {
            var damageDistance = this.fallDistance;
            if (this.windFallStart !== undefined) {
                damageDistance = min(damageDistance, max(0, (this.y + this.h - this.windFallStart) / tileSize));
            }
            this.windFallStart = undefined;
            if (!wasGrounded && this.fallDistance > 0.5 && random(1) < this.fallDistance - 0.5) {
                var soilX = floor((this.x + this.w / 2) / tileSize);
                var soilY = floor((this.y + this.h + tileSize / 16) / tileSize);
                if (blockTypes[blockAt(soilX, soilY)].farmland) {
                    setBlock(soilX, soilY, 2);
                }
            }
            if (!wasGrounded && damageDistance > 3) {
                this.damage(ceil((damageDistance - 3) * (this.landedOnBed ? 0.5 : 1)), "fall");
            }
            this.fallDistance = 0;
        }
    };
    LivingEntity.prototype.getEquipment = function(slot) {
        if (slot === "mainhand") {
            return this.heldItem || null;
        }
        if (slot === "offhand") {
            return this.offhandItem || null;
        }
        var index = armorSlots.indexOf(slot);
        return index < 0 ? null : this.armorEquipment[index];
    };

