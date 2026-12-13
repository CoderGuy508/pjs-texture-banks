    var worldMenu = {
        screen: "title",
        worlds: [],
        selected: -1,
        offset: 0,
        name: "New World",
        currentId: null,
        currentName: "",
        busy: false,
        error: "",
        lastSaveTick: 0,
        generating: false,
        loadingStage: "",
        loadingProgress: 0,
        loadingStarted: 0,
        loadingComplete: 0
    };

    var refreshWorlds = function() {
        worldMenu.busy = true;
        worldMenu.error = "";
        worldStorage.list(function(error, records) {
            worldMenu.busy = false;
            if (error) {
                worldMenu.error = error;
                return;
            }
            worldMenu.worlds = records || [];
            worldMenu.worlds.sort(function(a, b) {
                return b.updated - a.updated;
            });
            worldMenu.selected = worldMenu.worlds.length ? 0 : -1;
            worldMenu.offset = 0;
        });
    };

    var saveCurrentWorld = function(after) {
        if (!worldMenu.currentId || worldMenu.busy) {
            if (after) {
                after("World storage is busy.");
            }
            return;
        }
        worldMenu.busy = true;
        worldMenu.error = "";
        var record;
        try {
            record = {
                id: worldMenu.currentId,
                name: worldMenu.currentName,
                updated: Date.now(),
                snapshot: worldSnapshot()
            };
        } catch (error) {
            worldMenu.busy = false;
            worldMenu.lastSaveTick = simulationTicks;
            worldMenu.error = String(error);
            if (after) {
                after(worldMenu.error);
            }
            return;
        }
        worldStorage.write(record, function(error) {
            worldMenu.busy = false;
            worldMenu.lastSaveTick = simulationTicks;
            if (error) {
                worldMenu.error = error;
            }
            if (after) {
                after(error);
            }
        });
    };

    var loadSelectedWorld = function() {
        if (worldMenu.busy || worldMenu.selected < 0) {
            return;
        }
        var chosen = worldMenu.worlds[worldMenu.selected];
        worldMenu.generating = true;
        worldMenu.screen = "generating";
        worldMenu.loadingStage = "reading";
        worldMenu.loadingProgress = 0;
        worldMenu.loadingStarted = millis();
        worldMenu.loadingComplete = 0;
        worldMenu.busy = true;
        worldStorage.read(chosen.id, function(error, record) {
            worldMenu.busy = false;
            if (error || !record) {
                worldMenu.generating = false;
                worldMenu.screen = "worlds";
                worldMenu.error = error || "World could not be found.";
                return;
            }
            try {
                restoreWorld(record.snapshot);
                worldMenu.currentId = record.id;
                worldMenu.currentName = record.name;
                worldMenu.lastSaveTick = simulationTicks;
                worldMenu.error = "";
                worldMenu.loadingStage = "lighting";
            } catch (exception) {
                worldMenu.generating = false;
                worldMenu.screen = "worlds";
                worldMenu.error = "Could not load world: " + exception.message;
            }
        });
    };

    var createNewWorld = function() {
        if (worldMenu.busy) {
            return;
        }
        worldMenu.currentId = Date.now().toString(36) + "-" + floor(random(2147483647)).toString(36);
        worldMenu.currentName = worldMenu.name.replace(/^\s+|\s+$/g, "") || "New World";
        worldSeed = floor(random(2147483647));
        worldMinX = -32;
        worldMaxX = 63;
        generationMinX = -32;
        generationMaxX = 63;
        generationColumn = -32;
        decorationColumn = generationMinX - maxTreeSpread;
        plantColumn = -32;
        generationActive = true;
        generationStarted = false;
        chunks = {};
        chunkEdits = {};
        sleepingEntities = {};
        torchesByChunk = {};
        furnacesByChunk = {};
        chestsByChunk = {};
        blockStates = {};
        blockEntities = {};
        blockRevisions = {};
        biomeOverrides = {};
        entities = [];
        particles = [];
        neighborQueue = [];
        waterQueue = [];
        waterQueueHead = 0;
        pendingWater = {};
        lavaQueue = [];
        lavaQueueHead = 0;
        pendingLava = {};
        fireQueue = [];
        fireQueueHead = 0;
        scheduledFire = {};
        fallingBlockQueue = [];
        pendingFallingBlocks = {};
        noisePermutation = null;
        noiseOrigin = null;
        terrainSurfaceCache = {};
        terrainSurfaceCacheSize = 0;
        precipitationHeightCache = {};
        precipitationHeightCacheSize = 0;
        treeFadeLevels = {};
        bedRespawn = null;
        sleepState = null;
        simulationTicks = 0;
        windChargeCooldownUntil = 0;
        lastInventoryClick = 0;
        lastInventoryItem = null;
        lastInventorySlots = null;
        nextMiningTick = 0;
        mining.held = false;
        rightUseHeld = false;
        rightUseTicks = 0;
        resetMining();
        worldClock = {ticks: 6000, skyDarkness: 0};
        weather = {raining: false, remaining: 12000, snowAccumulationHeight: 1, intensity: 0, previousIntensity: 0, splashes: []};
        hotbar = [null, null, null, null, null, null, null, null, null];
        inventory = [];
        for (var i = 0; i < inventoryPageSize * inventoryPages; i++) {
            inventory.push(null);
        }
        armor = [null, null, null, null];
        offhand = [null];
        crafting = [null, null, null, null, null, null, null, null, null];
        craftingSize = 2;
        inventoryOpen = false;
        cursorStack = null;
        inventoryPage = 0;
        selectedSlot = 0;
        enchantingSeed = floor(random(2147483647));
        openChest = null;
        openFurnace = null;
        openAnvil = null;
        openEnchanting = null;
        lighting.sky = null;
        lighting.block = null;
        lighting.geometry = null;
        lighting.pending = null;
        lighting.minX = worldMinX;
        lighting.maxX = worldMaxX;
        lighting.dirty = true;
        for (var renderIndex = 0; renderIndex < worldRenderer.sections.length; renderIndex++) {
            worldRenderer.releaseSection(worldRenderer.sections[renderIndex]);
        }
        worldRenderer.sections = [];
        lighting.heldTorch = null;
        lightingRuns = null;
        camera.initialized = false;
        hasPlayed = false;
        worldMenu.generating = true;
        worldMenu.screen = "generating";
        worldMenu.loadingStage = "terrain";
        worldMenu.loadingProgress = 0;
        worldMenu.loadingStarted = millis();
        worldMenu.loadingComplete = 0;
        worldMenu.error = "";
    };

    var updateNewWorld = function() {
        if (!worldMenu.generating) {
            return;
        }
        if (worldMenu.loadingStage === "terrain") {
            var complete = createWorld();
            var columns = max(1, generationMaxX - generationMinX + 1);
            var terrain = constrain((generationColumn - generationMinX) / columns, 0, 1);
            var trees = constrain((decorationColumn - generationMinX + maxTreeSpread) / (columns + maxTreeSpread * 2), 0, 1);
            var plants = constrain((plantColumn - generationMinX) / columns, 0, 1);
            worldMenu.loadingProgress = max(worldMenu.loadingProgress, (terrain * 0.6 + trees * 0.25 + plants * 0.15) * 0.65);
            if (!complete) {
                return;
            }
            scheduleGeneratedWater(worldMinX, worldMaxX);
            player = new Player(6 * tileSize, (terrainSurface(6) - 3) * tileSize);
            entities.push(player);
            stockStartingInventory();
            hasPlayed = true;
            worldMenu.loadingStage = "saving";
            worldMenu.loadingProgress = max(worldMenu.loadingProgress, 0.66);
            saveCurrentWorld(function(error) {
                if (error) {
                    worldMenu.generating = false;
                    worldMenu.screen = "create";
                } else {
                    worldMenu.loadingStage = "lighting";
                }
            });
            return;
        }
        if (worldMenu.loadingStage === "reading" || worldMenu.loadingStage === "saving") {
            return;
        }
        if (worldMenu.loadingStage === "lighting") {
            updateLighting();
            var work = lighting.pending;
            var lightProgress = 0;
            if (work) {
                var span = max(1, work.maxX - work.minX + 1);
                lightProgress = constrain((work.column - work.minX) / span, 0, 1) * 0.55;
                if (work.column > work.maxX) {
                    var pending = max(1, work.skyQueue.length + work.blockQueue.length);
                    lightProgress = 0.55 + 0.4 * constrain((work.skyHead + work.blockHead) / pending, 0, 1);
                }
            } else if (lighting.sky && !lighting.dirty) {
                lightProgress = 1;
            }
            worldMenu.loadingProgress = max(worldMenu.loadingProgress, 0.68 + lightProgress * 0.32);
            if (lightProgress === 1) {
                worldMenu.loadingStage = "ready";
                worldMenu.loadingProgress = 1;
                worldMenu.loadingComplete = millis();
            }
            return;
        }
        if (worldMenu.loadingStage === "ready") {
            worldRenderer.warmSection();
            if (millis() - worldMenu.loadingStarted >= 1800 && millis() - worldMenu.loadingComplete >= 250) {
                worldMenu.generating = false;
                startGame();
            }
        }
    };

    var worldMenuButton = function(index, total) {
        var w = min(200, width - 40);
        var gap = 4;
        var buttonWidth = total > 1 ? (w - gap) / 2 : w;
        return {x: floor((width - w) / 2 + index * (buttonWidth + gap)), y: height - 55, w: buttonWidth, h: 20};
    };

    var withinMenuButton = function(button) {
        return inputX() >= button.x && inputX() < button.x + button.w && inputY() >= button.y && inputY() < button.y + button.h;
    };

    var drawWorldButton = function(button, label, enabled) {
        var hovered = enabled && mouseX >= button.x && mouseX < button.x + button.w && mouseY >= button.y && mouseY < button.y + button.h;
        var sprite = enabled ? hovered ? "button_highlighted" : "button" : "button_disabled";
        image(hudAssets.images[sprite], button.x, button.y, button.w, button.h);
        var shade = enabled ? 255 : 150;
        drawGuiText(label, button.x + button.w / 2, button.y + (button.h - 8) / 2, 1, "center", shade, shade, shade, true);
    };

    var worldMenuClick = function() {
        if (worldMenu.busy || worldMenu.generating) {
            return;
        }
        if (worldMenu.screen === "title") {
            if (withinMenuButton(settingsButton(0, 1, floor(height * 0.52 + 55)))) {
                menuState.open = true;
                menuState.parent = "title";
                menuState.page = "options";
            } else if (homeButtonHovered()) {
                worldMenu.screen = "worlds";
                refreshWorlds();
            }
            return;
        }
        if (worldMenu.screen === "worlds") {
            for (var i = 0; i < min(5, worldMenu.worlds.length - worldMenu.offset); i++) {
                var y = 70 + i * 38;
                if (inputX() >= 40 && inputX() < width - 40 && inputY() >= y && inputY() < y + 35) {
                    worldMenu.selected = i + worldMenu.offset;
                    return;
                }
            }
            if (inputY() >= height - 28 && inputY() < height - 8 && inputX() >= width / 2 - 100 && inputX() < width / 2 + 100) {
                worldMenu.screen = "title";
            } else if (inputY() >= 45 && inputY() < 65 && inputX() >= width - 80 && inputX() < width - 60) {
                worldMenu.offset = max(0, worldMenu.offset - 1);
            } else if (inputY() >= 45 && inputY() < 65 && inputX() >= width - 55 && inputX() < width - 35) {
                worldMenu.offset = min(max(0, worldMenu.worlds.length - 5), worldMenu.offset + 1);
            } else if (withinMenuButton(worldMenuButton(0, 2))) {
                loadSelectedWorld();
            } else if (withinMenuButton(worldMenuButton(1, 2))) {
                worldMenu.screen = "create";
            }
            return;
        }
        if (worldMenu.screen === "create") {
            if (withinMenuButton(worldMenuButton(0, 2))) {
                createNewWorld();
            } else if (withinMenuButton(worldMenuButton(1, 2))) {
                worldMenu.screen = "worlds";
                refreshWorlds();
            }
        }
    };

    var worldMenuKey = function(code, character) {
        if (worldMenu.busy || worldMenu.generating) {
            return;
        }
        if (code === 27) {
            if (worldMenu.screen === "create") {
                worldMenu.screen = "worlds";
                refreshWorlds();
            } else if (worldMenu.screen === "worlds") {
                worldMenu.screen = "title";
            } else if (worldMenu.currentId) {
                startGame();
            }
        } else if (worldMenu.screen === "worlds" && (code === 38 || code === 40)) {
            if (worldMenu.worlds.length) {
                worldMenu.selected = constrain(worldMenu.selected + (code === 38 ? -1 : 1), 0, worldMenu.worlds.length - 1);
                worldMenu.offset = constrain(worldMenu.offset, max(0, worldMenu.selected - 4), worldMenu.selected);
            }
        } else if (code === 13) {
            if (worldMenu.screen === "title") {
                worldMenu.screen = "worlds";
                refreshWorlds();
            } else if (worldMenu.screen === "worlds") {
                loadSelectedWorld();
            } else if (worldMenu.screen === "create") {
                createNewWorld();
            }
        } else if (worldMenu.screen === "create") {
            if (code === 8) {
                worldMenu.name = worldMenu.name.slice(0, -1);
            } else if (character && character.length === 1 && character >= " " && character <= "~" && worldMenu.name.length < 30) {
                worldMenu.name += character;
            }
        }
    };
