var game = (function() {
    var tileSize = 32;
    var worldMinX = -32;
    var worldMaxX = 63;
    var generationMinX = -32;
    var generationMaxX = 63;
    var generationActive = true;
    var worldHeight = 384;
    var worldTopY = 319;
    var surfaceRow = worldTopY - 64;
    var generationColumn = -32;
    var maxTreeSpread = 6;
    var decorationColumn = generationMinX - maxTreeSpread;
    var plantColumn = -32;
    var worldSeed = floor(random(2147483647));
    var generationStarted = false;
    var tickRate = 20;
    var swingDuration = 5;
    var tickLength = 1000 / tickRate;
    var accumulator = 0;
    var previousTime = 0;
    var maxFrameTime = 100;
    var keys = {};
    var inputQueue = [];
    var bedRespawn = null;
    var sleepState = null;
    var sleepNotice = "";
    var sleepNoticeUntil = 0;
    var rightUseHeld = false;
    var rightUseTicks = 0;
    var inputPointer = null;
    var simulationTicks = 0;
    var inputX = function() {
        return inputPointer ? inputPointer.x : mouseX;
    };
    var inputY = function() {
        return inputPointer ? inputPointer.y : mouseY;
    };
    var debugVisible = false;
    var entities = [];
    var particles = [];
    var particleLimit = 512;
    var particleTextures = {};
    var chunkSize = 16;
    var subchunkSize = 16;
    var chunks = {};
    var chunkEdits = {};
    var sleepingEntities = {};
    var torchesByChunk = {};
    var chunkLoadRadius = 8;
    var chunkUnloadRadius = 10;
    var noisePermutation = null;
    var noiseOrigin = null;
    var biomeTypes = {
        plains: {name: "Plains", temperature: 0.8, downfall: 0.4, precipitation: true, grassColor: [145, 189, 89], surface: "grass_block", subsurface: "dirt"},
        desert: {name: "Desert", temperature: 2.0, downfall: 0, precipitation: false, grassColor: [191, 183, 85], surface: "sand", subsurface: "sandstone"},
        taiga: {name: "Taiga", temperature: 0.25, downfall: 0.8, precipitation: true, grassColor: [134, 183, 131], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.55, trees: ["spruce"]},
        snowy_plains: {name: "Snowy Plains", temperature: 0, downfall: 0.5, precipitation: true, grassColor: [128, 180, 151], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.79, trees: ["spruce"]},
        forest: {name: "Forest", temperature: 0.7, downfall: 0.8, precipitation: true, grassColor: [121, 192, 90], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.55, trees: ["oak", "birch", "oak", "azalea", "flowering_azalea"]},
        birch_forest: {name: "Birch Forest", temperature: 0.6, downfall: 0.6, precipitation: true, grassColor: [134, 183, 93], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.55, trees: ["birch"]},
        jungle: {name: "Jungle", temperature: 0.95, downfall: 0.9, precipitation: true, grassColor: [89, 201, 60], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.52, trees: ["jungle"]},
        savanna: {name: "Savanna", temperature: 1.2, downfall: 0, precipitation: false, grassColor: [191, 183, 85], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.72, trees: ["acacia", "acacia", "oak"]},
        dark_forest: {name: "Dark Forest", temperature: 0.7, downfall: 0.8, precipitation: true, grassColor: [102, 151, 78], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.49, trees: ["dark_oak", "dark_oak", "birch"]},
        cherry_grove: {name: "Cherry Grove", temperature: 0.5, downfall: 0.8, precipitation: true, grassColor: [151, 185, 103], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.61, trees: ["cherry"]},
        pale_garden: {name: "Pale Garden", temperature: 0.7, downfall: 0.8, precipitation: true, grassColor: [119, 130, 114], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.53, trees: ["pale_oak"]},
        mangrove_swamp: {name: "Mangrove Swamp", temperature: 0.8, downfall: 0.9, precipitation: true, grassColor: [100, 142, 71], surface: "grass_block", subsurface: "dirt", treeThreshold: 0.53, trees: ["mangrove"]}
    };
    var biomeOverrides = {};
    var precipitationHeightCache = {};
    var precipitationHeightCacheSize = 0;
    var weather = {
        raining: false,
        remaining: 12000,
        snowAccumulationHeight: 1,
        intensity: 0,
        previousIntensity: 0,
        splashes: []
    };
    var weatherAssets = {
        status: "idle",
        retryAt: 0,
        definitions: null,
        images: {},
        names: [],
        index: 0,
        row: 0,
        graphic: null
    };
    var skyAssets = {
        status: "idle",
        retryAt: 0,
        definitions: null,
        images: {},
        names: [],
        index: 0,
        graphic: null
    };
    var worldClock = {
        ticks: 6000,
        skyDarkness: 0
    };
    var defaultBiome = "plains";
    var biomeTextures = {};
    var tintVariants = {};
    var biomeTintCache = {};
    var biomeTintCacheSize = 0;
    var blockStates = {};
    var treeFadeLevels = {};
    var naturalTreeAt = function(x, y) {
        var state = blockStates[blockKey(x, y)];
        var type = blockTypes[blockAt(x, y)];
        if (type.bookshelf) {
            return "bookshelf";
        }
        if (state && state.naturalTree && (type.log || type.leaves)) {
            return state.naturalTree;
        }
        return null;
    };
    var blockEntities = {};
    var blockRevisions = {};
    var neighborQueue = [];
    var processingNeighbors = false;
    var neighborLimit = 1000;
    var world;
    var furnaceBlockId = 30;
    var furnaceCookTime = 200;
    var furnaceRecipes = {};
    var furnaceFuels = {
        coal: 1600,
        charcoal: 1600,
        oak_log: 300,
        oak_planks: 300,
        crafting_table: 300,
        stick: 100,
        wooden_pickaxe: 200,
        wooden_axe: 200,
        wooden_shovel: 200,
        wooden_hoe: 200,
        wooden_sword: 200
    };
    var furnacesByChunk = {};
    var openFurnace = null;
    var openChest = null;
    var openAnvil = null;
    var openEnchanting = null;
    var enchantingSeed = floor(random(2147483647));
    var chestsByChunk = {};
    var dropContainerContents = function(slots, x, y) {
        for (var i = 0; i < slots.length; i++) {
            var stack = slots[i];
            if (stack) {
                dropItem(stack.id, stack.count, (x + 0.375) * tileSize, (y + 0.35) * tileSize,
                    random(-0.04, 0.04) * tileSize, -0.14 * tileSize, undefined, stack.damage,
                    stack.enchantments, stack.repairCost, stack.customName);
            }
        }
    };
    var newChest = function() {
        var slots = [];
        for (var i = 0; i < 27; i++) {
            slots.push(null);
        }
        return {type: "chest", slots: slots, partner: 0, lid: 0};
    };
    var chestAt = function(x, y) {
        var data = blockEntities[blockKey(x, y)];
        return data && data.type === "chest" ? data : null;
    };
    var chestHalves = function(x, y) {
        var chest = chestAt(x, y);
        if (!chest) {
            return [];
        }
        var other = chest.partner && chestAt(x + chest.partner, y);
        if (other && other.partner === -chest.partner) {
            return chest.partner < 0 ? [other, chest] : [chest, other];
        }
        return [chest];
    };
    var updateChestBlock = function(x, y, oldId, id) {
        var key = blockKey(x, y);
        var chunk = floor(x / chunkSize);
        if (oldId === chestId) {
            var chest = chestAt(x, y);
            if (openChest && (openChest.x === x && openChest.y === y || chest &&
                    openChest.x === x + chest.partner && openChest.y === y)) {
                closeInventory();
            }
            if (chest) {
                var other = chest.partner && chestAt(x + chest.partner, y);
                if (other && other.partner === -chest.partner) {
                    other.partner = 0;
                }
                dropContainerContents(chest.slots, x, y);
            }
            if (chestsByChunk[chunk]) {
                delete chestsByChunk[chunk][key];
            }
        }
        if (id === chestId) {
            var placed = newChest();
            blockEntities[key] = placed;
            var bucket = chestsByChunk[chunk] || (chestsByChunk[chunk] = {});
            bucket[key] = {x: x, y: y};
            for (var direction = -1; direction <= 1; direction += 2) {
                var neighbor = chestAt(x + direction, y);
                if (neighbor && !neighbor.partner) {
                    placed.partner = direction;
                    neighbor.partner = -direction;
                    break;
                }
            }
        }
    };
    var chestBlocked = function(x, y) {
        var above = blockAt(x, y - 1);
        var type = blockTypes[above];
        return !!(type && type.solid && !type.glass && !type.leaves && !type.shapes && !type.stair &&
            !type.slab && !type.farmland && !type.door && !type.bed && !type.fence && !type.fenceGate);
    };
    var updateChests = function() {
        var chunksWithChests = Object.keys(chestsByChunk);
        for (var c = 0; c < chunksWithChests.length; c++) {
            var group = chestsByChunk[chunksWithChests[c]];
            var entries = Object.keys(group);
            for (var i = 0; i < entries.length; i++) {
                var position = group[entries[i]];
                var chest = chestAt(position.x, position.y);
                if (!chest) {
                    continue;
                }
                var active = openChest && openChest.y === position.y && (openChest.x === position.x ||
                    chest.partner && openChest.x === position.x + chest.partner);
                chest.lid = constrain((chest.lid || 0) + (active ? 0.1 : -0.1), 0, 1);
            }
        }
    };

    var furnaceRecipe = function(stack) {
        return stack && furnaceRecipes.hasOwnProperty(stack.id) ? furnaceRecipes[stack.id] : null;
    };

    var furnaceFuelTime = function(stack) {
        return stack && furnaceFuels.hasOwnProperty(stack.id) ? furnaceFuels[stack.id] : 0;
    };

    var newFurnace = function() {
        return {
            type: "furnace",
            slots: [null, null, null],
            burn: 0,
            fuelTime: 0,
            cook: 0,
            cookingId: null,
            recipesUsed: {}
        };
    };

    var validFurnaceData = function(data) {
        if (!data || data.type !== "furnace" || !Array.isArray(data.slots) || data.slots.length !== 3 ||
                !data.recipesUsed || typeof data.recipesUsed !== "object" || Array.isArray(data.recipesUsed)) {
            return false;
        }
        if (!(data.burn >= 0 && data.fuelTime >= data.burn && data.cook >= 0 && data.cook < furnaceCookTime) ||
                typeof data.burn !== "number" || typeof data.fuelTime !== "number" || typeof data.cook !== "number") {
            return false;
        }
        for (var i = 0; i < data.slots.length; i++) {
            var stack = data.slots[i];
            if (stack !== null && (!stack || !itemTypes.hasOwnProperty(stack.id) ||
                    stack.count !== floor(stack.count) || stack.count < 1 || stack.count > itemTypes[stack.id].maxStack)) {
                return false;
            }
        }
        if (!furnaceAccepts(1, data.slots[1])) {
            return false;
        }
        var resultStack = data.slots[2];
        if (resultStack && !Object.keys(furnaceRecipes).some(function(recipe) {
            return furnaceRecipes[recipe].result === resultStack.id;
        })) {
            return false;
        }
        var recipes = Object.keys(data.recipesUsed);
        for (var r = 0; r < recipes.length; r++) {
            var id = recipes[r];
            var count = data.recipesUsed[id];
            if (!furnaceRecipes.hasOwnProperty(id) || count !== floor(count) || count <= 0) {
                return false;
            }
        }
        return true;
    };

    var furnaceData = function(x, y) {
        return blockEntities[blockKey(x, y)] || null;
    };

    var blockEmission = function(id, x, y) {
        if (id === furnaceBlockId) {
            var furnace = furnaceData(x, y);
            return furnace && furnace.burn > 0 ? 13 : 0;
        }
        return blockTypes[id].lightLevel || 0;
    };

    var claimFurnaceExperience = function(furnace, x, y) {
        if (x === undefined) {
            x = player.x + player.w / 2;
            y = player.y + player.h - tileSize * 0.25;
        }
        var recipes = Object.keys(furnace.recipesUsed);
        for (var i = 0; i < recipes.length; i++) {
            var id = recipes[i];
            var earned = furnace.recipesUsed[id] * furnaceRecipes[id].experience;
            var whole = floor(earned);
            dropExperience(x, y, whole + (earned > whole && random(1) < earned - whole ? 1 : 0));
        }
        furnace.recipesUsed = {};
    };

    var updateFurnaceBlock = function(x, y, oldId, id) {
        var chunk = floor(x / chunkSize);
        var key = blockKey(x, y);
        if (oldId === furnaceBlockId) {
            var stored = furnaceData(x, y);
            if (stored) {
                dropContainerContents(stored.slots, x, y);
                claimFurnaceExperience(stored, (x + 0.5) * tileSize, (y + 0.5) * tileSize);
            }
            if (furnacesByChunk[chunk]) {
                delete furnacesByChunk[chunk][key];
                if (Object.keys(furnacesByChunk[chunk]).length === 0) {
                    delete furnacesByChunk[chunk];
                }
            }
            if (openFurnace && openFurnace.x === x && openFurnace.y === y) {
                closeInventory();
            }
        }
        if (id === furnaceBlockId) {
            if (!furnacesByChunk[chunk]) {
                furnacesByChunk[chunk] = {};
            }
            furnacesByChunk[chunk][key] = {x: x, y: y};
            blockEntities[key] = newFurnace();
        }
    };

    var consumeFurnaceItem = function(slots, index) {
        slots[index].count--;
        if (slots[index].count === 0) {
            slots[index] = null;
        }
    };

    var syncFurnaceInput = function(furnace) {
        var input = furnace.slots[0];
        var id = input && input.id;
        if (id !== furnace.cookingId) {
            furnace.cook = 0;
            furnace.cookingId = id;
        }
    };

    var tickFurnace = function(x, y, furnace) {
        var wasLit = furnace.burn > 0;
        if (wasLit) {
            furnace.burn--;
        }

        syncFurnaceInput(furnace);
        var slots = furnace.slots;
        var recipe = furnaceRecipe(slots[0]);
        var output = slots[2];
        var canSmelt = recipe && (!output || (output.id === recipe.result && output.count < itemTypes[recipe.result].maxStack));
        if (canSmelt && !furnace.burn) {
            var time = furnaceFuelTime(slots[1]);
            if (time) {
                var lavaFuel = slots[1].id === "lava_bucket";
                consumeFurnaceItem(slots, 1);
                if (lavaFuel) {
                    slots[1] = makeStack("bucket", 1);
                }
                furnace.fuelTime = time;
                furnace.burn = time;
            }
        }
        if (furnace.burn && canSmelt) {
            furnace.cook++;
            if (furnace.cook >= furnaceCookTime) {
                var id = slots[0].id;
                consumeFurnaceItem(slots, 0);
                if (output) {
                    output.count++;
                } else {
                    slots[2] = makeStack(recipe.result, 1);
                }
                furnace.recipesUsed[id] = (furnace.recipesUsed[id] || 0) + 1;
                furnace.cook = 0;
            }
        } else if (furnace.burn || !slots[0]) {
            furnace.cook = 0;
        } else {
            furnace.cook = max(0, furnace.cook - 2);
        }
        if (wasLit !== (furnace.burn > 0)) {
            invalidateLighting(x, x);
        }
    };

    var updateFurnaces = function() {
        var first = floor(worldMinX / chunkSize);
        var last = floor(worldMaxX / chunkSize);
        for (var chunk = first; chunk <= last; chunk++) {
            var positions = furnacesByChunk[chunk];
            if (!positions) {
                continue;
            }
            var keys = Object.keys(positions);
            for (var i = 0; i < keys.length; i++) {
                var position = positions[keys[i]];
                var furnace = blockEntities[keys[i]];
                if (furnace && (furnace.burn || furnace.cook || (furnace.slots[0] && furnace.slots[1]))) {
                    tickFurnace(position.x, position.y, furnace);
                }
            }
        }
    };

    var openedFurnaceData = function() {
        return openFurnace && furnaceData(openFurnace.x, openFurnace.y);
    };

    var waterSource = 33;
    var fallingWater = 41;
    var waterTickDelay = 5;
    var waterQueue = [];
    var waterQueueHead = 0;
    var pendingWater = {};
