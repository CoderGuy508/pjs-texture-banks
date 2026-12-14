    var startGame = function() {
        if (!hasPlayed) {
            stockStartingInventory();
        }
        scene = "game";
        inputQueue = [];
        hasPlayed = true;
        keys = {};
        accumulator = 0;
        previousTime = 0;
    };

    var openHome = function(toTitle) {
        saveCurrentWorld(function(error) {
            if (error) {
                return;
            }
            scene = "home";
            worldMenu.screen = toTitle ? "title" : "worlds";
            inputQueue = [];
            rightUseHeld = false;
            rightUseTicks = 0;
            mining.held = false;
            resetMining();
            keys = {};
            accumulator = 0;
            previousTime = 0;
            if (!toTitle) {
                refreshWorlds();
            }
        });
    };

    var respawnPlayer = function() {
        var spawnX = bedRespawn ? bedRespawn.headX : 6;
        reloadSpawnChunks(spawnX);
        var respawnBed = bedRespawn ? bedInfoAt(bedRespawn.headX, bedRespawn.y) : null;
        if (respawnBed && respawnBed.name === bedRespawn.name && respawnBed.footX === bedRespawn.footX) {
            var bedPosition = findBedExit(respawnBed);
            player.x = bedPosition.x;
            player.y = bedPosition.y;
        } else {
            if (bedRespawn) {
                bedRespawn = null;
                showSleepNotice("Your bed is missing");
                reloadSpawnChunks(6);
            }
            player.x = 6 * tileSize;
            player.y = (terrainSurface(6) - 3) * tileSize;
        }
        sleepState = null;
        player.previousX = player.x;
        player.previousY = player.y;
        player.vx = 0;
        player.vy = 0;
        player.health = player.maxHealth;
        player.flashHealth = player.maxHealth;
        player.healthFlashUntil = 0;
        player.hurtTime = -10000;
        player.hurtFlashUntilTick = 0;
        player.hurtCooldown = 0;
        player.lastDamage = 0;
        player.projectileTarget = true;
        player.burnTicks = 0;
        player.statusEffects = {};
        player.absorptionHealth = 0;
        player.stopShield();
        player.lastShieldHand = null;
        player.lastShieldStack = null;
        player.shieldPose = 0;
        player.previousShieldPose = 0;
        player.shieldDisabledTicks = 0;
        player.shieldHitTicks = 0;
        player.food = 20;
        player.saturation = 5;
        player.air = 300;
        player.exhaustion = 0;
        player.foodTimer = 0;
        player.fallDistance = 0;
        player.xpLevel = 0;
        player.xpProgress = 0;
        player.xpPickupDelay = 0;
        player.totalExperience = 0;
        camera.initialized = false;
        keys = {};
        player.previousH = player.h;
        player.previousVx = 0;
        player.previousVy = 0;
        player.previousWalkPhase = player.walkPhase;
        player.renderYaw = 0;
        player.previousRenderYaw = 0;
        player.headYaw = 0;
        player.previousHeadYaw = 0;
        player.walkAmount = 0;
        player.previousWalkAmount = 0;
        player.swingTicks = 0;
        player.previousSwingTicks = 0;
        player.offSwingTicks = 0;
        player.previousOffSwingTicks = 0;
        player.attackTicks = 1000;
        player.previousAttackTicks = 1000;
        var heldOnRespawn = selectedStack();
        player.attackHeldItem = heldOnRespawn ? heldOnRespawn.id : null;
        player.onGround = false;
        accumulator = 0;
        previousTime = 0;
    };

    var deathGuiScale = function() {
        var scale = min(2, min(width / 220, height / 240));
        return scale >= 1 ? floor(scale) : scale;
    };

    var deathButtonBounds = function(index) {
        var unit = deathGuiScale();
        var buttonWidth = 200 * unit;
        return {
            x: floor((width - buttonWidth) / 2),
            y: floor(height / 4 + (72 + index * 24) * unit),
            w: buttonWidth,
            h: 20 * unit
        };
    };

    var deathButtonAt = function(x, y) {
        for (var i = 0; i < 2; i++) {
            var bounds = deathButtonBounds(i);
            if (x >= bounds.x && x < bounds.x + bounds.w && y >= bounds.y && y < bounds.y + bounds.h) {
                return i;
            }
        }
        return -1;
    };

    var renderDeathScreen = function() {
        noStroke();
        fill(45, 5, 5, 190);
        rect(0, 0, width, height);
        var unit = deathGuiScale();
        drawGuiText("You died!", width / 2, 60 * unit, 2 * unit, "center", 255, 255, 255, true);
        var message = "Player died";
        if (player.deathCause === "fall") {
            message = "Player hit the ground too hard";
        } else if (player.deathCause === "drowning") {
            message = "Player drowned";
        } else if (player.deathCause === "starvation") {
            message = "Player starved to death";
        }
        drawGuiText(message, width / 2, 85 * unit, unit, "center", 255, 255, 255, true);
        var score = "Score: " + player.deathScore;
        drawGuiText(score, width / 2, 100 * unit, unit, "center", 255, 255, 85, true);
        var enabled = millis() - player.deathTime >= 1000;
        for (var i = 0; i < 2; i++) {
            var button = deathButtonBounds(i);
            var hovered = enabled && deathButtonAt(mouseX, mouseY) === i;
            var buttonSprite = !enabled ? "button_disabled" : hovered ? "button_highlighted" : "button";
            image(hudAssets.images[buttonSprite], button.x, button.y, button.w, button.h);
            var shade = enabled ? 255 : 150;
            drawGuiText(i === 0 ? "Respawn" : "Title screen", width / 2, button.y + 6 * unit, unit, "center", shade, shade, shade, true);
        }
    };

    var renderWorldLoading = function() {
        background(30, 30, 30);
        noStroke();
        var progress = constrain(worldMenu.loadingProgress, 0, 1);
        var gridSize = 35;
        var cell = max(2, floor(min(width, height) / 115));
        var size = gridSize * cell;
        var left = floor((width - size) / 2);
        var top = floor(height * 0.48 - size / 2);
        drawGuiText(floor(progress * 100) + "%", width / 2, top - 23, 2, "center", 255, 255, 255, true);
        for (var row = 0; row < gridSize; row++) {
            for (var column = 0; column < gridSize; column++) {
                var dx = abs(column - 17);
                var dy = abs(row - 17);
                var distance = max(dx, dy) / 17;
                var variation = ((column * 19 + row * 29 + column * row * 3) % 23) / 115;
                var stage = progress * 1.8 - distance * 0.85 - variation;
                if (progress === 1) {
                    stage = 1;
                }
                if (stage < -0.08) {
                    fill(38, 38, 38);
                } else if (stage < 0.14) {
                    fill(80, 66, 95);
                } else if (stage < 0.34) {
                    fill(69, 107, 118);
                } else if (stage < 0.53) {
                    fill(94, 146, 112);
                } else if (stage < 0.78) {
                    fill(163, 180, 160);
                } else {
                    fill(230, 230, 230);
                }
                rect(left + column * cell, top + row * cell, cell, cell);
            }
        }
        var message = "Preparing spawn area...";
        if (worldMenu.loadingStage === "terrain") {
            message = "Generating world...";
        } else if (worldMenu.loadingStage === "saving") {
            message = "Saving world...";
        } else if (worldMenu.loadingStage === "lighting") {
            message = "Calculating light...";
        } else if (worldMenu.loadingStage === "reading") {
            message = "Loading world...";
        }
        drawGuiText(message, width / 2, top + size + 15, 1, "center", 220, 220, 220, true);
        prepareGalacticGlyphs();
        if (galacticGlyphs) {
            var words = ["earth", "grow", "light", "sphere", "enchant", "elemental", "water", "fire"];
            var phase = floor((millis() - worldMenu.loadingStarted) / 500);
            var phrase = words[phase % words.length] + " " + words[(phase + 3) % words.length] + " " + words[(phase + 6) % words.length];
            var cursor = floor((width - galacticWidth(phrase)) / 2);
            fill(136, 127, 157);
            for (var i = 0; i < phrase.length; i++) {
                var glyph = galacticGlyphs[phrase.charAt(i)];
                for (var j = 0; j < glyph.pixels.length; j++) {
                    var point = glyph.pixels[j];
                    rect(cursor + point[0], top + size + 34 + point[1], 1, 1);
                }
                cursor += glyph.advance;
            }
        }
    };

    var renderHome = function() {
        if (menuState.open && menuState.parent === "title") {
            renderSettings();
            return;
        }
        if (worldMenu.generating) {
            renderWorldLoading();
            return;
        }
        background(57, 40, 29);
        if (textures.dirt) {
            for (var y = 0; y < height; y += 32) {
                for (var x = 0; x < width; x += 32) {
                    image(textures.dirt, x, y, 32, 32);
                }
            }
        }
        noStroke();
        fill(0, 0, 0, 150);
        rect(0, 0, width, height);
        if (worldMenu.screen === "title") {
            buildLogo();
            if (logoState.image) {
                image(logoState.image, floor((width - logoState.width) / 2), floor(height * 0.20));
            }
            var button = homeButtonBounds();
            drawWorldButton(button, "Singleplayer", true);
            drawWorldButton(settingsButton(0, 1, floor(height * 0.52 + 55)), "Options...", true);
        } else if (worldMenu.screen === "worlds") {
            drawGuiText("Select World", width / 2, 25, 2, "center", 255, 255, 255, true);
            for (var i = 0; i < min(5, worldMenu.worlds.length - worldMenu.offset); i++) {
                var rowY = 70 + i * 38;
                fill(i + worldMenu.offset === worldMenu.selected ? 130 : 65);
                rect(40, rowY, width - 80, 35);
                fill(0, 0, 0, 180);
                rect(41, rowY + 1, width - 82, 33);
                drawGuiText(worldMenu.worlds[i + worldMenu.offset].name, 48, rowY + 7, 1, "left", 255, 255, 255, true);
                drawGuiText("Local world", 48, rowY + 20, 1, "left", 170, 170, 170, true);
            }
            drawWorldButton(worldMenuButton(0, 2), "Play Selected World", worldMenu.selected >= 0 && !worldMenu.busy);
            drawWorldButton(worldMenuButton(1, 2), "Create New World", !worldMenu.busy);
            drawWorldButton({x: floor(width / 2 - 100), y: height - 28, w: 200, h: 20}, "Cancel", !worldMenu.busy);
            if (worldMenu.worlds.length > 5) {
                drawWorldButton({x: width - 80, y: 45, w: 20, h: 20}, "^", worldMenu.offset > 0);
                drawWorldButton({x: width - 55, y: 45, w: 20, h: 20}, "v", worldMenu.offset + 5 < worldMenu.worlds.length);
            }
        } else if (worldMenu.screen === "create") {
            drawGuiText("Create New World", width / 2, 25, 2, "center", 255, 255, 255, true);
            drawGuiText("World Name", 55, 90, 1, "left", 210, 210, 210, true);
            fill(180);
            rect(54, 108, width - 108, 22);
            fill(0);
            rect(55, 109, width - 110, 20);
            drawGuiText(worldMenu.name + "_", 60, 115, 1, "left", 255, 255, 255, true);
            drawWorldButton(worldMenuButton(0, 2), "Create New World", !worldMenu.busy);
            drawWorldButton(worldMenuButton(1, 2), "Cancel", !worldMenu.busy);
        } else {
            drawGuiText("Creating world...", width / 2, height / 2, 2, "center", 255, 255, 255, true);
        }
        if (worldMenu.error) {
            drawGuiText(worldMenu.error.slice(0, 48), width / 2, height - 80, 1, "center", 255, 100, 100, true);
        } else if (worldMenu.busy) {
            drawGuiText("Saving...", width / 2, height - 80, 1, "center", 200, 200, 200, true);
        }
    };

    var loadingProgress = function(logoProgress, texturesPreloaded) {
        var readyBanks = 0;
        for (var i = 0; i < 26; i++) {
            if (textureBankStatus[i] === "ready") {
                readyBanks++;
            }
        }
        var banks = (readyBanks + (itemBank.status === "ready" ? 1 : 0)) / 27;
        var preparation = banks === 1 ? loading.index / max(1, loading.names.length) : 0;
        var hudProgress = hudAssets.ready ? 1 : (hudAssets.names.length ? hudAssets.index / hudAssets.names.length : 0);
        var skinProgress = skinAssets.ready ? 1 : (skinAssets.parts.length ? skinAssets.index / skinAssets.parts.length : 0);
        var skyProgress = skyAssets.index / 9;
        var weatherProgress = weatherAssets.index / max(1, weatherAssets.names.length);
        var animals = [cowAssets, pigAssets, sheepAssets];
        var animalProgress = 0;
        for (var animalIndex = 0; animalIndex < animals.length; animalIndex++) {
            var animal = animals[animalIndex];
            animalProgress += animal.status === "ready" ? 1 :
                animal.status === "building" ? 1 - animal.queue.length / max(1, animal.totalFaces) : 0;
        }
        var extras = (hudProgress + skinProgress + skyProgress + weatherProgress + animalProgress +
            (chestBank.status === "ready" ? 1 : 0) + (glintBank.status === "ready" ? 1 : 0) +
            (goldenAppleBank.status === "ready" ? 1 : 0)) / 10;
        var worldProgress = loading.ready ? 1 : 0;
        if (!loading.ready && generationStarted) {
            var columns = max(1, generationMaxX - generationMinX + 1);
            var terrainProgress = constrain((generationColumn - generationMinX) / columns, 0, 1);
            var treeProgress = constrain((decorationColumn - generationMinX + 2) / (columns + 4), 0, 1);
            var plantProgress = constrain((plantColumn - generationMinX) / columns, 0, 1);
            worldProgress = (terrainProgress + treeProgress + plantProgress) / 3;
        }
        var lightingProgress = lighting.sky && !lighting.pending && !lighting.dirty ? 1 : 0;
        var progress = banks * 0.24 + preparation * 0.42 + extras * 0.12 + logoProgress * 0.08 + worldProgress * 0.10 + lightingProgress * 0.04;
        if (!texturesPreloaded || !loading.ready || !lightingProgress || !logoState.image) {
            progress = min(progress, 0.99);
        }
        return constrain(progress, 0, 1);
    };

    var frame = function() {
        updateCowAssets();
        updatePigAssets();
        updateSheepAssets();
        updateCreeperAssets();
        if (!startupComplete) {
            if (!hasBankLoader()) {
                renderLoading(0, "Texture loader unavailable.");
                return;
            }
            diagnosticPhase = "preloading assets";
            var banksReady = updateTexturePreload();
            diagnosticPhase = "building logo";
            buildLogo();
            if (!loading.error) {
                diagnosticPhase = "preparing textures";
                loadTextures(4);
            }
            var texturesPreloaded = banksReady && loading.index === loading.names.length;
            if (texturesPreloaded && logoState.image && !loading.error) {
                diagnosticPhase = "generating terrain";
                prepareWorld();
                if (loading.ready) {
                    diagnosticPhase = "calculating light";
                    updateLighting();
                }
            }
            var lightingReady = lighting.sky && !lighting.pending && !lighting.dirty;
            startupComplete = texturesPreloaded && !!logoState.image && loading.ready && !!lightingReady;
            if (!startupComplete) {
                var failed = itemBank.status === "error" || chestBank.status === "error" ||
                    glintBank.status === "error" || goldenAppleBank.status === "error" ||
                    cowAssets.status === "error" || pigAssets.status === "error" || sheepAssets.status === "error" ||
                    hudAssets.status === "error" ||
                    skinAssets.status === "error" || weatherAssets.status === "error" ||
                    skyAssets.status === "error" || logoState.status === "error";
                for (var i = 0; i < 26 && !failed; i++) {
                    failed = textureBankStatus[i] === "error";
                }
                var message = "Loading textures from jsDelivr...";
                if (loading.error) {
                    message = loading.error;
                } else if (failed) {
                    message = "Texture download failed. Retrying...";
                } else if (loading.ready) {
                    message = "Calculating light...";
                } else if (generationStarted) {
                    message = "Generating world...";
                } else if (banksReady) {
                    message = "Preparing textures...";
                }
                var logoProgress = logoState.image ? 1 : (logoData ? logoState.index / logoData.length : 0);
                diagnosticPhase = "drawing loading screen";
                renderLoading(loadingProgress(logoProgress, texturesPreloaded), message);
                return;
            }
        }
        if (loading.index < loading.names.length && !loading.error) {
            diagnosticPhase = "loading textures";
            loadTextures(4);
        }
        if (worldMenu.generating) {
            updateNewWorld();
            if (worldMenu.generating || scene === "home") {
                renderHome();
                return;
            }
        }
        diagnosticPhase = "updating light";
        updateLighting();
        if (scene === "home") {
            previousTime = 0;
            accumulator = 0;
            if (worldRenderer.surface) {
                worldRenderer.warmSection();
            } else {
                worldRenderer.open();
            }
            renderHome();
            return;
        }
        var now = millis();
        if (previousTime === 0) {
            previousTime = now;
        }
        var renderElapsed = constrain(now - previousTime, 0, 250);
        var elapsed = min(renderElapsed, maxFrameTime);
        previousTime = now;
        if (!menuState.open) {
            accumulator += elapsed;
        } else {
            accumulator = 0;
        }
        while (accumulator >= tickLength && !worldMenu.busy && !menuState.open) {
            diagnosticPhase = "updating game simulation";
            simulation.tick();
            accumulator = max(0, accumulator - tickLength);
            if (scene === "home") {
                accumulator = 0;
                break;
            }
        }
        if (scene === "home") {
            renderHome();
            return;
        }
        diagnosticPhase = "drawing world view";
        render(player.health <= 0 || menuState.open ? 1 : accumulator / tickLength, menuState.open ? 0 : renderElapsed);
        if (inventoryOpen && player.health > 0) {
            diagnosticPhase = "drawing inventory";
            renderInventory();
        }
        if (player.health <= 0) {
            renderDeathScreen();
        }
        if (menuState.open) {
            renderSettings();
        }
        if (worldMenu.error) {
            drawGuiText(worldMenu.error.slice(0, 48), width / 2, 20, 1, "center", 255, 100, 100, true);
        }
    };

    world = {
        getBlock: blockAt,
        getLight: lightAt,
        getBiomeId: getBiomeId,
        setBiomeId: setBiomeId,
        getTemperature: temperatureAt,
        getPrecipitation: precipitationAt,
        getBiomeDefinition: function(id) {
            if (!biomeTypes.hasOwnProperty(id)) {
                return null;
            }
            return copyData(biomeTypes[id]);
        },
        setBlock: setBlock,
        placeBlock: placeBlock,
        breakBlock: breakBlock,
        getBlockState: getBlockState,
        setBlockState: setBlockState,
        getBlockEntity: getBlockEntity,
        setBlockEntity: setBlockEntity,
        getBlockType: function(id) {
            if (!blockTypes.hasOwnProperty(id)) {
                return null;
            }
            return copyData(blockTypes[id]);
        }
    };

    biomeTypes.plains.foliageColor = [119, 171, 47];
    biomeTypes.desert.foliageColor = [174, 164, 42];
    biomeTypes.taiga.foliageColor = [104, 164, 100];
    biomeTypes.snowy_plains.foliageColor = [96, 161, 123];

    var tintedTexture = function(source, color) {
        var name = "biome_tint_" + source + "_" + color.join("_");
        if (!tintVariants[name]) {
            tintVariants[name] = {
                source: source,
                color: color
            };
        }
        if (!textures[name]) {
            requestTexture(name);
        }
        return textures[name];
    };

    var handleKeyDown = function(code, character) {
            if (code === 114) {
                if (!keys[code] && scene !== "home") {
                    debugVisible = !debugVisible;
                }
                keys[code] = true;
                return;
            }
            if (scene === "home") {
                worldMenuKey(code, character);
                return;
            }
            if (player && player.health <= 0) {
                if (code === 13 && millis() - player.deathTime >= 1000) {
                    respawnPlayer();
                }
                return;
            }
            if (sleepState) {
                if (code === 27 || code === 32) {
                    wakePlayer();
                }
                return;
            }
            if (inventoryOpen) {
                if (openAnvil && openAnvil.nameFocus) {
                    if (code === 27 || code === 13) {
                        openAnvil.nameFocus = false;
                    } else if (code === 8) {
                        openAnvil.nameText = openAnvil.nameText.slice(0, -1);
                        openAnvil.nameEdited = true;
                    } else if (character && character.length === 1 && character >= " " && character <= "~" && openAnvil.nameText.length < 35) {
                        openAnvil.nameText += character;
                        openAnvil.nameEdited = true;
                    }
                    return;
                }
                if ((code === 69 || code === 27) && !keys[code]) {
                    closeInventory();
                    return;
                }
                var slot = inventorySlotAt(inputX(), inputY());
                var furnace = openedFurnaceData();
                var furnaceSlot = slot && furnace && slot.slots === furnace.slots;
                if (furnaceSlot && slot.index === 2 && code !== SHIFT) {
                    return;
                }
                if (slot && !slot.output && !slot.anvilOutput && slot.slots !== armor && code >= 49 && code <= 57) {
                    var hotbarIndex = code - 49;
                    var swapped = hotbar[hotbarIndex];
                    if (furnaceSlot && !furnaceAccepts(slot.index, swapped)) {
                        return;
                    }
                    hotbar[hotbarIndex] = slot.slots[slot.index];
                    slot.slots[slot.index] = swapped;
                } else if (slot && !slot.output && !slot.anvilOutput && code === 81 && slot.slots[slot.index]) {
                    var stack = slot.slots[slot.index];
                    dropInventoryStack(stack, keys[SHIFT] ? stack.count : 1);
                    if (stack.count === 0) {
                        slot.slots[slot.index] = null;
                    }
                } else if (slot && !slot.output && !slot.anvilOutput && slot.slots !== armor && code === 70) {
                    var other = offhand[0];
                    if (furnaceSlot && !furnaceAccepts(slot.index, other)) {
                        return;
                    }
                    offhand[0] = slot.slots[slot.index];
                    slot.slots[slot.index] = other;
                } else if (code === SHIFT) {
                    keys[SHIFT] = true;
                }
                if (furnaceSlot) {
                    syncFurnaceInput(furnace);
                }
                return;
            }
            if (code === 69 && !keys[code]) {
                craftingSize = 2;
                inventoryOpen = true;
                player.eating = false;
                mining.held = false;
                resetMining();
                keys = {};
                keys[code] = true;
                return;
            }
            if (code === 27 || code === 80) {
                openPause();
                return;
            }
            if (!keys[code]) {
                if (code >= 49 && code <= 57) {
                    selectedSlot = code - 49;
                } else if (code === 81) {
                    dropSelectedItem();
                } else if (code === 70) {
                    var held = hotbar[selectedSlot];
                    hotbar[selectedSlot] = offhand[0];
                    offhand[0] = held;
                }
            }
            keys[code] = true;
    };
    var simulation = {
        tick: function() {
            var actions = inputQueue;
            inputQueue = [];
            if (scene !== "home" && !inventoryOpen && !sleepState && player.health > 0) {
                for (var selectionIndex = 0; selectionIndex < actions.length; selectionIndex++) {
                    var selectionAction = actions[selectionIndex];
                    if (selectionAction.type === "click" && selectionAction.value === RIGHT ||
                            selectionAction.type === "down" && (selectionAction.value === 69 || selectionAction.value === 27)) {
                        break;
                    }
                    if (selectionAction.value >= 49 && selectionAction.value <= 57) {
                        if (selectionAction.type === "down") {
                            handleKeyDown(selectionAction.value);
                            actions[selectionIndex] = null;
                        } else if (selectionAction.type === "up") {
                            keys[selectionAction.value] = false;
                            actions[selectionIndex] = null;
                        }
                    }
                }
            }
            for (var i = 0; i < actions.length; i++) {
                var action = actions[i];
                if (!action) {
                    continue;
                }
                inputPointer = {
                    x: action.x,
                    y: action.y
                };
                if (action.type === "down") {
                    handleKeyDown(action.value, action.character);
                } else if (action.type === "up") {
                    keys[action.value] = false;
                } else if (action.type === "click") {
                    click(action.value);
                } else if (action.type === "release") {
                    release(action.value);
                }
                inputPointer = null;
                if (scene === "home" || menuState.open) {
                    inputQueue = [];
                    break;
                }
            }
            if (scene !== "home" && !menuState.open) {
                player.syncAttackHeldItem();
                updateWorldGeneration();
                diagnosticPhase = "updating water";
                updateWater();
                updateLava();
                update();
                updateSleeping();
                player.syncAttackHeldItem();
                updateSelectedItemName();
                if (player.health > 0) {
                    updateWeather();
                    worldClock.ticks++;
                    updateSkyDarkness();
                }
                simulationTicks++;
                if (worldMenu.currentId && simulationTicks - worldMenu.lastSaveTick >= 600 && !worldMenu.busy) {
                    saveCurrentWorld();
                }
            }
        }
    };

    var enqueueInput = function(type, value, character) {
        inputQueue.push({
            type: type,
            value: value,
            character: character,
            x: mouseX,
            y: mouseY
        });
    };

    var client = {
        click: function(button) {
            if (menuState.open) {
                if (button === LEFT) {
                    settingsClick();
                }
                return;
            }
            if (scene === "home" || !startupComplete) {
                click(button);
            } else {
                enqueueInput("click", button);
            }
        },
        release: function(button) {
            if (menuState.open) {
                return;
            }
            if (scene === "home" || !startupComplete) {
                release(button);
            } else {
                enqueueInput("release", button);
            }
        },
        keyDown: function(code, character) {
            if (menuState.open) {
                settingsKey(code);
                return;
            }
            if (scene === "home" || !startupComplete) {
                handleKeyDown(code, character);
            } else {
                enqueueInput("down", translateControl(code), character);
            }
        },
        keyUp: function(code) {
            if (menuState.open || scene === "home" || !startupComplete) {
                keys[code] = false;
            } else {
                enqueueInput("up", translateControl(code));
            }
        }
    };

    return {
        frame: frame,
        isDebug: function() {
            return debugVisible && scene !== "home";
        },
        showFps: function() {
            return settings.showFps;
        },
        click: client.click,
        release: client.release,
        time: {
            get: function() {
                return worldClock.ticks;
            },
            set: function(ticks) {
                if (typeof ticks === "number" && ticks >= 0 && ticks < Infinity) {
                    worldClock.ticks = floor(ticks);
                    updateSkyDarkness();
                }
            }
        },
        weather: {
            setSnowAccumulationHeight: function(layers) {
                if (typeof layers === "number" && isFinite(layers)) {
                    weather.snowAccumulationHeight = constrain(floor(layers), 0, 8);
                }
            },
            setRaining: function(raining) {
                weather.raining = !!raining;
                weather.remaining = weather.raining ? 12000 + floor(random(12001)) : 12000 + floor(random(168001));
            },
            isRaining: function() {
                return weather.raining;
            }
        },
        simulation: {
            getTick: function() {
                return simulationTicks;
            }
        },
        world: world,
        visuals: {
            getStatus: function() {
                return {active: !!worldRenderer.surface && !worldRenderer.gl.isContextLost() && !frameFailure,
                    error: frameFailure};
            }
        },
        mobs: {
            equipNearestZombie: function(id) {
                if (!player || !itemTypes.hasOwnProperty(id)) {
                    return false;
                }
                var nearest = null;
                var nearestDistance = Infinity;
                for (var i = 0; i < entities.length; i++) {
                    var mob = entities[i];
                    if (!mob.zombie || mob.remove || mob.health <= 0) {
                        continue;
                    }
                    var dx = mob.x - player.x;
                    var dy = mob.y - player.y;
                    var distance = dx * dx + dy * dy;
                    if (distance < nearestDistance) {
                        nearest = mob;
                        nearestDistance = distance;
                    }
                }
                if (!nearest) {
                    return false;
                }
                var type = itemTypes[id];
                nearest.dropEquipmentSlot(type.armorSlot ? type.armorIndex : "mainhand");
                return nearest.equip(id);
            }
        },
        survival: {
            damage: function(amount) {
                if (player) {
                    player.damage(amount);
                }
            },
            addEffect: function(type, duration, amplifier) {
                return player ? player.addStatusEffect(type, duration, amplifier) : false;
            },
            addExperience: function(amount) {
                if (player) {
                    player.addExperience(amount);
                }
            },
            getStatus: function() {
                if (!player) {
                    return null;
                }
                return {
                    health: player.health,
                    effects: copyData(player.statusEffects),
                    food: player.food,
                    saturation: player.saturation,
                    exhaustion: player.exhaustion,
                    level: player.xpLevel,
                    experience: player.xpProgress,
                    nextLevel: player.experienceToNextLevel()
                };
            }
        },
        keyDown: client.keyDown,
        keyUp: client.keyUp
    };
})();

var signatureImage = null;
var drawSignature = function() {
    if (!signatureImage) {
        var g = createGraphics(224, 224, P2D);
        g.background(0, 0, 0, 0);
        g.noStroke();
        g.fill(15, 15, 14);
        g.beginShape();
        g.vertex(54, 137);
        g.bezierVertex(43, 133, 38, 127, 39, 116);
        g.bezierVertex(40, 103, 50, 85, 65, 67);
        g.bezierVertex(81, 49, 99, 36, 115, 32);
        g.bezierVertex(129, 28, 141, 31, 147, 38);
        g.bezierVertex(153, 47, 146, 57, 135, 64);
        g.bezierVertex(143, 56, 148, 47, 144, 39);
        g.bezierVertex(137, 28, 121, 31, 109, 37);
        g.bezierVertex(94, 48, 83, 61, 73, 76);
        g.bezierVertex(61, 80, 49, 93, 44, 104);
        g.bezierVertex(36, 120, 40, 130, 54, 137);
        g.endShape(CLOSE);
        g.beginShape();
        g.vertex(126, 77);
        g.bezierVertex(108, 72, 92, 71, 78, 76);
        g.bezierVertex(58, 83, 47, 96, 46, 112);
        g.bezierVertex(45, 128, 54, 139, 70, 142);
        g.bezierVertex(80, 144, 89, 141, 94, 137);
        g.bezierVertex(84, 142, 73, 140, 67, 137);
        g.bezierVertex(55, 130, 53, 118, 57, 107);
        g.bezierVertex(62, 91, 77, 79, 91, 76);
        g.bezierVertex(103, 73, 114, 75, 126, 78);
        g.endShape(CLOSE);
        g.beginShape();
        g.vertex(137, 76);
        g.bezierVertex(124, 87, 112, 100, 105, 114);
        g.bezierVertex(98, 127, 93, 143, 97, 153);
        g.bezierVertex(101, 164, 114, 169, 129, 169);
        g.bezierVertex(143, 169, 154, 165, 160, 158);
        g.bezierVertex(154, 163, 144, 166, 131, 165);
        g.bezierVertex(119, 165, 111, 158, 109, 147);
        g.bezierVertex(107, 136, 112, 119, 118, 106);
        g.bezierVertex(122, 96, 130, 85, 137, 76);
        g.endShape(CLOSE);
        g.beginShape();
        g.vertex(110, 130);
        g.bezierVertex(125, 114, 142, 103, 156, 103);
        g.bezierVertex(167, 104, 175, 108, 184, 103);
        g.bezierVertex(177, 110, 171, 117, 165, 129);
        g.bezierVertex(169, 120, 171, 114, 166, 111);
        g.bezierVertex(154, 104, 132, 112, 110, 130);
        g.endShape(CLOSE);
        g.beginShape();
        g.vertex(135, 146);
        g.bezierVertex(149, 141, 167, 139, 180, 129);
        g.bezierVertex(174, 133, 173, 137, 172, 145);
        g.bezierVertex(169, 164, 161, 180, 149, 190);
        g.bezierVertex(138, 200, 122, 205, 109, 205);
        g.bezierVertex(92, 205, 80, 201, 79, 192);
        g.bezierVertex(77, 183, 83, 175, 94, 172);
        g.bezierVertex(109, 168, 124, 170, 134, 179);
        g.bezierVertex(122, 171, 108, 170, 96, 173);
        g.bezierVertex(86, 176, 81, 183, 81, 190);
        g.bezierVertex(82, 198, 93, 203, 108, 203);
        g.bezierVertex(121, 203, 134, 196, 144, 184);
        g.bezierVertex(155, 171, 161, 156, 163, 140);
        g.bezierVertex(153, 142, 143, 145, 135, 146);
        g.endShape(CLOSE);
        g.beginShape();
        g.vertex(195, 70);
        g.bezierVertex(201, 75, 202, 84, 198, 90);
        g.bezierVertex(200, 83, 199, 76, 195, 70);
        g.endShape(CLOSE);
        g.noFill();
        g.stroke(15, 15, 14);
        g.strokeWeight(0.8);
        g.bezier(130, 81, 144, 70, 160, 63, 174, 63);
        g.bezier(174, 63, 189, 62, 199, 69, 200, 79);
        g.bezier(200, 79, 202, 90, 192, 96, 180, 95);
        g.bezier(180, 95, 162, 95, 145, 85, 132, 81);
        g.strokeWeight(0.85);
        g.bezier(43, 144, 34, 143, 32, 152, 37, 160);
        g.bezier(37, 160, 45, 173, 59, 171, 71, 163);
        g.bezier(71, 163, 80, 158, 87, 151, 94, 142);
        signatureImage = g.get();
    }
    var size = min(48, width * 0.08);
    var x = width - size - 5;
    var y = height - size - 5;
    pushStyle();
    tint(255, 255, 255, 180);
    image(signatureImage, x, y, size, size);
    popStyle();
};

var fpsFrames = 0;
var fpsStart = 0;
