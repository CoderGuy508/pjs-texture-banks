    var update = function() {
        if (openAnvil && !blockTypes[blockAt(openAnvil.x, openAnvil.y)].anvil) {
            closeInventory();
        }
        if (openEnchanting && blockAt(openEnchanting.x, openEnchanting.y) !== enchantingTableId) {
            closeInventory();
        }
        if (player.health <= 0) {
            updateParticles();
            return;
        }
        player.xpPickupDelay = max(0, player.xpPickupDelay - 1);
        processNeighborUpdates();
        updateFallingBlocks();
        updateFire();
        updateFurnaces();
        updateChests();
        diagnosticPhase = "mining blocks";
        updateMining();
        diagnosticPhase = "updating world entities";
        updateRandomTicks();
        updateZombieFaces();
        updateSkeletonFaces();
        spawnAnimal("cow", Cow, 1.4, cowVariantAt);
        spawnAnimal("pig", Pig, 0.9, pigVariantAt);
        spawnAnimal("sheep", Sheep, 1.3);
        updateMobSpawning();
        updateMobCollisions();
        for (var i = entities.length - 1; i >= 0; i--) {
            var entity = entities[i];
            if (entity.remove) {
                entities.splice(i, 1);
                continue;
            }
            entity.previousX = entity.x;
            entity.previousY = entity.y;
            entity.previousH = entity.h;
            entity.previousVx = entity.vx;
            entity.previousVy = entity.vy;
            var wasWet = entity.waterEntryWet;
            if (wasWet === undefined) {
                wasWet = !!waterContact(entity);
            }
            if ((entity === player || entity.living) && entity.health > 0) {
                if (entity.hurtCooldown > 0) {
                    entity.hurtCooldown--;
                }
                entity.updateStatusEffects();
                entity.updateBreathing();
                if (simulationTicks % 10 === 0) {
                    var eyeX = floor((entity.x + entity.w / 2) / tileSize);
                    var eyeY = floor((entity.y + entity.h - entity.eyeHeight * tileSize) / tileSize);
                    var eyeBlock = blockTypes[blockAt(eyeX, eyeY)];
                    if (eyeBlock.falling && entity.damage) {
                        entity.damage(1, "suffocation");
                    }
                }
            }
            entity.update();
            if (entity.remove) {
                entities.splice(i, 1);
            } else {
                updateWaterEntry(entity, wasWet);
                var lavaTouch = lavaContact(entity);
                if (lavaTouch && entity instanceof ItemEntity && entity.id.indexOf("netherite_") !== 0) {
                    entity.remove = true;
                }
                if (entity === player || entity.living) {
                    if (lavaTouch && entity.health > 0) {
                        igniteEntity(entity, 300);
                        if (simulationTicks % 10 === 0 && entity.damage) {
                            entity.damage(4, "lava");
                        }
                        if (entity !== player) {
                            entity.vx *= 0.5;
                            entity.vy *= 0.5;
                        }
                    }
                    if (fireContact(entity) && entity.health > 0) {
                        igniteEntity(entity, 160);
                        if (entity.damage) {
                            entity.damage(1, "fire");
                        }
                    }
                    updateEntityFire(entity);
                }
            }
        }
        collectExperienceOrbs();
        updateFallingDust();
        updateEnchantingParticles();
        updateParticles();
        updateTorchParticles();
        updateLavaParticles();
        if (player.health > 0) {
            player.updateSurvival();
            if (player.bowStack) {
                if (!rightUseHeld || inventoryOpen || stackForHand(player.bowHand) !== player.bowStack) {
                    player.bowStack = null;
                    player.bowHand = null;
                    player.bowTicks = 0;
                } else {
                    player.bowTicks++;
                }
            }
            if (rightUseHeld && !inventoryOpen && !player.eating && !player.shieldHand && !player.bowStack) {
                rightUseTicks++;
                if (rightUseTicks >= 4) {
                    click(RIGHT);
                }
            }
        }
    };

    var torchOutlines = {
        floor: [6, 6, 10, 16],
        left: [0, 5, 5, 13],
        right: [11, 5, 16, 13]
    };

    var raycastOutline = function(x, y, originX, originY, dx, dy, reach, shape) {
        var unit = tileSize / 16;
        var left = x * tileSize + shape[0] * unit;
        var top = y * tileSize + shape[1] * unit;
        var right = x * tileSize + shape[2] * unit;
        var bottom = y * tileSize + shape[3] * unit;
        if ((dx === 0 && (originX < left || originX > right)) ||
                (dy === 0 && (originY < top || originY > bottom))) {
            return null;
        }

        var startX = dx === 0 ? -Infinity : ((dx > 0 ? left : right) - originX) / dx;
        var endX = dx === 0 ? Infinity : ((dx > 0 ? right : left) - originX) / dx;
        var startY = dy === 0 ? -Infinity : ((dy > 0 ? top : bottom) - originY) / dy;
        var endY = dy === 0 ? Infinity : ((dy > 0 ? bottom : top) - originY) / dy;
        var distance = max(0, max(startX, startY));
        if (distance > min(reach, min(endX, endY))) {
            return null;
        }
        return {
            x: x,
            y: y,
            faceX: distance > 0 && startX >= startY ? (dx > 0 ? -1 : 1) : 0,
            faceY: distance > 0 && startY > startX ? (dy > 0 ? -1 : 1) : 0,
            distance: distance,
            outline: shape
        };
    };

    var raycastBlocks = function(originX, originY, targetX, targetY, reach, includeWaterSources) {
        var dx = targetX - originX;
        var dy = targetY - originY;
        var length = sqrt(dx * dx + dy * dy);
        if (length < 0.00001) {
            return null;
        }
        reach = min(reach, length);
        dx /= length;
        dy /= length;
        var x = floor(originX / tileSize);
        var y = floor(originY / tileSize);
        var stepX = dx > 0 ? 1 : -1;
        var stepY = dy > 0 ? 1 : -1;
        var deltaX = dx === 0 ? Infinity : abs(tileSize / dx);
        var deltaY = dy === 0 ? Infinity : abs(tileSize / dy);
        var nextX = dx === 0 ? Infinity : ((dx > 0 ? (x + 1) * tileSize : x * tileSize) - originX) / dx;
        var nextY = dy === 0 ? Infinity : ((dy > 0 ? (y + 1) * tileSize : y * tileSize) - originY) / dy;
        var distance = 0;
        var faceX = 0;
        var faceY = 0;
        while (distance <= reach) {
            var id = inWorld(x, y) ? blockAt(x, y) : 0;
            var type = blockTypes[id];
            if (type.door) {
                var doorState = blockStates[blockKey(x, y)];
                if (!doorState || !doorState.open) {
                    var doorBounds = doorClosedShape(doorState);
                    var doorHit = raycastOutline(x, y, originX, originY, dx, dy, reach,
                        [doorBounds[0] * 16, 0, doorBounds[2] * 16, 16]);
                    if (doorHit) {
                        return doorHit;
                    }
                }
            } else if (type.cropAge !== undefined) {
                var cropHeight = 2 * (type.cropAge + 1);
                var cropHit = raycastOutline(x, y, originX, originY, dx, dy, reach,
                    [0, 16 - cropHeight, 16, 16]);
                if (cropHit) {
                    return cropHit;
                }
            } else if (type.sugarCane || type.enchantingTable) {
                var specialOutline = type.sugarCane ? [2, 0, 14, 16] : [0, 4, 16, 16];
                var specialHit = raycastOutline(x, y, originX, originY, dx, dy, reach, specialOutline);
                if (specialHit) {
                    return specialHit;
                }
            } else if (type.ladder) {
                var ladderHit = raycastOutline(x, y, originX, originY, dx, dy, reach, [0, 0, 16, 16]);
                if (ladderHit) {
                    return ladderHit;
                }
            } else if (type.torch || type.snowLayers || type.farmland || type.heavyCore) {
                var shape = type.outline || torchOutlines[torchSupportAt(x, y)] || torchOutlines.floor;
                var shapeHit = raycastOutline(x, y, originX, originY, dx, dy, reach, shape);
                if (shapeHit) {
                    return shapeHit;
                }
            } else if (type.slab) {
                var slabShape = slabShapes(blockStates[blockKey(x, y)])[0];
                var slabHit = raycastOutline(x, y, originX, originY, dx, dy, reach,
                    [slabShape[0] * 16, slabShape[1] * 16, slabShape[2] * 16, slabShape[3] * 16]);
                if (slabHit) {
                    return slabHit;
                }
            } else if (type.stair) {
                var profile = stairProfile(blockStates[blockKey(x, y)]);
                var stairHit = null;
                for (var boxIndex = 0; boxIndex < profile.boxes.length; boxIndex++) {
                    var candidate = raycastOutline(x, y, originX, originY, dx, dy, reach, profile.boxes[boxIndex]);
                    if (candidate && (!stairHit || candidate.distance < stairHit.distance)) {
                        stairHit = candidate;
                    }
                }
                if (stairHit) {
                    stairHit.stair = profile;
                    return stairHit;
                }
            } else if (includeWaterSources && (id === waterSource || id === lavaSource)) {
                var leftHeight = id === lavaSource ? lavaCornerHeight(id, x, y, -1) : waterCornerHeight(id, x, y, -1);
                var rightHeight = id === lavaSource ? lavaCornerHeight(id, x, y, 1) : waterCornerHeight(id, x, y, 1);
                var slope = rightHeight - leftHeight;
                var surfaceDepth = originY - (y + 1 - leftHeight) * tileSize +
                    (originX - x * tileSize) * slope;
                var depthRate = dy + dx * slope;
                var end = min(reach, min(nextX, nextY));
                var startDepth = surfaceDepth + depthRate * distance;
                if (startDepth >= 0) {
                    return {x: x, y: y, faceX: faceX, faceY: faceY, distance: distance};
                }
                var endDepth = surfaceDepth + depthRate * end;
                if (endDepth >= 0 && end > distance) {
                    var surfaceHit = distance + (end - distance) * (-startDepth / (endDepth - startDepth));
                    return {x: x, y: y, faceX: 0, faceY: -1, distance: surfaceHit};
                }
            } else if (id && !isWater(id) && !isLava(id)) {
                return {
                    x: x,
                    y: y,
                    faceX: faceX,
                    faceY: faceY,
                    distance: distance
                };
            }
            if (nextX < nextY) {
                x += stepX;
                distance = nextX;
                nextX += deltaX;
                faceX = -stepX;
                faceY = 0;
            } else {
                y += stepY;
                distance = nextY;
                nextY += deltaY;
                faceX = 0;
                faceY = -stepY;
            }
        }
        return null;
    };

    var targetedBlock = function(includeWaterSources) {
        var eyeHeight = player.sneaking ? 1.27 : 1.62;
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - eyeHeight * tileSize;
        return raycastBlocks(eyeX, eyeY, inputX() / camera.zoom + camera.x, inputY() / camera.zoom + camera.y, blockReach, includeWaterSources);
    };

    var livingBlocksTarget = function(hit) {
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = inputX() / camera.zoom + camera.x - eyeX;
        var dy = inputY() / camera.zoom + camera.y - eyeY;
        var length = sqrt(dx * dx + dy * dy);
        if (length < 0.0001) {
            return false;
        }
        var range = min(length, hit ? min(blockReach, hit.distance) : blockReach);
        dx = dx / length * range;
        dy = dy / length * range;
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            if (entity === player || !entity.living || entity.remove || entity.health <= 0) {
                continue;
            }
            var fraction = projectileBoxFraction(eyeX, eyeY, dx, dy,
                {left: entity.x, top: entity.y, right: entity.x + entity.w, bottom: entity.y + entity.h});
            if (fraction !== null && fraction < 1) {
                return true;
            }
        }
        return false;
    };

    var resetMining = function() {
        mining.x = null;
        mining.y = null;
        mining.id = null;
        mining.revision = null;
        mining.tool = null;
        mining.slot = null;
        mining.progress = 0;
    };

    var nextMiningTick = 0;
    var updateMining = function() {
        if (simulationTicks < nextMiningTick) {
            resetMining();
            return;
        }
        if (!mining.held || mouseX < 0 || mouseY < 0 || mouseX >= width || mouseY >= height) {
            resetMining();
            return;
        }
        var hit = targetedBlock();
        if (!hit) {
            resetMining();
            return;
        }
        var id = blockAt(hit.x, hit.y);
        var type = blockTypes[id];
        var revision = blockRevisions[blockKey(hit.x, hit.y)] || 0;
        var tool = selectedStack();
        if (hit.x !== mining.x || hit.y !== mining.y || id !== mining.id || revision !== mining.revision || tool !== mining.tool || selectedSlot !== mining.slot) {
            resetMining();
            mining.x = hit.x;
            mining.y = hit.y;
            mining.id = id;
            mining.revision = revision;
            mining.tool = tool;
            mining.slot = selectedSlot;
        }
        if (type.hardness < 0) {
            return;
        }
        if (type.hardness === 0) {
            mineBlock(hit.x, hit.y);
            resetMining();
            return;
        }
        var properties = miningProperties(id, selectedStack());
        var miningSpeed = properties.speed;
        if (eyesInWater(player) && !enchantmentLevel(player.getEquipment("head"), "aqua_affinity")) {
            miningSpeed /= 5;
        }
        if (!player.onGround) {
            miningSpeed /= 5;
        }
        var progress = miningSpeed / (type.hardness * (properties.harvest ? 30 : 100));
        if (!player.onGround) {
            progress /= 5;
        }
        var instant = mining.progress === 0 && progress >= 1 - 0.00000001;
        mining.progress += progress;
        if (mining.progress >= 1 - 0.00000001) {
            if (mineBlock(hit.x, hit.y) && !instant) {
                nextMiningTick = simulationTicks + 6;
            }
            resetMining();
        }
    };

    var placementAnchor = function(x, y) {
        if (!inWorld(x, y)) {
            return false;
        }
        var type = blockTypes[blockAt(x, y)];
        return !type.replaceable && !isWater(blockAt(x, y)) && blockShapes(x, y).length > 0;
    };

    var airPlacementTarget = function() {
        if (inputX() < 0 || inputY() < 0 || inputX() >= width || inputY() >= height) {
            return null;
        }
        var worldX = inputX() / camera.zoom + camera.x;
        var worldY = inputY() / camera.zoom + camera.y;
        var targetX = floor(worldX / tileSize);
        var targetY = floor(worldY / tileSize);
        var eyeX = player.x + player.w / 2;
        var eyeHeight = player.sneaking ? 1.27 : 1.62;
        var eyeY = player.y + player.h - eyeHeight * tileSize;
        var dx = worldX - eyeX;
        var dy = worldY - eyeY;
        var distance = sqrt(dx * dx + dy * dy);
        if (!inWorld(targetX, targetY) || distance > blockReach) {
            return null;
        }
        var targetId = blockAt(targetX, targetY);
        if (isWater(targetId)) {
            return {x: targetX, y: targetY};
        }
        if (targetId !== 0) {
            return null;
        }
        if (placementAnchor(targetX - 1, targetY) || placementAnchor(targetX + 1, targetY) ||
                placementAnchor(targetX, targetY - 1) || placementAnchor(targetX, targetY + 1)) {
            return {x: targetX, y: targetY};
        }
        return null;
    };

    var slabMergeAtPointer = function(id, hit) {
        if (!blockTypes[id].slab || inputX() < 0 || inputY() < 0 || inputX() >= width || inputY() >= height) {
            return null;
        }
        var worldX = inputX() / camera.zoom + camera.x;
        var worldY = inputY() / camera.zoom + camera.y;
        var x = floor(worldX / tileSize);
        var y = floor(worldY / tileSize);
        if (!inWorld(x, y) || blockAt(x, y) !== id || hit && (hit.x !== x || hit.y !== y)) {
            return null;
        }
        var state = blockStates[blockKey(x, y)];
        if (state && state.double) {
            return null;
        }
        var topHalf = !placementFacing(x, y).top;
        var slabTop = state && state.top ? true : false;
        if (topHalf === slabTop) {
            return null;
        }
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = worldX - eyeX;
        var dy = worldY - eyeY;
        if (dx * dx + dy * dy > blockReach * blockReach) {
            return null;
        }
        return {x: x, y: y};
    };

    var placeAtMouse = function(hand) {
        var block = selectedBlockId(hand);
        if (block === null) {
            return false;
        }
        var hit = targetedBlock();
        var slabTarget = slabMergeAtPointer(block, hit);
        if (slabTarget) {
            return useSelectedBlock(slabTarget.x, slabTarget.y, hand, {double: true});
        }
        var target = airPlacementTarget();
        if (target && !hit) {
            var directSupport = placementSupport(block, target.x, target.y);
            return useSelectedBlock(target.x, target.y, hand, directSupport);
        }
        if (!hit) {
            return false;
        }
        var targetType = blockTypes[blockAt(hit.x, hit.y)];
        if (blockTypes[block].slab && blockAt(hit.x, hit.y) === block) {
            var existingSlab = blockStates[blockKey(hit.x, hit.y)];
            var emptyHalfIsTop = !(existingSlab && existingSlab.top);
            var playerAboveSlab = placementFacing(hit.x, hit.y).top === false;
            if (!(existingSlab && existingSlab.double) && emptyHalfIsTop === playerAboveSlab) {
                return useSelectedBlock(hit.x, hit.y, hand, {double: true});
            }
        }
        if (block === snowLayerIds[1] && targetType.snowLayers) {
            if (hit.faceY < 0 && targetType.snowLayers < 8) {
                return useSelectedBlock(hit.x, hit.y, hand);
            }
        } else if (targetType.replaceable) {
            return useSelectedBlock(hit.x, hit.y, hand, placementSupport(block, hit.x, hit.y));
        }
        if (hit.faceX !== 0 || hit.faceY !== 0) {
            var placementX = hit.x + hit.faceX;
            var placementY = hit.y + hit.faceY;
            var support = placementSupport(block, placementX, placementY);
            if (block === ladderId) {
                if (hit.faceX === 0) {
                    return false;
                }
                support = hit.faceX > 0 ? "left" : "right";
            } else if (block === 29) {
                if (hit.faceY > 0) {
                    return false;
                }
                support = hit.faceX > 0 ? "left" : (hit.faceX < 0 ? "right" : "floor");
            }
            if (blockTypes[block].slab && inWorld(placementX, placementY) && blockAt(placementX, placementY) === block) {
                var adjacentSlab = blockStates[blockKey(placementX, placementY)];
                var slabTop = adjacentSlab && adjacentSlab.top ? true : false;
                if (!(adjacentSlab && adjacentSlab.double) && support.top !== slabTop) {
                    return useSelectedBlock(placementX, placementY, hand, {double: true});
                }
            }
            return useSelectedBlock(placementX, placementY, hand, support);
        }
        return false;
    };

    var useBucket = function(stack, hand) {
        var filling = stack.id === "bucket";
        var lavaBucket = stack.id === "lava_bucket";
        var filledId = 0;
        var hit = targetedBlock(filling);
        var target = hit || (!filling && airPlacementTarget());
        if (!filling && inputX() >= 0 && inputY() >= 0 && inputX() < width && inputY() < height) {
            var pointerX = inputX() / camera.zoom + camera.x;
            var pointerY = inputY() / camera.zoom + camera.y;
            var waterX = floor(pointerX / tileSize);
            var waterY = floor(pointerY / tileSize);
            var eyeX = player.x + player.w / 2;
            var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
            var distanceX = pointerX - eyeX;
            var distanceY = pointerY - eyeY;
            var distance = sqrt(distanceX * distanceX + distanceY * distanceY);
            if (inWorld(waterX, waterY) && (isWater(blockAt(waterX, waterY)) || isLava(blockAt(waterX, waterY))) &&
                    distance <= blockReach && !targetedBlock(false)) {
                hit = null;
                target = {x: waterX, y: waterY};
            }
        }
        if (!target) {
            return false;
        }
        var x = target.x;
        var y = target.y;
        if (filling) {
            filledId = blockAt(x, y);
            if (filledId !== waterSource && filledId !== lavaSource || !setBlock(x, y, 0)) {
                return false;
            }
        } else if (lavaBucket) {
            var lavaExisting = blockAt(x, y);
            if (hit && !blockTypes[lavaExisting].replaceable) {
                if (hit.faceX === 0 && hit.faceY === 0) {
                    return false;
                }
                x += hit.faceX;
                y += hit.faceY;
            }
            if (isWater(blockAt(x, y))) {
                if (!setBlock(x, y, obsidianId)) {
                    return false;
                }
                spawnSteamBurst(x, y);
            } else if (!canLavaEnter(x, y) || !setBlock(x, y, lavaSource)) {
                return false;
            }
        } else {
            var existing = blockAt(x, y);
            if (hit && existing !== 29 && !blockTypes[existing].replaceable) {
                if (hit.faceX === 0 && hit.faceY === 0) {
                    return false;
                }
                x += hit.faceX;
                y += hit.faceY;
            }
            if (isLava(blockAt(x, y))) {
                var lavaTarget = blockAt(x, y);
                if (!setBlock(x, y, lavaTarget === lavaSource ? obsidianId : 20)) {
                    return false;
                }
                spawnSteamBurst(x, y);
            } else if (blockAt(x, y) === waterSource) {
                scheduleWater(x, y);
            } else if (!canWaterEnter(x, y) || !writeWater(x, y, waterSource)) {
                return false;
            }
        }
        var result = filling ? (filledId === lavaSource ? "lava_bucket" : "water_bucket") : "bucket";
        if (stack.count === 1) {
            var slots = hand === "off" ? offhand : hotbar;
            slots[hand === "off" ? 0 : selectedSlot] = makeStack(result, 1);
        } else {
            stack.count--;
            if (addItem(result, 1) > 0) {
                dropItem(result, 1, player.x, player.y, 0, -tileSize * 0.12, 40);
            }
        }
        rightUseHeld = false;
        return true;
    };

    var useFarmItem = function(stack, hand) {
        var hit = targetedBlock();
        if (!hit || hit.faceY > 0) {
            return false;
        }
        var id = blockAt(hit.x, hit.y);
        if (blockAt(hit.x, hit.y - 1) !== 0) {
            return false;
        }
        var plantedCrop = crops[stack.id];
        if (plantedCrop) {
            if (hit.faceY >= 0 || !blockTypes[id].farmland || !setBlock(hit.x, hit.y - 1, plantedCrop.start)) {
                return false;
            }
            consumeHeldItem(stack, hand);
        } else {
            if ((id !== 1 && id !== 2) || !setBlock(hit.x, hit.y, dryFarmland)) {
                return false;
            }
            wearTool(stack, hand, 1);
        }
        rightUseHeld = false;
        return true;
    };

    var useBoneMeal = function(stack, hand) {
        var hit = targetedBlock();
        var id = hit ? blockAt(hit.x, hit.y) : 0;
        var age = blockTypes[id].cropAge;
        if (age !== undefined && age < blockTypes[id].crop.maxAge) {
            var crop = blockTypes[id].crop;
            if (crop.maxAge !== 3 || random(1) < 0.75) {
                var growth = crop.maxAge === 3 ? 1 : 2 + floor(random(4));
                setBlock(hit.x, hit.y, min(crop.start + crop.maxAge, id + growth));
            }
        } else if (!blockTypes[id].sapling) {
            return false;
        } else if (random(1) < 0.45) {
            growSapling(hit.x, hit.y);
        }
        spawnBoneMealParticles(hit.x, hit.y);
        consumeHeldItem(stack, hand);
        rightUseHeld = false;
        return true;
    };

    var consumeHeldItem = function(stack, hand) {
        stack.count--;
        if (stack.count === 0) {
            if (hand === "off") {
                offhand[0] = null;
            } else {
                hotbar[selectedSlot] = null;
            }
        }
    };

    var throwSnowball = function(stack, hand) {
        var x = player.x + player.w / 2;
        var y = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = inputX() / camera.zoom + camera.x - x;
        var dy = inputY() / camera.zoom + camera.y - y;
        var length = sqrt(dx * dx + dy * dy);
        if (length < 0.00001) {
            dx = player.facing;
            dy = 0;
            length = 1;
        }

        var gaussian = function() {
            var u = max(0.0000001, random(1));
            return sqrt(-2 * log(u)) * cos(random(360));
        };
        var velocityX = (dx / length + gaussian() * 0.0075) * tileSize * 1.5 + player.vx;
        var velocityY = (dy / length + gaussian() * 0.0075) * tileSize * 1.5 +
            (player.onGround ? 0 : player.vy);
        entities.push(new Snowball(x, y + tileSize * 0.1, velocityX, velocityY, player));
        consumeHeldItem(stack, hand);
        rightUseHeld = false;
        return true;
    };

    var findArrowSlot = function() {
        var groups = [offhand, hotbar, inventory];
        for (var g = 0; g < groups.length; g++) {
            for (var i = 0; i < groups[g].length; i++) {
                if (groups[g][i] && groups[g][i].id === "arrow") {
                    return {slots: groups[g], index: i};
                }
            }
        }
        return null;
    };
    var startBowUse = function(stack, hand) {
        if (!findArrowSlot()) {
            return false;
        }
        player.bowHand = hand;
        player.bowStack = stack;
        player.bowTicks = 0;
        return true;
    };
    var releaseBow = function() {
        var stack = player.bowStack;
        var hand = player.bowHand;
        var ammo = findArrowSlot();
        var ticks = player.bowTicks || 0;
        player.bowStack = null;
        player.bowHand = null;
        player.bowTicks = 0;
        if (!stack || stackForHand(hand) !== stack || !ammo) {
            return;
        }
        var draw = ticks / 20;
        var power = min(1, (draw * draw + draw * 2) / 3);
        if (power < 0.1) {
            return;
        }
        var x = player.x + player.w / 2;
        var y = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = inputX() / camera.zoom + camera.x - x;
        var dy = inputY() / camera.zoom + camera.y - y;
        var length = max(0.00001, sqrt(dx * dx + dy * dy));
        var infinite = enchantmentLevel(stack, "infinity") > 0;
        var arrow = new Arrow(x, y, dx / length * power * 3 * tileSize + player.vx,
            dy / length * power * 3 * tileSize + (player.onGround ? 0 : player.vy), player, !infinite, power >= 1);
        var powerLevel = enchantmentLevel(stack, "power");
        arrow.baseDamage = 2 + (powerLevel ? (powerLevel + 1) * 0.5 : 0);
        arrow.punchLevel = enchantmentLevel(stack, "punch");
        arrow.flame = enchantmentLevel(stack, "flame") > 0;
        entities.push(arrow);
        if (!infinite) {
            ammo.slots[ammo.index].count--;
            if (ammo.slots[ammo.index].count <= 0) {
                ammo.slots[ammo.index] = null;
            }
        }
        wearTool(stack, hand, 1);
    };

    var windChargeCooldownUntil = 0;
    var throwWindCharge = function(stack, hand) {
        if (simulationTicks < windChargeCooldownUntil) {
            rightUseHeld = false;
            return true;
        }
        var x = player.x + player.w / 2;
        var y = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = inputX() / camera.zoom + camera.x - x;
        var dy = inputY() / camera.zoom + camera.y - y;
        var length = sqrt(dx * dx + dy * dy);
        if (length < 0.00001) {
            dx = player.facing;
            dy = 0;
            length = 1;
        }
        var vx = dx / length * 1.5 * tileSize + player.vx;
        var vy = dy / length * 1.5 * tileSize + (player.onGround ? 0 : player.vy);
        entities.push(new WindCharge(x, y, vx, vy, player));
        consumeHeldItem(stack, hand);
        windChargeCooldownUntil = simulationTicks + 10;
        rightUseHeld = false;
        return true;
    };

    var useFlintAndSteel = function(stack, hand) {
        var hit = targetedBlock();
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var aimX = inputX() / camera.zoom + camera.x - eyeX;
        var aimY = inputY() / camera.zoom + camera.y - eyeY;
        var length = sqrt(aimX * aimX + aimY * aimY);
        if (length > 0) {
            var range = min(length, hit ? min(blockReach, hit.distance) : blockReach);
            aimX = aimX / length * range;
            aimY = aimY / length * range;
            var closest = null;
            var nearest = 1;
            for (var entityIndex = 0; entityIndex < entities.length; entityIndex++) {
                var target = entities[entityIndex];
                if (!target.living || target === player || target.remove || target.health <= 0) {
                    continue;
                }
                var fraction = projectileBoxFraction(eyeX, eyeY, aimX, aimY,
                    {left: target.x, top: target.y, right: target.x + target.w, bottom: target.y + target.h});
                if (fraction !== null && fraction < nearest) {
                    closest = target;
                    nearest = fraction;
                }
            }
            if (closest && closest.creeper) {
                closest.ignited = true;
                wearTool(stack, hand, 1);
                rightUseHeld = false;
                return true;
            }
        }
        if (!hit || livingBlocksTarget(hit)) {
            return false;
        }
        if (blockTypes[blockAt(hit.x, hit.y)].tnt && primeTnt(hit.x, hit.y, 80, player)) {
            wearTool(stack, hand, 1);
            rightUseHeld = false;
            return true;
        }
        var x = hit.x + hit.faceX;
        var y = hit.y + hit.faceY;
        if (!placeFire(x, y)) {
            return false;
        }
        wearTool(stack, hand, 1);
        rightUseHeld = false;
        return true;
    };

    var useHand = function(hand) {
        var stack = stackForHand(hand);
        if (!stack) {
            return false;
        }
        var heldType = itemTypes[stack.id];
        if (stack.id === "bow" && startBowUse(stack, hand)) {
            return true;
        }
        if (heldType.armorSlot) {
            var previousArmor = armor[heldType.armorIndex];
            armor[heldType.armorIndex] = stack;
            if (hand === "off") {
                offhand[0] = previousArmor;
            } else {
                hotbar[selectedSlot] = previousArmor;
            }
            rightUseHeld = false;
            return true;
        }
        if ((stack.id === "flint_and_steel" && useFlintAndSteel(stack, hand)) ||
                ((stack.id === "bucket" || stack.id === "water_bucket" || stack.id === "lava_bucket") && useBucket(stack, hand)) ||
                ((crops[stack.id] || itemTypes[stack.id].tool === "hoe") && useFarmItem(stack, hand)) ||
                (stack.id === "bone_meal" && useBoneMeal(stack, hand)) ||
                (stack.id === "snowball" && throwSnowball(stack, hand)) ||
                (stack.id === "wind_charge" && throwWindCharge(stack, hand)) || placeAtMouse(hand)) {
            if (hand === "off") {
                player.offSwingTicks = swingDuration;
                player.previousOffSwingTicks = swingDuration;
            } else {
                player.swingTicks = swingDuration;
                player.previousSwingTicks = swingDuration;
            }
            return true;
        }
        if (stack.id === "shield" && player.startShield(hand, stack)) {
            return true;
        }
        if (itemTypes[stack.id].eatDuration && (player.food < 20 || itemTypes[stack.id].alwaysEdible)) {
            player.eating = true;
            player.eatTicks = 0;
            player.eatSlot = stack;
            player.eatHand = hand;
            return true;
        }
        return false;
    };

    var toggleDoor = function(x, y) {
        var id = blockAt(x, y);
        var state = blockStates[blockKey(x, y)];
        if (!blockTypes[id].door || !state) {
            return false;
        }
        var lowerY = state.upper ? y + 1 : y;
        if (blockAt(x, lowerY) !== id || blockAt(x, lowerY - 1) !== id) {
            return false;
        }
        var opened = !state.open;
        setBlockState(x, lowerY, {upper: false, open: opened, hingeLeft: state.hingeLeft, edgeLeft: state.edgeLeft});
        setBlockState(x, lowerY - 1, {upper: true, open: opened, hingeLeft: state.hingeLeft, edgeLeft: state.edgeLeft});
        return true;
    };
    var clickedDoor = function(hit) {
        if (hit && blockTypes[blockAt(hit.x, hit.y)].door) {
            return {x: hit.x, y: hit.y, open: false};
        }
        var worldX = inputX() / camera.zoom + camera.x;
        var worldY = inputY() / camera.zoom + camera.y;
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = worldX - eyeX;
        var dy = worldY - eyeY;
        var distance = sqrt(dx * dx + dy * dy);
        if (distance < 0.00001) {
            return null;
        }
        var limit = min(min(distance, blockReach), hit ? hit.distance : blockReach);
        var steps = max(1, ceil(limit / (tileSize / 8)));
        for (var i = 0; i <= steps; i++) {
            var fraction = (limit / distance) * i / steps;
            var x = floor((eyeX + dx * fraction) / tileSize);
            var y = floor((eyeY + dy * fraction) / tileSize);
            var state = blockStates[blockKey(x, y)];
            if (inWorld(x, y) && blockTypes[blockAt(x, y)].door && state && state.open) {
                return {x: x, y: y, open: true};
            }
        }
        return null;
    };

    var itemAttackDamage = function(stack) {
        if (!stack || !itemTypes[stack.id] || !itemTypes[stack.id].tool) {
            return 1;
        }
        var tool = itemTypes[stack.id].tool;
        var material = stack.id.split("_")[0];
        var tier = material === "netherite" ? 4 : material === "diamond" ? 3 :
            material === "iron" ? 2 : material === "stone" || material === "copper" ? 1 : 0;
        if (tool === "mace") {
            return 6;
        }
        if (tool === "sword") {
            return 4 + tier;
        }
        if (tool === "axe") {
            return tier === 0 ? 7 : tier === 4 ? 10 : 9;
        }
        if (tool === "pickaxe") {
            return 2 + tier;
        }
        if (tool === "shovel") {
            return 2.5 + tier;
        }
        return 1;
    };
    var maceSmashBonus = function(distance) {
        return min(distance, 3) * 4 + min(max(distance - 3, 0), 5) * 2 + max(distance - 8, 0);
    };

    var maceSmashKnockback = function(target, distance) {
        var centerX = target.x + target.w / 2;
        var centerY = target.y + target.h / 2;
        var radius = 2.5 * tileSize;
        for (var i = 0; i < entities.length; i++) {
            var other = entities[i];
            if (other === player || other === target || !other.living || other.remove || other.health <= 0 || !other.applyKnockback) {
                continue;
            }
            var dx = other.x + other.w / 2 - centerX;
            var dy = other.y + other.h / 2 - centerY;
            var separation = sqrt(dx * dx + dy * dy);
            if (separation < radius) {
                var strength = (distance > 5 ? 0.35 : 0.25) * (1 - separation / radius);
                other.applyKnockback(centerX - other.w / 2, strength, 0.2 * (1 - separation / radius));
            }
        }
    };

    var targetedLivingEntity = function() {
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = inputX() / camera.zoom + camera.x - eyeX;
        var dy = inputY() / camera.zoom + camera.y - eyeY;
        var length = sqrt(dx * dx + dy * dy);
        if (length < 0.0001) {
            return false;
        }
        var range = min(length, 3 * tileSize);
        dx = dx / length * range;
        dy = dy / length * range;
        var blockFraction = collisionRayFraction(eyeX, eyeY, dx, dy, !player.collidesWithNaturalTrees);
        var limit = blockFraction === null ? 1 : blockFraction;
        var target = null;
        for (var i = 0; i < entities.length; i++) {
            var mob = entities[i];
            if (mob === player || !mob.living || mob.health <= 0 || mob.remove) {
                continue;
            }
            var fraction = projectileBoxFraction(eyeX, eyeY, dx, dy,
                {left: mob.x, top: mob.y, right: mob.x + mob.w, bottom: mob.y + mob.h});
            if (fraction !== null && fraction < limit) {
                limit = fraction;
                target = mob;
            }
        }
        return target;
    };
    var attributeSwapNoticeUntil = 0;
    var sweepAttack = function(target, weapon, charge, sharpness) {
        var level = enchantmentLevel(weapon, "sweeping_edge");
        var baseDamage = player.attributes.attackDamage * (0.2 + charge * charge * 0.8);
        var damage = 1 + baseDamage * level / (level + 1);
        if (sharpness) {
            damage += (0.5 * sharpness + 0.5) * charge;
        }
        for (var i = 0; i < entities.length; i++) {
            var other = entities[i];
            if (other === player || other === target || !other.living || other.remove || other.health <= 0 || !other.damage) {
                continue;
            }
            var dx = other.x - player.x;
            var dy = other.y - player.y;
            if (dx * dx + dy * dy >= 9 * tileSize * tileSize ||
                    other.x + other.w <= target.x - tileSize || other.x >= target.x + target.w + tileSize ||
                    other.y + other.h <= target.y - tileSize * 0.25 || other.y >= target.y + target.h + tileSize * 0.25) {
                continue;
            }
            if (other.applyKnockback) {
                other.applyKnockback(other.x - player.facing, 0.4, 0.1);
            }
            var undeadBonus = (other.zombie || other.skeleton) ? 2.5 * enchantmentLevel(weapon, "smite") * charge : 0;
            other.damage(damage + undeadBonus, "player", player);
        }
        var particle = new EffectParticle("sweep", player.x + player.w / 2 + player.facing * tileSize * 0.7,
            player.y + player.h * 0.5, 0, 0, tileSize * 1.2, 4);
        particle.facing = player.facing;
        addParticle(particle);
    };
    var attackTarget = function() {
        var target = targetedLivingEntity();
        if (!target) {
            return false;
        }
        var charge = constrain((player.attackTicks + 0.5) * player.attributes.attackSpeed / tickRate, 0, 1);
        var weapon = selectedStack();
        var smash = weapon && weapon.id === "mace" && player.fallDistance > 1.5 && !player.onGround;
        var damage = player.attributes.attackDamage * (0.2 + charge * charge * 0.8);
        var sprintHit = charge > 0.9 && player.sprinting;
        var critical = charge > 0.9 && !sprintHit && !player.onGround && player.fallDistance > 0 && player.vy > 0 &&
            !waterContact(player) && !keys[SHIFT];
        var sweeping = charge > 0.9 && !sprintHit && !critical && player.onGround && weapon &&
            itemTypes[weapon.id].tool === "sword" && abs(player.x - player.previousX) < tileSize * 0.22;
        if (critical) {
            damage *= 1.5;
        }
        var sharpness = enchantmentLevel(weapon, "sharpness");
        if (sharpness) {
            damage += (0.5 * sharpness + 0.5) * charge;
        }
        if (target.zombie || target.skeleton) {
            damage += 2.5 * enchantmentLevel(weapon, "smite") * charge;
        }
        if (smash) {
            damage += maceSmashBonus(player.fallDistance) + 0.5 * enchantmentLevel(weapon, "density") * player.fallDistance;
        }
        if (player.meleeHit(target, damage, "player")) {
            var extraKnockback = enchantmentLevel(weapon, "knockback") + (sprintHit ? 1 : 0);
            if (extraKnockback && target.applyKnockback) {
                target.applyKnockback(target.x - player.facing, extraKnockback * 0.5, 0.1);
                player.vx *= 0.6;
            }
            if (sprintHit) {
                player.sprinting = false;
                player.sprintAttackLock = true;
            }
            if (sweeping) {
                sweepAttack(target, weapon, charge, sharpness);
            }
            if (player.attributes.attackDamage !== itemAttackDamage(weapon) ||
                    player.attributes.attackSpeed !== player.attackSpeed(weapon)) {
                attributeSwapNoticeUntil = simulationTicks + 30;
            }
            var fireAspect = enchantmentLevel(weapon, "fire_aspect");
            if (fireAspect) {
                igniteEntity(target, fireAspect * 80);
            }
            if (critical || smash) {
                spawnCritParticles(target);
            }
            if (smash) {
                spawnMaceSmashParticles(target);
                maceSmashKnockback(target, player.fallDistance);
                player.fallDistance = 0;
                player.windFallStart = undefined;
                player.vy = 0;
                var windBurst = enchantmentLevel(weapon, "wind_burst");
                if (windBurst) {
                    var burstStrengths = [0, 1.2, 1.75, 2.2];
                    WindCharge.prototype.onHit.call({
                        x: player.x + player.w / 2,
                        y: player.y + player.h,
                        w: 0,
                        h: 0,
                        owner: null
                    }, {}, {strength: burstStrengths[min(3, windBurst)]});
                }
            }
            if (weapon && itemTypes[weapon.id].durability && itemTypes[weapon.id].tool) {
                wearTool(weapon, "main", itemTypes[weapon.id].tool === "sword" || itemTypes[weapon.id].tool === "mace" ? 1 : 2);
            }
            player.addExhaustion(0.1);
        }
        return true;
    };

    var showSleepNotice = function(message) {
        sleepNotice = message;
        sleepNoticeUntil = simulationTicks + 60;
    };
    var bedInfoAt = function(x, y) {
        var type = blockTypes[blockAt(x, y)];
        var state = blockStates[blockKey(x, y)];
        if (!type.bed || !state || !state.bedOffset) {
            return null;
        }
        var otherX = x + state.bedOffset;
        var otherType = blockTypes[blockAt(otherX, y)];
        var otherState = blockStates[blockKey(otherX, y)];
        if (!otherType.bed || otherType.name !== type.name || !otherState || otherState.bedOffset !== -state.bedOffset) {
            return null;
        }
        var footX = type.bedHead ? x : otherX;
        var headX = type.bedFoot ? x : otherX;
        return {footX: footX, headX: headX, y: y, name: type.name};
    };
    var findBedExit = function(bed) {
        var direction = bed.headX > bed.footX ? 1 : -1;
        var columns = [bed.footX - direction, bed.headX + direction, bed.footX, bed.headX,
            bed.footX - direction * 2, bed.headX + direction * 2];
        for (var i = 0; i < columns.length; i++) {
            for (var level = 0; level <= 1; level++) {
                var feet = (bed.y + 1 - level) * tileSize;
                var left = (columns[i] + 0.5) * tileSize - player.w / 2;
                var top = feet - player.h;
                if (areaIsClear(left, top, player.w, player.h, true) &&
                        !areaIsClear(left, feet + 0.001 * tileSize, player.w, 0.06 * tileSize, true)) {
                    return {x: left, y: top};
                }
            }
        }
        return {x: (bed.headX + 0.5) * tileSize - player.w / 2,
            y: (bed.y + 7 / 16) * tileSize - player.h};
    };
    var wakePlayer = function() {
        if (!sleepState) {
            return;
        }
        var bed = bedInfoAt(sleepState.headX, sleepState.y);
        if (bed) {
            var position = findBedExit(bed);
            player.x = position.x;
            player.y = position.y;
        }
        player.previousX = player.x;
        player.previousY = player.y;
        player.vx = 0;
        player.vy = 0;
        player.fallDistance = 0;
        sleepState = null;
        keys = {};
    };
    var sleepButtonBounds = function() {
        return {x: width / 2 - 75, y: height - 65, w: 150, h: 28};
    };
    var useBed = function(x, y) {
        var bed = bedInfoAt(x, y);
        if (!bed) {
            return false;
        }
        bedRespawn = {headX: bed.headX, footX: bed.footX, y: bed.y, name: bed.name};
        var dayTime = worldClock.ticks % 24000;
        if (dayTime < 12542 || dayTime > 23459) {
            showSleepNotice("You can sleep only at night");
            return true;
        }
        for (var i = 0; i < entities.length; i++) {
            var mob = entities[i];
            if (!mob.remove && mob.health > 0 && (mob.zombie || mob.hostile) &&
                    abs(mob.x + mob.w / 2 - (bed.headX + 0.5) * tileSize) <= 8 * tileSize &&
                    abs(mob.y + mob.h / 2 - (bed.y + 0.5) * tileSize) <= 5 * tileSize) {
                showSleepNotice("You may not rest now; monsters nearby");
                return true;
            }
        }
        sleepState = {headX: bed.headX, footX: bed.footX, y: bed.y, ticks: 0};
        player.x = (bed.headX + 0.5) * tileSize - player.w / 2;
        player.y = (bed.y + 7 / 16) * tileSize - player.h;
        player.previousX = player.x;
        player.previousY = player.y;
        player.vx = 0;
        player.vy = 0;
        player.fallDistance = 0;
        player.eating = false;
        player.stopShield();
        mining.held = false;
        resetMining();
        rightUseHeld = false;
        keys = {};
        return true;
    };
    var updateSleeping = function() {
        if (!sleepState) {
            return;
        }
        if (player.health <= 0 || !bedInfoAt(sleepState.headX, sleepState.y)) {
            wakePlayer();
            return;
        }
        sleepState.ticks++;
        if (sleepState.ticks >= 100) {
            worldClock.ticks += 24000 - worldClock.ticks % 24000;
            weather.raining = false;
            weather.remaining = 12000 + floor(random(168001));
            wakePlayer();
            updateSkyDarkness();
        }
    };
    var renderSleepOverlay = function() {
        if (sleepState) {
            noStroke();
            fill(0, 0, 0, min(190, sleepState.ticks * 2));
            rect(0, 0, width, height);
            var button = sleepButtonBounds();
            image(hudAssets.images.button, button.x, button.y, button.w, button.h);
            drawGuiText("Leave bed", width / 2, button.y + 9, 1, "center", 255, 255, 255, true);
        } else if (sleepNotice && simulationTicks < sleepNoticeUntil) {
            pixelFont.draw(sleepNotice, width / 2, height - 112, 1, "center", 255, 255, 255, true);
        }
    };

    var click = function(button) {
        if (!startupComplete) {
            return;
        }
        if (inputX() < 0 || inputY() < 0 || inputX() >= width || inputY() >= height) {
            return;
        }
        if (scene === "home") {
            if (button === LEFT) {
                worldMenuClick();
            }
            return;
        }
        if (player.health <= 0) {
            if (button === LEFT && millis() - player.deathTime >= 1000) {
                var deathButton = deathButtonAt(inputX(), inputY());
                if (deathButton === 0) {
                    respawnPlayer();
                } else if (deathButton === 1) {
                    openHome();
                }
            }
            return;
        }
        if (sleepState) {
            var leave = sleepButtonBounds();
            if (button === LEFT && inputX() >= leave.x && inputX() < leave.x + leave.w &&
                    inputY() >= leave.y && inputY() < leave.y + leave.h) {
                wakePlayer();
            }
            return;
        }
        if (inventoryOpen) {
            inventoryClick(button);
            return;
        }
        if (button === LEFT) {
            if (player.shieldHand) {
                return;
            }
            player.swingTicks = swingDuration;
            player.previousSwingTicks = swingDuration;
            var attacked = attackTarget();
            player.attackTicks = 0;
            player.previousAttackTicks = 0;
            mining.held = !attacked;
        } else if (button === RIGHT) {
            rightUseHeld = true;
            rightUseTicks = 0;
            var hit = targetedBlock();
            var targetId = hit ? blockAt(hit.x, hit.y) : 0;
            var heldStack = stackForHand("main");
            if (hit && blockTypes[targetId].bed && !player.sneaking && !livingBlocksTarget(hit) && useBed(hit.x, hit.y)) {
                rightUseHeld = false;
                return;
            }
            var animal = targetedLivingEntity();
            if (animal && animal.foodMatches) {
                if (heldStack && animal.feed(heldStack, "main") || offhand[0] && animal.feed(offhand[0], "off")) {
                    rightUseHeld = false;
                    return;
                }
            }
            if (animal && animal.sheep && heldStack && itemTypes[heldStack.id]) {
                var heldType = itemTypes[heldStack.id];
                if (heldType.tool === "shears" && !animal.sheared && !animal.baby) {
                    animal.sheared = true;
                    dropItem(animal.woolColor + "_wool", 1 + floor(random(3)), animal.x,
                        animal.y + animal.h * 0.4, 0, -0.1 * tileSize);
                    wearTool(heldStack, "main", 1);
                    rightUseHeld = false;
                    return;
                }
                if (heldType.dye && animal.woolColor !== heldType.dye) {
                    animal.woolColor = heldType.dye;
                    consumeHeldItem(heldStack, "main");
                    rightUseHeld = false;
                    return;
                }
            }
            var doorHit = clickedDoor(hit);
            if (hit && blockTypes[targetId].fenceGate && !player.sneaking) {
                var gateState = blockStates[blockKey(hit.x, hit.y)];
                setBlockState(hit.x, hit.y, {open: !(gateState && gateState.open)});
                rightUseHeld = false;
                return;
            }
            if (doorHit && !doorHit.open && !player.sneaking && toggleDoor(doorHit.x, doorHit.y)) {
                rightUseHeld = false;
                return;
            }
            if (heldStack && heldStack.id === "bucket" && useHand("main")) {
                return;
            }
            if (targetId === chestId && !player.sneaking) {
                var clickedChest = chestAt(hit.x, hit.y);
                var pairedX = hit.x + (clickedChest ? clickedChest.partner : 0);
                if (!chestBlocked(hit.x, hit.y) && (!clickedChest || !clickedChest.partner || !chestBlocked(pairedX, hit.y))) {
                    openChest = {x: hit.x, y: hit.y};
                    inventoryOpen = true;
                    player.eating = false;
                    mining.held = false;
                    resetMining();
                    keys = {};
                }
                rightUseHeld = false;
                return;
            }
            if (blockTypes[targetId].anvil && !player.sneaking) {
                openAnvil = {x: hit.x, y: hit.y, slots: [null, null]};
                inventoryOpen = true;
                rightUseHeld = false;
                player.eating = false;
                mining.held = false;
                resetMining();
                keys = {};
                return;
            }
            if (targetId === enchantingTableId && !player.sneaking) {
                openEnchanting = {x: hit.x, y: hit.y, slots: [null, null], offersKey: null, offers: []};
                inventoryOpen = true;
                rightUseHeld = false;
                player.eating = false;
                mining.held = false;
                resetMining();
                keys = {};
                return;
            }
            if (targetId === furnaceBlockId && !player.sneaking) {
                openFurnace = {x: hit.x, y: hit.y};
                inventoryOpen = true;
                rightUseHeld = false;
                player.eating = false;
                mining.held = false;
                resetMining();
                keys = {};
            } else if (targetId === 13 && !player.sneaking) {
                player.eating = false;
                craftingSize = 3;
                inventoryOpen = true;
                mining.held = false;
                resetMining();
                keys = {};
            } else if (!useHand("main") && !useHand("off") && doorHit && doorHit.open && !player.sneaking) {
                if (toggleDoor(doorHit.x, doorHit.y)) {
                    rightUseHeld = false;
                }
            }
        }
    };

    var release = function(button) {
        if (button === LEFT) {
            mining.held = false;
            resetMining();
        } else if (button === RIGHT && player) {
            if (player.bowStack) {
                releaseBow();
            }
            rightUseHeld = false;
            rightUseTicks = 0;
            player.eating = false;
            player.eatTicks = 0;
            player.stopShield();
        }
    };

    var inventoryLayout = function() {
        var chestCount = openChest ? chestHalves(openChest.x, openChest.y).length : 0;
        var panelHeight = chestCount ? (chestCount === 2 ? 222 : 168) : 166;
        var scale = min(2, min((width - 24) / 176, (height - 24) / panelHeight));
        if (settings.guiScale) {
            scale = min(scale, settings.guiScale);
        }
        if (scale >= 1) {
            scale = max(1, floor(scale));
        }
        return {
            scale: scale,
            x: floor((width - 176 * scale) / 2),
            y: floor((height - panelHeight * scale) / 2),
            height: panelHeight
        };
    };

    var furnaceSlots = [
        {x: 55, y: 16},
        {x: 55, y: 52},
        {x: 111, y: 30, size: 26}
    ];

    var furnaceAccepts = function(index, stack) {
        if (!stack) {
            return true;
        }
        return index === 0 || (index === 1 && furnaceFuelTime(stack) > 0);
    };

    var takeFurnaceOutput = function(furnace, button, shift) {
        var output = furnace.slots[2];
        if (!output) {
            return;
        }
        var original = output.count;
        if (shift) {
            output.count = addItem(output.id, output.count);
        } else if (!cursorStack || cursorStack.id === output.id) {
            var space = itemTypes[output.id].maxStack - (cursorStack ? cursorStack.count : 0);
            var amount = min(space, button === RIGHT ? ceil(output.count / 2) : output.count);
            if (amount > 0) {
                if (!cursorStack) {
                    cursorStack = makeStack(output.id, 0);
                }
                output.count -= amount;
                cursorStack.count += amount;
            }
        }
        if (output.count < original) {
            claimFurnaceExperience(furnace);
        }
        if (output.count === 0) {
            furnace.slots[2] = null;
        }
    };

    var shiftFurnaceStack = function(furnace, slot) {
        var stack = slot.slots[slot.index];
        if (slot.slots === furnace.slots) {
            stack.count = addItem(stack.id, stack.count, stack.damage, false, stack.enchantments, stack.repairCost, stack.customName);
        } else {
            var index = furnaceRecipe(stack) ? 0 : (furnaceFuelTime(stack) ? 1 : -1);
            if (index < 0) {
                transferInventoryStack(slot.slots, slot.index);
                return;
            }
            var target = furnace.slots[index];
            if (target && (target.id !== stack.id || itemTypes[stack.id].maxStack === 1)) {
                return;
            }
            var amount = min(stack.count, itemTypes[stack.id].maxStack - (target ? target.count : 0));
            if (amount > 0) {
                if (target) {
                    target.count += amount;
                } else {
                    furnace.slots[index] = makeStack(stack.id, amount, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
                }
                stack.count -= amount;
            }
        }
        if (stack.count === 0) {
            slot.slots[slot.index] = null;
        }
        syncFurnaceInput(furnace);
    };

    var inventorySlotAt = function(x, y) {
        var layout = inventoryLayout();
        var px = (x - layout.x) / layout.scale;
        var py = (y - layout.y) / layout.scale;
        var furnace = openedFurnaceData();
        var halves = openChest ? chestHalves(openChest.x, openChest.y) : [];
        var chestOffset = halves.length === 2 ? 54 : 0;
        if (halves.length && px >= 7 && px < 169 && py >= 17 && py < 17 + halves.length * 54) {
            var chestColumn = floor((px - 7) / 18);
            var chestRow = floor((py - 17) / 18);
            return {slots: halves[floor(chestRow / 3)].slots, index: chestRow % 3 * 9 + chestColumn,
                x: 7 + chestColumn * 18, y: 17 + chestRow * 18};
        }
        if (openAnvil) {
            var anvilPositions = [{x: 26, y: 46}, {x: 75, y: 46}, {x: 133, y: 46}];
            for (var anvilSlotIndex = 0; anvilSlotIndex < anvilPositions.length; anvilSlotIndex++) {
                var anvilPosition = anvilPositions[anvilSlotIndex];
                if (px >= anvilPosition.x && px < anvilPosition.x + 18 && py >= anvilPosition.y && py < anvilPosition.y + 18) {
                    return anvilSlotIndex === 2 ? {anvilOutput: true, x: anvilPosition.x, y: anvilPosition.y} :
                        {slots: openAnvil.slots, index: anvilSlotIndex, x: anvilPosition.x, y: anvilPosition.y};
                }
            }
        } else if (openEnchanting) {
            var enchantingPositions = [{x: 14, y: 46}, {x: 34, y: 46}];
            for (var enchantIndex = 0; enchantIndex < enchantingPositions.length; enchantIndex++) {
                var enchantPosition = enchantingPositions[enchantIndex];
                if (px >= enchantPosition.x && px < enchantPosition.x + 18 && py >= enchantPosition.y && py < enchantPosition.y + 18) {
                    return {slots: openEnchanting.slots, index: enchantIndex, x: enchantPosition.x, y: enchantPosition.y};
                }
            }
        } else if (furnace) {
            for (var index = 0; index < furnaceSlots.length; index++) {
                var position = furnaceSlots[index];
                var size = position.size || 18;
                if (px >= position.x && px < position.x + size && py >= position.y && py < position.y + size) {
                    return {slots: furnace.slots, index: index, x: position.x, y: position.y, size: size};
                }
            }
        } else if (!halves.length && craftingSize === 2) {
            if (px >= 8 && px < 26 && py >= 8 && py < 80) {
                return {
                    slots: armor,
                    index: floor((py - 8) / 18),
                    x: 8,
                    y: 8 + floor((py - 8) / 18) * 18
                };
            }
            if (px >= 77 && px < 95 && py >= 62 && py < 80) {
                return {
                    slots: offhand,
                    index: 0,
                    x: 77,
                    y: 62
                };
            }
        }
        var craftX = craftingSize === 2 ? 98 : 30;
        var craftY = craftingSize === 2 ? 18 : 17;
        var outputX = craftingSize === 2 ? 154 : 124;
        var outputY = craftingSize === 2 ? 28 : 35;
        if (!openAnvil && !openEnchanting && !furnace && !halves.length && px >= craftX && px < craftX + craftingSize * 18 && py >= craftY && py < craftY + craftingSize * 18) {
            var cx = floor((px - craftX) / 18);
            var cy = floor((py - craftY) / 18);
            return {
                slots: crafting,
                index: cy * craftingSize + cx,
                x: craftX + cx * 18,
                y: craftY + cy * 18
            };
        }
        if (!openAnvil && !openEnchanting && !furnace && !halves.length && px >= outputX && px < outputX + 18 && py >= outputY && py < outputY + 18) {
            return {
                output: true,
                x: outputX,
                y: outputY
            };
        }
        var inventoryLeft = halves.length ? 7 : 8;
        var inventoryTop = (halves.length ? 85 : 84) + chestOffset;
        var hotbarTop = (halves.length ? 143 : 142) + chestOffset;
        var column = floor((px - inventoryLeft) / 18);
        if (px < inventoryLeft || column < 0 || column >= 9) {
            return null;
        }
        if (py >= inventoryTop && py < inventoryTop + 54) {
            var row = floor((py - inventoryTop) / 18);
            return {
                slots: inventory,
                index: inventoryPage * inventoryPageSize + row * 9 + column,
                x: inventoryLeft + column * 18,
                y: inventoryTop + row * 18
            };
        }
        if (py >= hotbarTop && py < hotbarTop + 18) {
            return {
                slots: hotbar,
                index: column,
                x: inventoryLeft + column * 18,
                y: hotbarTop
            };
        }
        return null;
    };

    var ingredientMatches = function(ingredient, stack) {
        if (!ingredient) {
            return !stack;
        }
        if (Array.isArray(ingredient)) {
            for (var option = 0; option < ingredient.length; option++) {
                if (ingredientMatches(ingredient[option], stack)) {
                    return true;
                }
            }
            return false;
        }
        if (!stack) {
            return false;
        }
        return stack.id === ingredient;
    };

