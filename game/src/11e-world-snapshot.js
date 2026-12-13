    var saveTypes = {
        Player: Player,
        Cow: Cow,
        Pig: Pig,
        Sheep: Sheep,
        Zombie: Zombie,
        Skeleton: Skeleton,
        Creeper: Creeper,
        ItemEntity: ItemEntity,
        ExperienceOrb: ExperienceOrb,
        FallingBlock: FallingBlock,
        PrimedTnt: PrimedTnt,
        Snowball: Snowball,
        Arrow: Arrow,
        WindCharge: WindCharge,
        StatusEffect: StatusEffect
    };

    var worldSnapshot = function() {
        var savedChunks = {};
        var chunkKeys = Object.keys(chunks);
        for (var chunkIndex = 0; chunkIndex < chunkKeys.length; chunkIndex++) {
            var chunkKey = chunkKeys[chunkIndex];
            var chunk = chunks[chunkKey];
            var savedChunk = {x: chunk.x, subchunks: {}};
            var sectionKeys = Object.keys(chunk.subchunks);
            for (var sectionIndex = 0; sectionIndex < sectionKeys.length; sectionIndex++) {
                var sectionKey = sectionKeys[sectionIndex];
                var section = chunk.subchunks[sectionKey];
                savedChunk.subchunks[sectionKey] = {
                    y: section.y,
                    blocks: section.blocks,
                    blockCount: section.blockCount,
                    randomTickCount: section.randomTickCount,
                    meshRevision: section.meshRevision,
                    enchantingTables: section.enchantingTables
                };
            }
            savedChunks[chunkKey] = savedChunk;
        }
        var state = {
            seed: worldSeed,
            minX: worldMinX,
            maxX: worldMaxX,
            generationMinX: generationMinX,
            generationMaxX: generationMaxX,
            generationActive: generationActive,
            generationStarted: generationStarted,
            generationColumn: generationColumn,
            decorationColumn: decorationColumn,
            plantColumn: plantColumn,
            chunks: savedChunks,
            chunkEdits: chunkEdits,
            sleepingEntities: sleepingEntities,
            torchesByChunk: torchesByChunk,
            furnacesByChunk: furnacesByChunk,
            chestsByChunk: chestsByChunk,
            blockStates: blockStates,
            blockEntities: blockEntities,
            blockRevisions: blockRevisions,
            biomeOverrides: biomeOverrides,
            entities: entities,
            player: player,
            hotbar: hotbar,
            inventory: inventory,
            armor: armor,
            offhand: offhand,
            crafting: crafting,
            craftingSize: craftingSize,
            inventoryOpen: inventoryOpen,
            openChest: openChest,
            openFurnace: openFurnace,
            openAnvil: openAnvil,
            openEnchanting: openEnchanting,
            cursorStack: cursorStack,
            inventoryPage: inventoryPage,
            selectedSlot: selectedSlot,
            enchantingSeed: enchantingSeed,
            worldClock: worldClock,
            weather: weather,
            bedRespawn: bedRespawn,
            sleepState: sleepState,
            simulationTicks: simulationTicks,
            windChargeCooldownUntil: windChargeCooldownUntil,
            savedMillis: millis(),
            neighborQueue: neighborQueue,
            waterQueue: waterQueue,
            waterQueueHead: waterQueueHead,
            pendingWater: pendingWater,
            lavaQueue: lavaQueue,
            lavaQueueHead: lavaQueueHead,
            pendingLava: pendingLava,
            fireQueue: fireQueue,
            fireQueueHead: fireQueueHead,
            scheduledFire: scheduledFire,
            fallingBlockQueue: fallingBlockQueue,
            pendingFallingBlocks: pendingFallingBlocks
        };
        var typed = [];
        var seen = new WeakSet();
        var queue = [entities, sleepingEntities, player, sleepState];
        var names = Object.keys(saveTypes);
        while (queue.length) {
            var value = queue.pop();
            if (!value || typeof value !== "object" || seen.has(value)) {
                continue;
            }
            seen.add(value);
            var matched = false;
            for (var i = 0; i < names.length; i++) {
                if (Object.getPrototypeOf(value) === saveTypes[names[i]].prototype) {
                    typed.push({value: value, type: names[i]});
                    matched = true;
                    break;
                }
            }
            if (!matched && (value instanceof Entity || value instanceof StatusEffect)) {
                throw new Error("Cannot save an unknown entity type.");
            }
            var keys = Object.keys(value);
            for (var j = 0; j < keys.length; j++) {
                if (value[keys[j]] && typeof value[keys[j]] === "object") {
                    queue.push(value[keys[j]]);
                }
            }
        }
        return {version: 1, state: state, typed: typed};
    };

    var restoreWorld = function(snapshot) {
        if (!snapshot || snapshot.version !== 1 || !snapshot.state || !snapshot.typed) {
            throw new Error("Unsupported or damaged world save.");
        }
        for (var i = 0; i < snapshot.typed.length; i++) {
            var entry = snapshot.typed[i];
            if (!saveTypes[entry.type]) {
                throw new Error("Unknown saved entity: " + entry.type);
            }
            Object.setPrototypeOf(entry.value, saveTypes[entry.type].prototype);
        }
        var data = snapshot.state;
        if (!(data.player instanceof Player) || !data.chunks || !data.entities || !data.inventory) {
            throw new Error("World save is missing required data.");
        }
        worldSeed = data.seed;
        worldMinX = data.minX;
        worldMaxX = data.maxX;
        generationMinX = data.generationMinX;
        generationMaxX = data.generationMaxX;
        generationActive = data.generationActive;
        generationStarted = data.generationStarted;
        generationColumn = data.generationColumn;
        decorationColumn = data.decorationColumn;
        plantColumn = data.plantColumn;
        chunks = data.chunks;
        chunkEdits = data.chunkEdits;
        sleepingEntities = data.sleepingEntities;
        torchesByChunk = data.torchesByChunk;
        furnacesByChunk = data.furnacesByChunk;
        chestsByChunk = data.chestsByChunk;
        blockStates = data.blockStates;
        blockEntities = data.blockEntities;
        blockRevisions = data.blockRevisions;
        biomeOverrides = data.biomeOverrides;
        entities = data.entities;
        player = data.player;
        hotbar = data.hotbar;
        inventory = data.inventory;
        armor = data.armor;
        offhand = data.offhand;
        crafting = data.crafting;
        craftingSize = data.craftingSize;
        cursorStack = data.cursorStack;
        inventoryPage = data.inventoryPage;
        selectedSlot = data.selectedSlot;
        enchantingSeed = data.enchantingSeed;
        worldClock = data.worldClock;
        weather = data.weather;
        bedRespawn = data.bedRespawn;
        sleepState = data.sleepState;
        simulationTicks = data.simulationTicks;
        windChargeCooldownUntil = data.windChargeCooldownUntil || 0;
        neighborQueue = data.neighborQueue;
        waterQueue = data.waterQueue;
        waterQueueHead = data.waterQueueHead;
        pendingWater = data.pendingWater;
        lavaQueue = data.lavaQueue;
        lavaQueueHead = data.lavaQueueHead;
        pendingLava = data.pendingLava;
        fireQueue = data.fireQueue;
        fireQueueHead = data.fireQueueHead;
        scheduledFire = data.scheduledFire;
        fallingBlockQueue = data.fallingBlockQueue;
        pendingFallingBlocks = data.pendingFallingBlocks;
        inventoryOpen = data.inventoryOpen;
        openChest = data.openChest;
        openFurnace = data.openFurnace;
        openAnvil = data.openAnvil;
        openEnchanting = data.openEnchanting;
        noisePermutation = null;
        noiseOrigin = null;
        terrainSurfaceCache = {};
        terrainSurfaceCacheSize = 0;
        precipitationHeightCache = {};
        precipitationHeightCacheSize = 0;
        treeFadeLevels = {};
        particles = [];
        var clockShift = typeof data.savedMillis === "number" ? millis() - data.savedMillis : 0;
        for (var entityIndex = 0; entityIndex < snapshot.typed.length; entityIndex++) {
            var savedEntity = snapshot.typed[entityIndex].value;
            if (savedEntity instanceof Entity) {
                if (savedEntity.hurtTime > 0) {
                    savedEntity.hurtTime += clockShift;
                }
                if (savedEntity.healthFlashUntil > 0) {
                    savedEntity.healthFlashUntil += clockShift;
                }
                if (savedEntity.deathTime > 0) {
                    savedEntity.deathTime += clockShift;
                }
            }
        }
        lastInventoryClick = 0;
        lastInventoryItem = null;
        lastInventorySlots = null;
        nextMiningTick = 0;
        mining.held = false;
        rightUseHeld = false;
        rightUseTicks = 0;
        resetMining();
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
        hasPlayed = true;
    };
