window.minecraftKhanStart = function(processing) {
    with (processing) {
var hasBankLoader;
var loadBankScript;
var fpsValue = 0;
var biomeBlendRadius = 2;
var frameFailure = null;
var pixelFont = (function() {
    var glyphs = {
        "!": "1/1/1/1/1/0/1/0",
        "\"": "101/101/000/000/000/000/000/000",
        "#": "01010/01010/11111/01010/11111/01010/01010/00000",
        "$": "00100/01111/10000/01110/00001/11110/00100/00000",
        "%": "10001/10010/00010/00100/01000/01001/10001/00000",
        "&": "00100/01010/00100/01101/10110/10010/01101/00000",
        "'": "1/1/0/0/0/0/0/0",
        "(": "001/010/100/100/100/010/001/000",
        ")": "100/010/001/001/001/010/100/000",
        "*": "101/010/101/000/000/000/000/000",
        "+": "00000/00100/00100/11111/00100/00100/00000/00000",
        ",": "0/0/0/0/0/0/1/1",
        "-": "00000/00000/00000/11111/00000/00000/00000/00000",
        ".": "0/0/0/0/0/0/1/0",
        "/": "00001/00010/00010/00100/01000/01000/10000/00000",
        "0": "01110/10001/10011/10101/11001/10001/01110/00000",
        "1": "00100/01100/00100/00100/00100/00100/11111/00000",
        "2": "01110/10001/00001/00110/01000/10001/11111/00000",
        "3": "01110/10001/00001/00110/00001/10001/01110/00000",
        "4": "00011/00101/01001/10001/11111/00001/00001/00000",
        "5": "11111/10000/11110/00001/00001/10001/01110/00000",
        "6": "00110/01000/10000/11110/10001/10001/01110/00000",
        "7": "11111/10001/00001/00010/00100/00100/00100/00000",
        "8": "01110/10001/10001/01110/10001/10001/01110/00000",
        "9": "01110/10001/10001/01111/00001/00010/01100/00000",
        ":": "0/0/1/0/0/0/1/0",
        ";": "0/0/1/0/0/0/1/1",
        "<": "0001/0010/0100/1000/0100/0010/0001/0000",
        "=": "00000/00000/11111/00000/00000/11111/00000/00000",
        ">": "1000/0100/0010/0001/0010/0100/1000/0000",
        "?": "01110/10001/00001/00010/00100/00000/00100/00000",
        "@": "000000/011110/100001/101101/101001/101111/100000/011110",
        "A": "01110/10001/11111/10001/10001/10001/10001/00000",
        "B": "11110/10001/11110/10001/10001/10001/11110/00000",
        "C": "01110/10001/10000/10000/10000/10001/01110/00000",
        "D": "11110/10001/10001/10001/10001/10001/11110/00000",
        "E": "11111/10000/11100/10000/10000/10000/11111/00000",
        "F": "11111/10000/11100/10000/10000/10000/10000/00000",
        "G": "01111/10000/10011/10001/10001/10001/01110/00000",
        "H": "10001/10001/11111/10001/10001/10001/10001/00000",
        "I": "111/010/010/010/010/010/111/000",
        "J": "00001/00001/00001/00001/00001/10001/01110/00000",
        "K": "10001/10010/11100/10010/10001/10001/10001/00000",
        "L": "10000/10000/10000/10000/10000/10000/11111/00000",
        "M": "10001/11011/10101/10001/10001/10001/10001/00000",
        "N": "10001/11001/10101/10011/10001/10001/10001/00000",
        "O": "01110/10001/10001/10001/10001/10001/01110/00000",
        "P": "11110/10001/11110/10000/10000/10000/10000/00000",
        "Q": "01110/10001/10001/10001/10001/10010/01101/00000",
        "R": "11110/10001/11110/10001/10001/10001/10001/00000",
        "S": "01111/10000/01110/00001/00001/10001/01110/00000",
        "T": "11111/00100/00100/00100/00100/00100/00100/00000",
        "U": "10001/10001/10001/10001/10001/10001/01110/00000",
        "V": "10001/10001/10001/10001/01010/01010/00100/00000",
        "W": "10001/10001/10001/10001/10101/11011/10001/00000",
        "X": "10001/01010/00100/01010/10001/10001/10001/00000",
        "Y": "10001/01010/00100/00100/00100/00100/00100/00000",
        "Z": "11111/00001/00010/00100/01000/10000/11111/00000",
        "[": "111/100/100/100/100/100/111/000",
        "\\": "10000/01000/01000/00100/00010/00010/00001/00000",
        "]": "111/001/001/001/001/001/111/000",
        "^": "00100/01010/10001/00000/00000/00000/00000/00000",
        "_": "00000/00000/00000/00000/00000/00000/00000/11111",
        "`": "10/01/00/00/00/00/00/00",
        "a": "00000/00000/01110/00001/01111/10001/01111/00000",
        "b": "10000/10000/10110/11001/10001/10001/11110/00000",
        "c": "00000/00000/01110/10001/10000/10001/01110/00000",
        "d": "00001/00001/01101/10011/10001/10001/01111/00000",
        "e": "00000/00000/01110/10001/11111/10000/01111/00000",
        "f": "0011/0100/1111/0100/0100/0100/0100/0000",
        "g": "00000/00000/01111/10001/10001/01111/00001/11110",
        "h": "10000/10000/10110/11001/10001/10001/10001/00000",
        "i": "1/0/1/1/1/1/1/0",
        "j": "00001/00000/00001/00001/00001/10001/10001/01110",
        "k": "1000/1000/1001/1010/1100/1010/1001/0000",
        "l": "10/10/10/10/10/10/01/00",
        "m": "00000/00000/11010/10101/10101/10001/10001/00000",
        "n": "00000/00000/11110/10001/10001/10001/10001/00000",
        "o": "00000/00000/01110/10001/10001/10001/01110/00000",
        "p": "00000/00000/10110/11001/10001/11110/10000/10000",
        "q": "00000/00000/01101/10011/10001/01111/00001/00001",
        "r": "00000/00000/10110/11001/10000/10000/10000/00000",
        "s": "00000/00000/01111/10000/01110/00001/11110/00000",
        "t": "010/010/111/010/010/010/001/000",
        "u": "00000/00000/10001/10001/10001/10001/01111/00000",
        "v": "00000/00000/10001/10001/10001/01010/00100/00000",
        "w": "00000/00000/10001/10001/10101/10101/01111/00000",
        "x": "00000/00000/10001/01010/00100/01010/10001/00000",
        "y": "00000/00000/10001/10001/10001/01111/00001/11110",
        "z": "00000/00000/11111/00010/00100/01000/11111/00000",
        "{": "001/010/010/100/010/010/001/000",
        "|": "1/1/1/1/1/1/1/0",
        "}": "100/010/010/001/010/010/100/000",
        "~": "011001/100110/000000/000000/000000/000000/000000/000000",
        " ": "000/000/000/000/000/000/000/000"
    };
    var patterns = {};
    var widths = {};
    var glyphRuns = {};
    var characters = Object.keys(glyphs);
    for (var i = 0; i < characters.length; i++) {
        var character = characters[i];
        patterns[character] = glyphs[character].split("/");
        widths[character] = patterns[character][0].length;
        glyphRuns[character] = [];
        for (var glyphRow = 0; glyphRow < patterns[character].length; glyphRow++) {
            var bits = patterns[character][glyphRow];
            var pos = 0;
            while (pos < bits.length) {
                var start = pos++;
                if (bits.charAt(start) === "1") {
                    while (bits.charAt(pos) === "1") {
                        pos++;
                    }
                    glyphRuns[character].push({x: start, y: glyphRow, width: pos - start});
                }
            }
        }
    }
    var draw = function(value, x, y, unit, alignment, r, g, b, shadow) {
        var content = String(value);
        var length = 0;
        for (var i = 0; i < content.length; i++) {
            length += (widths[content.charAt(i)] || widths["?"]) + 1;
        }
        length = max(0, length - 1) * unit;
        if (alignment === "center") {
            x -= length / 2;
        } else if (alignment === "right") {
            x -= length;
        }
        noStroke();
        for (var pass = shadow ? 0 : 1; pass < 2; pass++) {
            var offset = pass === 0 ? unit : 0;
            if (pass === 0) {
                fill(floor(r / 4), floor(g / 4), floor(b / 4));
            } else {
                fill(r, g, b);
            }
            var cursor = x;
            for (var index = 0; index < content.length; index++) {
                var letter = content.charAt(index);
                var runs = glyphRuns[letter] || glyphRuns["?"];
                var letterWidth = widths[letter] || widths["?"];
                for (var runIndex = 0; runIndex < runs.length; runIndex++) {
                    var run = runs[runIndex];
                    rect(cursor + run.x * unit + offset, y + run.y * unit + offset, run.width * unit, unit);
                }
                cursor += (letterWidth + 1) * unit;
            }
        }
    };
    return {draw: draw};
})();

var diagnosticPhase = "starting";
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
    var blockTypes = {
        0: {name: "air", solid: false, hardness: 0},
        1: {name: "grass_block", solid: true, hardness: 0.6, handHarvest: true, texture: "grass_block_side", topTexture: "grass_block_top", bottomTexture: "dirt"},
        2: {name: "dirt", solid: true, hardness: 0.5, handHarvest: true, texture: "dirt", topTexture: "dirt", bottomTexture: "dirt"},
        3: {name: "stone", solid: true, hardness: 1.5, handHarvest: false, texture: "stone", topTexture: "stone", bottomTexture: "stone"},
        4: {name: "deepslate", solid: true, hardness: 3, handHarvest: false, texture: "deepslate"},
        5: {name: "bedrock", solid: true, hardness: -1, handHarvest: false, texture: "bedrock"},
        6: {name: "coal_ore", solid: true, hardness: 3, handHarvest: false, texture: "coal_ore"},
        7: {name: "iron_ore", solid: true, hardness: 3, handHarvest: false, texture: "iron_ore"},
        8: {name: "deepslate_coal_ore", solid: true, hardness: 4.5, handHarvest: false, texture: "deepslate_coal_ore"},
        9: {name: "deepslate_iron_ore", solid: true, hardness: 4.5, handHarvest: false, texture: "deepslate_iron_ore"},
        10: {name: "oak_log", solid: true, hardness: 2, handHarvest: true, texture: "oak_log", topTexture: "oak_log_top", bottomTexture: "oak_log_top"},
        11: {name: "oak_leaves", solid: true, hardness: 0.2, handHarvest: true, texture: "oak_leaves"},
        12: {name: "oak_planks", solid: true, hardness: 2, handHarvest: true, texture: "oak_planks"},
        13: {name: "crafting_table", solid: true, hardness: 2.5, handHarvest: true, texture: "crafting_table_front", topTexture: "crafting_table_top", bottomTexture: "oak_planks"},
        14: {name: "granite", solid: true, hardness: 1.5, handHarvest: false, texture: "granite"},
        15: {name: "diorite", solid: true, hardness: 1.5, handHarvest: false, texture: "diorite"},
        16: {name: "andesite", solid: true, hardness: 1.5, handHarvest: false, texture: "andesite"},
        17: {name: "sand", falling: true, solid: true, hardness: 0.5, handHarvest: true, texture: "sand"},
        18: {name: "gravel", falling: true, solid: true, hardness: 0.6, handHarvest: true, texture: "gravel"},
        19: {name: "sandstone", solid: true, hardness: 0.8, handHarvest: false, texture: "sandstone", topTexture: "sandstone_top", bottomTexture: "sandstone_bottom"},
        20: {name: "cobblestone", solid: true, hardness: 2, handHarvest: false, texture: "cobblestone"},
        21: {name: "cobbled_deepslate", solid: true, hardness: 3.5, handHarvest: false, texture: "cobbled_deepslate"},
        22: {name: "short_grass", solid: false, replaceable: true, plant: true, hardness: 0, handHarvest: true, texture: "short_grass"},
        23: {name: "dandelion", solid: false, replaceable: true, plant: true, hardness: 0, handHarvest: true, texture: "dandelion"},
        24: {name: "poppy", solid: false, replaceable: true, plant: true, hardness: 0, handHarvest: true, texture: "poppy"},
        25: {name: "cornflower", solid: false, replaceable: true, plant: true, hardness: 0, handHarvest: true, texture: "cornflower"},
        26: {name: "azure_bluet", solid: false, replaceable: true, plant: true, hardness: 0, handHarvest: true, texture: "azure_bluet"},
        27: {name: "oxeye_daisy", solid: false, replaceable: true, plant: true, hardness: 0, handHarvest: true, texture: "oxeye_daisy"},
        29: {name: "torch", solid: false, torch: true, hardness: 0, handHarvest: true, texture: "torch", lightLevel: 14},
        30: {name: "furnace", solid: true, hardness: 3.5, handHarvest: false, texture: "furnace_front", sideTexture: "furnace_side", topTexture: "furnace_top", bottomTexture: "furnace_top"},
        31: {name: "tuff", solid: true, hardness: 1.5, handHarvest: false, texture: "tuff"},
        32: {name: "raw_iron_block", solid: true, hardness: 5, handHarvest: false, texture: "raw_iron_block"}
    };
    var waterType = {name: "water", solid: false, replaceable: true, hardness: -1};
    for (var waterId = waterSource; waterId <= fallingWater; waterId++) {
        blockTypes[waterId] = waterType;
    }
    var fireQueue = [];
    var fireQueueHead = 0;
    var scheduledFire = {};
    var scheduleFire = function(x, y) {
        var key = x + "," + y;
        if (!scheduledFire[key]) {
            var entry = {x: x, y: y, age: 0, due: simulationTicks + 30 + floor(random(10))};
            scheduledFire[key] = entry;
            fireQueue.push(entry);
        }
    };

    var isWater = function(id) {
        return id >= waterSource && id <= fallingWater;
    };

    var textureDefinitions = {};
    var textures = {};
    var assetHost = (function() {
        return this;
    }());
    var assetBase = "https://cdn.jsdelivr.net/gh/CoderGuy508/pjs-texture-banks@" +
        (assetHost.minecraftGameRevision || "main") + "/assets/";
    var sheepBankUrl = assetBase + "entities/sheep-bank.js";
    var pigBankUrl = assetBase + "entities/pig-bank.js";
    var cowBankUrl = assetBase + "entities/cow-bank.js";
    var textureBankUrl = assetBase + "blocks/";
    var itemBankUrl = assetBase + "items/item-bank.js";
    var textureBankStatus = {};
    var textureBankRetryAt = {};
    var loading = {
        names: [],
        queued: {},
        index: 0,
        ready: false,
        error: null
    };
    var startupComplete = false;
    var lighting = {
        sky: null,
        block: null,
        pending: null,
        dirty: true,
        minX: worldMinX,
        maxX: worldMaxX
    };
    var camera = {
        x: 0,
        y: 0,
        zoom: 1,
        angleX: 0,
        angleY: 0,
        followX: 0,
        followY: 0,
        lookX: 0,
        lookY: 0,
        initialized: false
    };
    var scene = "home";
    var hasPlayed = false;
    var cameraFollowHalfLife = 35;
    var cameraLookHalfLife = 115;
    var zoomSmoothing = 0.025;
    var blockReach = 4.5 * tileSize;
    var itemTypes = {
        dirt: {name: "Dirt", texture: "dirt", maxStack: 64, block: 2, sideColor: [87, 59, 39], topColor: [161, 116, 78]},
        grass_block: {name: "Grass Block", texture: "grass_block_side", maxStack: 64, block: 1},
        stone: {name: "Stone", texture: "stone", maxStack: 64, block: 3, sideColor: [80, 80, 80], topColor: [157, 157, 157]},
        oak_log: {name: "Oak Log", texture: "oak_log", maxStack: 64, block: 10, sideColor: [80, 58, 37], topColor: [150, 120, 83]},
        oak_planks: {name: "Oak Planks", texture: "oak_planks", maxStack: 64, block: 12},
        crafting_table: {name: "Crafting Table", texture: "crafting_table_front", maxStack: 64, block: 13},
        sand: {name: "Sand", texture: "sand", maxStack: 64, block: 17},
        gravel: {name: "Gravel", texture: "gravel", maxStack: 64, block: 18},
        sandstone: {name: "Sandstone", texture: "sandstone", maxStack: 64, block: 19},
        bucket: {name: "Bucket", texture: "bucket", maxStack: 16},
        water_bucket: {name: "Water Bucket", texture: "water_bucket", maxStack: 1},
        stick: {name: "Stick", texture: "stick", maxStack: 64},
        wooden_pickaxe: {name: "Wooden Pickaxe", texture: "wooden_pickaxe", maxStack: 1, tool: "pickaxe", speed: 2, durability: 59},
        wooden_axe: {name: "Wooden Axe", texture: "wooden_axe", maxStack: 1, tool: "axe", speed: 2, durability: 59},
        wooden_shovel: {name: "Wooden Shovel", texture: "wooden_shovel", maxStack: 1, tool: "shovel", speed: 2, durability: 59},
        wooden_hoe: {name: "Wooden Hoe", texture: "wooden_hoe", maxStack: 1, tool: "hoe", speed: 2, durability: 59},
        wooden_sword: {name: "Wooden Sword", texture: "wooden_sword", maxStack: 1, tool: "sword", speed: 2, durability: 59},
        cobblestone: {name: "Cobblestone", texture: "cobblestone", maxStack: 64, block: 20},
        coal: {name: "Coal", texture: "coal", maxStack: 64},
        charcoal: {name: "Charcoal", texture: "charcoal", maxStack: 64},
        furnace: {name: "Furnace", texture: "furnace_front", maxStack: 64, block: furnaceBlockId},
        torch: {name: "Torch", texture: "torch", maxStack: 64, block: 29},
        granite: {name: "Granite", texture: "granite", maxStack: 64, block: 14},
        diorite: {name: "Diorite", texture: "diorite", maxStack: 64, block: 15},
        andesite: {name: "Andesite", texture: "andesite", maxStack: 64, block: 16},
        deepslate: {name: "Deepslate", texture: "deepslate", maxStack: 64, block: 4},
        cobbled_deepslate: {name: "Cobbled Deepslate", texture: "cobbled_deepslate", maxStack: 64, block: 21},
        coal_ore: {name: "Coal Ore", texture: "coal_ore", maxStack: 64, block: 6},
        deepslate_coal_ore: {name: "Deepslate Coal Ore", texture: "deepslate_coal_ore", maxStack: 64, block: 8},
        raw_iron: {name: "Raw Iron", texture: "raw_iron", maxStack: 64},
        tuff: {name: "Tuff", texture: "tuff", maxStack: 64, block: 31},
        raw_iron_block: {name: "Block of Raw Iron", texture: "raw_iron_block", maxStack: 64, block: 32},
        iron_ingot: {name: "Iron Ingot", texture: "iron_ingot", maxStack: 64},
        iron_ore: {name: "Iron Ore", texture: "iron_ore", maxStack: 64, block: 7},
        deepslate_iron_ore: {name: "Deepslate Iron Ore", texture: "deepslate_iron_ore", maxStack: 64, block: 9},
        wheat_seeds: {name: "Wheat Seeds", texture: "wheat_seeds", maxStack: 64},
        wheat: {name: "Wheat", texture: "wheat", maxStack: 64},
        rotten_flesh: {name: "Rotten Flesh", texture: "rotten_flesh", maxStack: 64, food: 4, saturation: 0.1, eatDuration: 32,
            statusEffect: "hunger", effectChance: 0.8, effectDuration: 600},
        bread: {name: "Bread", texture: "bread", maxStack: 64, food: 5, saturation: 0.6, eatDuration: 32},
        apple: {name: "Apple", texture: "apple", maxStack: 64, food: 4, saturation: 0.3, eatDuration: 32},
        golden_apple: {name: "Golden Apple", texture: "golden_apple", maxStack: 64, food: 4, saturation: 1.2, eatDuration: 32, alwaysEdible: true, rarity: "rare"},
        enchanted_golden_apple: {name: "Enchanted Golden Apple", texture: "golden_apple", maxStack: 64, food: 4, saturation: 1.2, eatDuration: 32, alwaysEdible: true, rarity: "epic", glint: true},
        dandelion: {name: "Dandelion", texture: "dandelion", maxStack: 64, block: 23},
        poppy: {name: "Poppy", texture: "poppy", maxStack: 64, block: 24},
        cornflower: {name: "Cornflower", texture: "cornflower", maxStack: 64, block: 25},
        azure_bluet: {name: "Azure Bluet", texture: "azure_bluet", maxStack: 64, block: 26},
        oxeye_daisy: {name: "Oxeye Daisy", texture: "oxeye_daisy", maxStack: 64, block: 27},
        stone_pickaxe: {name: "Stone Pickaxe", texture: "stone_pickaxe", maxStack: 1, tool: "pickaxe", speed: 4, durability: 131, tier: 1},
        stone_axe: {name: "Stone Axe", texture: "stone_axe", maxStack: 1, tool: "axe", speed: 4, durability: 131, tier: 1},
        stone_shovel: {name: "Stone Shovel", texture: "stone_shovel", maxStack: 1, tool: "shovel", speed: 4, durability: 131, tier: 1},
        stone_hoe: {name: "Stone Hoe", texture: "stone_hoe", maxStack: 1, tool: "hoe", speed: 4, durability: 131, tier: 1},
        stone_sword: {name: "Stone Sword", texture: "stone_sword", maxStack: 1, tool: "sword", speed: 4, durability: 131, tier: 1}
    };
    var trees = {
        oak: {label: "Oak", foliage: true, height: 4, crown: [1, 2, 2, 2], apples: true},
        spruce: {label: "Spruce", foliage: [97, 153, 97], height: 6, crown: [0, 1, 1, 2, 1, 2], tallPair: true},
        birch: {label: "Birch", foliage: [128, 167, 85], height: 5, crown: [1, 1, 2, 2]},
        jungle: {label: "Jungle", foliage: true, height: 6, crown: [1, 2, 3, 2], tallPair: true, saplingChance: 0.025},
        acacia: {label: "Acacia", foliage: true, height: 5, crown: [0, 2, 4, 3], bends: true},
        dark_oak: {label: "Dark Oak", foliage: true, height: 5, crown: [1, 2, 3, 2, 2], pairRequired: true, apples: true},
        cherry: {label: "Cherry", height: 5, crown: [1, 2, 4, 3, 2], bends: true},
        pale_oak: {label: "Pale Oak", height: 6, crown: [1, 2, 3, 2, 2], pairRequired: true},
        mangrove: {label: "Mangrove", foliage: [146, 193, 80], height: 6, crown: [1, 2, 3, 3, 2], bends: true, plant: "mangrove_propagule", plantLabel: "Mangrove Propagule"},
        azalea: {label: "Azalea", height: 4, crown: [1, 2, 2, 1], plant: "azalea", plantTexture: "azalea_plant", oakWood: true},
        flowering_azalea: {label: "Flowering Azalea", height: 4, crown: [1, 2, 2, 1], plant: "flowering_azalea", plantTexture: "flowering_azalea_side", oakWood: true}
    };
    var treeNames = Object.keys(trees);
    var nextBlockId = fallingWater + 1;
    for (var treeIndex = 0; treeIndex < treeNames.length; treeIndex++) {
        var treeName = treeNames[treeIndex];
        var tree = trees[treeName];
        var logName = treeName + "_log";
        var leafName = treeName + "_leaves";
        var plankName = treeName + "_planks";
        var plantName = tree.plant || treeName + "_sapling";
        var plantTexture = tree.plantTexture || plantName;
        tree.plantItem = plantName;
        if (treeName === "oak" || tree.oakWood) {
            tree.log = 10;
            tree.planks = 12;
        } else {
            tree.log = nextBlockId++;
            tree.planks = nextBlockId++;
            blockTypes[tree.log] = {name: logName, solid: true, hardness: 2, handHarvest: true,
                texture: logName, topTexture: logName + "_top", bottomTexture: logName + "_top"};
            blockTypes[tree.planks] = {name: plankName, solid: true, hardness: 2, handHarvest: true, texture: plankName, wood: true};
            itemTypes[logName] = {name: tree.label + " Log", texture: logName, maxStack: 64, block: tree.log};
            itemTypes[plankName] = {name: tree.label + " Planks", texture: plankName, maxStack: 64, block: tree.planks};
            furnaceFuels[logName] = furnaceFuels.oak_log;
            furnaceFuels[plankName] = furnaceFuels.oak_planks;
        }
        blockTypes[tree.log].log = true;
        tree.leaves = treeName === "oak" ? 11 : nextBlockId++;
        blockTypes[tree.leaves] = {name: leafName, solid: true, hardness: 0.2, handHarvest: true, texture: leafName, leaves: tree};
        itemTypes[leafName] = {name: tree.label + " Leaves", texture: leafName, maxStack: 64, block: tree.leaves};
        tree.sapling = nextBlockId++;
        blockTypes[tree.sapling] = {name: plantName, solid: false, replaceable: true, plant: true, sapling: tree,
            hardness: 0, handHarvest: true, texture: plantTexture};
        itemTypes[plantName] = {name: tree.plantLabel || tree.label + (tree.oakWood ? "" : " Sapling"),
            texture: plantTexture, maxStack: 64, block: tree.sapling};
        furnaceFuels[plantName] = 100;
    }
    trees.mangrove.hanging = nextBlockId++;
    blockTypes[trees.mangrove.hanging] = {name: "mangrove_propagule", solid: false, replaceable: true,
        plant: true, hangingPropagule: true, hardness: 0, handHarvest: true, texture: "mangrove_propagule_hanging"};
    itemTypes.bone_meal = {name: "Bone Meal", texture: "bone_meal", maxStack: 64};

    var snowLayerIds = [0, 28];
    for (var snowLayers = 1; snowLayers <= 8; snowLayers++) {
        var snowId = snowLayers === 1 ? snowLayerIds[1] : nextBlockId++;
        snowLayerIds[snowLayers] = snowId;
        blockTypes[snowId] = {name: "snow", solid: snowLayers === 8, replaceable: snowLayers === 1,
            snowLayers: snowLayers, hardness: 0.1, handHarvest: false, texture: "snow",
            outline: [0, 16 - snowLayers * 2, 16, 16],
            shapes: snowLayers === 1 ? [] : [[0, 1 - (snowLayers - 1) / 8, 1, 1]]};
    }
    var snowBlockId = nextBlockId++;
    blockTypes[snowBlockId] = {name: "snow_block", solid: true, hardness: 0.2, handHarvest: false, texture: "snow"};
    itemTypes.snow = {name: "Snow", texture: "snow", maxStack: 64, block: snowLayerIds[1]};
    itemTypes.snow_block = {name: "Snow Block", texture: "snow", maxStack: 64, block: snowBlockId};
    itemTypes.snowball = {name: "Snowball", texture: "snowball", maxStack: 16};
    itemTypes.wind_charge = {name: "Wind Charge", texture: "wind_charge", maxStack: 64};
    itemTypes.bow = {name: "Bow", texture: "bow", maxStack: 1, durability: 384};
    itemTypes.arrow = {name: "Arrow", texture: "arrow", maxStack: 64};
    itemTypes.bone = {name: "Bone", texture: "bone", maxStack: 64};
    itemTypes.string = {name: "String", texture: "string", maxStack: 64};
    itemTypes.flint = {name: "Flint", texture: "flint", maxStack: 64};
    itemTypes.flint_and_steel = {name: "Flint and Steel", texture: "flint_and_steel", maxStack: 1, durability: 64};
    itemTypes.feather = {name: "Feather", texture: "feather", maxStack: 64};

    var stairMaterials = {
        "oak_planks": ["oak_planks","oak_planks","oak_planks",true],
        "spruce_planks": ["spruce_planks","spruce_planks","spruce_planks",true],
        "birch_planks": ["birch_planks","birch_planks","birch_planks",true],
        "jungle_planks": ["jungle_planks","jungle_planks","jungle_planks",true],
        "acacia_planks": ["acacia_planks","acacia_planks","acacia_planks",true],
        "dark_oak_planks": ["dark_oak_planks","dark_oak_planks","dark_oak_planks",true],
        "pale_oak_planks": ["pale_oak_planks","pale_oak_planks","pale_oak_planks",true],
        "crimson_planks": ["crimson_planks","crimson_planks","crimson_planks",true],
        "warped_planks": ["warped_planks","warped_planks","warped_planks",true],
        "mangrove_planks": ["mangrove_planks","mangrove_planks","mangrove_planks",true],
        "bamboo_planks": ["bamboo_planks","bamboo_planks","bamboo_planks",true],
        "cherry_planks": ["cherry_planks","cherry_planks","cherry_planks",true],
        "bamboo_mosaic": ["bamboo_mosaic","bamboo_mosaic","bamboo_mosaic",true],
        "cobblestone": ["cobblestone","cobblestone","cobblestone",false],
        "sandstone": ["sandstone","sandstone_top","sandstone_bottom",false],
        "chiseled_sandstone": ["chiseled_sandstone","sandstone_top","sandstone_top",false],
        "cut_sandstone": ["cut_sandstone","sandstone_top","sandstone_top",false],
        "nether_bricks": ["nether_bricks","nether_bricks","nether_bricks",false],
        "stone_bricks": ["stone_bricks","stone_bricks","stone_bricks",false],
        "bricks": ["bricks","bricks","bricks",false],
        "purpur_block": ["purpur_block","purpur_block","purpur_block",false],
        "purpur_pillar": ["purpur_pillar","purpur_pillar_top","purpur_pillar_top",false],
        "chiseled_quartz_block": ["chiseled_quartz_block","chiseled_quartz_block_top","chiseled_quartz_block_top",false],
        "quartz_block": ["quartz_block_side","quartz_block_top","quartz_block_top",false],
        "quartz_pillar": ["quartz_pillar","quartz_pillar_top","quartz_pillar_top",false],
        "red_sandstone": ["red_sandstone","red_sandstone_top","red_sandstone_bottom",false],
        "chiseled_red_sandstone": ["chiseled_red_sandstone","red_sandstone_top","red_sandstone_top",false],
        "cut_red_sandstone": ["cut_red_sandstone","red_sandstone_top","red_sandstone_top",false],
        "prismarine_bricks": ["prismarine_bricks","prismarine_bricks","prismarine_bricks",false],
        "prismarine": ["prismarine","prismarine","prismarine",false],
        "dark_prismarine": ["dark_prismarine","dark_prismarine","dark_prismarine",false],
        "polished_granite": ["polished_granite","polished_granite","polished_granite",false],
        "smooth_red_sandstone": ["red_sandstone_top","red_sandstone_top","red_sandstone_top",false],
        "mossy_stone_bricks": ["mossy_stone_bricks","mossy_stone_bricks","mossy_stone_bricks",false],
        "polished_diorite": ["polished_diorite","polished_diorite","polished_diorite",false],
        "mossy_cobblestone": ["mossy_cobblestone","mossy_cobblestone","mossy_cobblestone",false],
        "end_stone_bricks": ["end_stone_bricks","end_stone_bricks","end_stone_bricks",false],
        "stone": ["stone","stone","stone",false],
        "smooth_sandstone": ["sandstone_top","sandstone_top","sandstone_top",false],
        "smooth_quartz": ["quartz_block_bottom","quartz_block_bottom","quartz_block_bottom",false],
        "granite": ["granite","granite","granite",false],
        "andesite": ["andesite","andesite","andesite",false],
        "red_nether_bricks": ["red_nether_bricks","red_nether_bricks","red_nether_bricks",false],
        "polished_andesite": ["polished_andesite","polished_andesite","polished_andesite",false],
        "diorite": ["diorite","diorite","diorite",false],
        "blackstone": ["blackstone","blackstone_top","blackstone_top",false],
        "polished_blackstone_bricks": ["polished_blackstone_bricks","polished_blackstone_bricks","polished_blackstone_bricks",false],
        "polished_blackstone": ["polished_blackstone","polished_blackstone","polished_blackstone",false],
        "cobbled_deepslate": ["cobbled_deepslate","cobbled_deepslate","cobbled_deepslate",false],
        "polished_deepslate": ["polished_deepslate","polished_deepslate","polished_deepslate",false],
        "deepslate_tiles": ["deepslate_tiles","deepslate_tiles","deepslate_tiles",false],
        "deepslate_bricks": ["deepslate_bricks","deepslate_bricks","deepslate_bricks",false],
        "oxidized_cut_copper": ["oxidized_cut_copper","oxidized_cut_copper","oxidized_cut_copper",false],
        "weathered_cut_copper": ["weathered_cut_copper","weathered_cut_copper","weathered_cut_copper",false],
        "exposed_cut_copper": ["exposed_cut_copper","exposed_cut_copper","exposed_cut_copper",false],
        "cut_copper": ["cut_copper","cut_copper","cut_copper",false],
        "waxed_weathered_cut_copper": ["weathered_cut_copper","weathered_cut_copper","weathered_cut_copper",false],
        "waxed_exposed_cut_copper": ["exposed_cut_copper","exposed_cut_copper","exposed_cut_copper",false],
        "waxed_cut_copper": ["cut_copper","cut_copper","cut_copper",false],
        "waxed_oxidized_cut_copper": ["oxidized_cut_copper","oxidized_cut_copper","oxidized_cut_copper",false],
        "mud_bricks": ["mud_bricks","mud_bricks","mud_bricks",false],
        "tuff": ["tuff","tuff","tuff",false],
        "polished_tuff": ["polished_tuff","polished_tuff","polished_tuff",false],
        "tuff_bricks": ["tuff_bricks","tuff_bricks","tuff_bricks",false],
        "resin_bricks": ["resin_bricks","resin_bricks","resin_bricks",false]
    };
    var stairVariants = [
        ["oak_stairs",["oak_planks"],"oak_planks","oak_planks","oak_planks",true],
        ["spruce_stairs",["spruce_planks"],"spruce_planks","spruce_planks","spruce_planks",true],
        ["birch_stairs",["birch_planks"],"birch_planks","birch_planks","birch_planks",true],
        ["jungle_stairs",["jungle_planks"],"jungle_planks","jungle_planks","jungle_planks",true],
        ["acacia_stairs",["acacia_planks"],"acacia_planks","acacia_planks","acacia_planks",true],
        ["dark_oak_stairs",["dark_oak_planks"],"dark_oak_planks","dark_oak_planks","dark_oak_planks",true],
        ["pale_oak_stairs",["pale_oak_planks"],"pale_oak_planks","pale_oak_planks","pale_oak_planks",true],
        ["crimson_stairs",["crimson_planks"],"crimson_planks","crimson_planks","crimson_planks",true],
        ["warped_stairs",["warped_planks"],"warped_planks","warped_planks","warped_planks",true],
        ["mangrove_stairs",["mangrove_planks"],"mangrove_planks","mangrove_planks","mangrove_planks",true],
        ["bamboo_stairs",["bamboo_planks"],"bamboo_planks","bamboo_planks","bamboo_planks",true],
        ["cherry_stairs",["cherry_planks"],"cherry_planks","cherry_planks","cherry_planks",true],
        ["bamboo_mosaic_stairs",["bamboo_mosaic"],"bamboo_mosaic","bamboo_mosaic","bamboo_mosaic",true],
        ["cobblestone_stairs",["cobblestone"],"cobblestone","cobblestone","cobblestone",false],
        ["sandstone_stairs",["sandstone","chiseled_sandstone","cut_sandstone"],"sandstone","sandstone_top","sandstone_bottom",false],
        ["nether_brick_stairs",["nether_bricks"],"nether_bricks","nether_bricks","nether_bricks",false],
        ["stone_brick_stairs",["stone_bricks"],"stone_bricks","stone_bricks","stone_bricks",false],
        ["brick_stairs",["bricks"],"bricks","bricks","bricks",false],
        ["purpur_stairs",["purpur_block","purpur_pillar"],"purpur_block","purpur_block","purpur_block",false],
        ["quartz_stairs",["chiseled_quartz_block","quartz_block","quartz_pillar"],"quartz_block_side","quartz_block_top","quartz_block_top",false],
        ["red_sandstone_stairs",["red_sandstone","chiseled_red_sandstone","cut_red_sandstone"],"red_sandstone","red_sandstone_top","red_sandstone_bottom",false],
        ["prismarine_brick_stairs",["prismarine_bricks"],"prismarine_bricks","prismarine_bricks","prismarine_bricks",false],
        ["prismarine_stairs",["prismarine"],"prismarine","prismarine","prismarine",false],
        ["dark_prismarine_stairs",["dark_prismarine"],"dark_prismarine","dark_prismarine","dark_prismarine",false],
        ["polished_granite_stairs",["polished_granite"],"polished_granite","polished_granite","polished_granite",false],
        ["smooth_red_sandstone_stairs",["smooth_red_sandstone"],"red_sandstone_top","red_sandstone_top","red_sandstone_top",false],
        ["mossy_stone_brick_stairs",["mossy_stone_bricks"],"mossy_stone_bricks","mossy_stone_bricks","mossy_stone_bricks",false],
        ["polished_diorite_stairs",["polished_diorite"],"polished_diorite","polished_diorite","polished_diorite",false],
        ["mossy_cobblestone_stairs",["mossy_cobblestone"],"mossy_cobblestone","mossy_cobblestone","mossy_cobblestone",false],
        ["end_stone_brick_stairs",["end_stone_bricks"],"end_stone_bricks","end_stone_bricks","end_stone_bricks",false],
        ["stone_stairs",["stone"],"stone","stone","stone",false],
        ["smooth_sandstone_stairs",["smooth_sandstone"],"sandstone_top","sandstone_top","sandstone_top",false],
        ["smooth_quartz_stairs",["smooth_quartz"],"quartz_block_bottom","quartz_block_bottom","quartz_block_bottom",false],
        ["granite_stairs",["granite"],"granite","granite","granite",false],
        ["andesite_stairs",["andesite"],"andesite","andesite","andesite",false],
        ["red_nether_brick_stairs",["red_nether_bricks"],"red_nether_bricks","red_nether_bricks","red_nether_bricks",false],
        ["polished_andesite_stairs",["polished_andesite"],"polished_andesite","polished_andesite","polished_andesite",false],
        ["diorite_stairs",["diorite"],"diorite","diorite","diorite",false],
        ["blackstone_stairs",["blackstone"],"blackstone","blackstone_top","blackstone_top",false],
        ["polished_blackstone_brick_stairs",["polished_blackstone_bricks"],"polished_blackstone_bricks","polished_blackstone_bricks","polished_blackstone_bricks",false],
        ["polished_blackstone_stairs",["polished_blackstone"],"polished_blackstone","polished_blackstone","polished_blackstone",false],
        ["cobbled_deepslate_stairs",["cobbled_deepslate"],"cobbled_deepslate","cobbled_deepslate","cobbled_deepslate",false],
        ["polished_deepslate_stairs",["polished_deepslate"],"polished_deepslate","polished_deepslate","polished_deepslate",false],
        ["deepslate_tile_stairs",["deepslate_tiles"],"deepslate_tiles","deepslate_tiles","deepslate_tiles",false],
        ["deepslate_brick_stairs",["deepslate_bricks"],"deepslate_bricks","deepslate_bricks","deepslate_bricks",false],
        ["oxidized_cut_copper_stairs",["oxidized_cut_copper"],"oxidized_cut_copper","oxidized_cut_copper","oxidized_cut_copper",false],
        ["weathered_cut_copper_stairs",["weathered_cut_copper"],"weathered_cut_copper","weathered_cut_copper","weathered_cut_copper",false],
        ["exposed_cut_copper_stairs",["exposed_cut_copper"],"exposed_cut_copper","exposed_cut_copper","exposed_cut_copper",false],
        ["cut_copper_stairs",["cut_copper"],"cut_copper","cut_copper","cut_copper",false],
        ["waxed_weathered_cut_copper_stairs",["waxed_weathered_cut_copper"],"weathered_cut_copper","weathered_cut_copper","weathered_cut_copper",false],
        ["waxed_exposed_cut_copper_stairs",["waxed_exposed_cut_copper"],"exposed_cut_copper","exposed_cut_copper","exposed_cut_copper",false],
        ["waxed_cut_copper_stairs",["waxed_cut_copper"],"cut_copper","cut_copper","cut_copper",false],
        ["waxed_oxidized_cut_copper_stairs",["waxed_oxidized_cut_copper"],"oxidized_cut_copper","oxidized_cut_copper","oxidized_cut_copper",false],
        ["mud_brick_stairs",["mud_bricks"],"mud_bricks","mud_bricks","mud_bricks",false],
        ["tuff_stairs",["tuff"],"tuff","tuff","tuff",false],
        ["polished_tuff_stairs",["polished_tuff"],"polished_tuff","polished_tuff","polished_tuff",false],
        ["tuff_brick_stairs",["tuff_bricks"],"tuff_bricks","tuff_bricks","tuff_bricks",false],
        ["resin_brick_stairs",["resin_bricks"],"resin_bricks","resin_bricks","resin_bricks",false]
    ];
    var stairIconTextures = {};
    var stairFrontImages = {};

    var stairLabel = function(id) {
        return id.replace(/(^|_)([a-z])/g, function(match, separator, letter) {
            return (separator ? " " : "") + letter.toUpperCase();
        });
    };
    var materialNames = Object.keys(stairMaterials);
    for (var stairMaterialIndex = 0; stairMaterialIndex < materialNames.length; stairMaterialIndex++) {
        var stairMaterial = materialNames[stairMaterialIndex];
        if (!itemTypes[stairMaterial]) {
            var materialInfo = stairMaterials[stairMaterial];
            var materialBlock = nextBlockId++;
            blockTypes[materialBlock] = {name: stairMaterial, solid: true, hardness: 2, handHarvest: materialInfo[3],
                texture: materialInfo[0], topTexture: materialInfo[1], bottomTexture: materialInfo[2],
                mineTool: materialInfo[3] ? "axe" : "pickaxe", drop: stairMaterial};
            itemTypes[stairMaterial] = {name: stairLabel(stairMaterial), texture: materialInfo[0], maxStack: 64, block: materialBlock};
            if (materialInfo[3]) {
                furnaceFuels[stairMaterial] = 300;
            }
        }
    }
    for (var stairIndex = 0; stairIndex < stairVariants.length; stairIndex++) {
        var variant = stairVariants[stairIndex];
        var stairName = variant[0];
        var stairId = nextBlockId++;
        var base = blockTypes[itemTypes[variant[1][0]].block];
        blockTypes[stairId] = {name: stairName, solid: true, stair: true, hardness: base.hardness,
            handHarvest: variant[5], texture: variant[2], topTexture: variant[3], bottomTexture: variant[4],
            mineTool: variant[5] ? "axe" : "pickaxe", drop: stairName};
        itemTypes[stairName] = {name: stairLabel(stairName), texture: stairName, maxStack: 64, block: stairId};
        stairIconTextures[stairName] = variant[2];
        if (variant[5]) {
            furnaceFuels[stairName] = 300;
        }
    }

    var slabIconTextures = {};
    var slabFrontImages = {};
    var slabVariants = [];
    for (var slabIndex = 0; slabIndex < stairVariants.length; slabIndex++) {
        var slabVariant = stairVariants[slabIndex];
        var slabName = slabVariant[0].replace(/_stairs$/, "_slab");
        if (itemTypes[slabName]) {
            continue;
        }
        var slabId = nextBlockId++;
        var slabBase = blockTypes[itemTypes[slabVariant[1][0]].block];
        blockTypes[slabId] = {name: slabName, solid: true, slab: true, shapes: [],
            hardness: slabBase.hardness, handHarvest: slabVariant[5], texture: slabVariant[2],
            topTexture: slabVariant[3], bottomTexture: slabVariant[4],
            mineTool: slabVariant[5] ? "axe" : "pickaxe", drop: slabName};
        itemTypes[slabName] = {name: stairLabel(slabName), texture: slabName, maxStack: 64, block: slabId};
        slabIconTextures[slabName] = slabVariant[2];
        slabVariants.push({name: slabName, material: slabVariant[1][0]});
        if (slabVariant[5]) {
            furnaceFuels[slabName] = 150;
        }
    }

    var stairProfiles = [];
    for (var profileIndex = 0; profileIndex < 4; profileIndex++) {
        var reversed = profileIndex % 2 === 1;
        var upsideDown = profileIndex >= 2;
        var lowerStart = upsideDown ? 0 : 8;
        var higherStart = upsideDown ? 8 : 0;
        var sideStart = reversed ? 0 : 8;
        var profileBoxes = [[0, lowerStart, 16, lowerStart + 8], [sideStart, higherStart, sideStart + 8, higherStart + 8]];
        var corners = [[0, 8], [8, 8], [8, 0], [16, 0], [16, 16], [0, 16]];
        for (var cornerIndex = 0; cornerIndex < corners.length; cornerIndex++) {
            var corner = corners[cornerIndex];
            corner[0] = reversed ? 16 - corner[0] : corner[0];
            corner[1] = upsideDown ? 16 - corner[1] : corner[1];
        }
        stairProfiles.push({
            index: profileIndex,
            boxes: profileBoxes,
            shapes: [[0, lowerStart / 16, 1, (lowerStart + 8) / 16],
                [sideStart / 16, higherStart / 16, (sideStart + 8) / 16, (higherStart + 8) / 16]],
            corners: corners,
            winding: reversed === upsideDown ? 1 : -1
        });
    }

    var dryFarmland = nextBlockId++;
    var wetFarmland = nextBlockId++;
    for (var soilId = dryFarmland; soilId <= wetFarmland; soilId++) {
        blockTypes[soilId] = {
            name: "farmland", texture: "dirt", topTexture: soilId === dryFarmland ? "farmland" : "farmland_moist",
            farmland: true, solid: true, hardness: 0.6, handHarvest: true, drop: "dirt",
            shapes: [[0, 1 / 16, 1, 1]], outline: [0, 1, 16, 16]
        };
    }
    var wheatStart = nextBlockId;
    for (var wheatAge = 0; wheatAge <= 7; wheatAge++) {
        blockTypes[nextBlockId++] = {
            name: "wheat", texture: "wheat_stage" + wheatAge, cropAge: wheatAge,
            plant: true, solid: false, hardness: 0, handHarvest: true
        };
    }

    var toolMaterials = {
        copper: {label: "Copper", speed: 5, durability: 190, tier: 1},
        iron: {label: "Iron", speed: 6, durability: 250, tier: 2},
        golden: {label: "Golden", speed: 12, durability: 32, tier: 0},
        diamond: {label: "Diamond", speed: 8, durability: 1561, tier: 3},
        netherite: {label: "Netherite", speed: 9, durability: 2031, tier: 4}
    };
    var toolKinds = ["pickaxe", "axe", "shovel", "hoe", "sword"];
    var toolMaterialNames = Object.keys(toolMaterials);
    for (var materialIndex = 0; materialIndex < toolMaterialNames.length; materialIndex++) {
        var materialName = toolMaterialNames[materialIndex];
        var material = toolMaterials[materialName];
        for (var toolIndex = 0; toolIndex < toolKinds.length; toolIndex++) {
            var toolKind = toolKinds[toolIndex];
            var toolId = materialName + "_" + toolKind;
            if (!itemTypes.hasOwnProperty(toolId)) {
                itemTypes[toolId] = {
                    name: material.label + " " + toolKind.charAt(0).toUpperCase() + toolKind.slice(1),
                    texture: toolId,
                    maxStack: 1,
                    tool: toolKind,
                    speed: material.speed,
                    durability: material.durability,
                    tier: material.tier
                };
            }
        }
    }
    if (!itemTypes.hasOwnProperty("shears")) {
        itemTypes.shears = {
            name: "Shears",
            texture: "shears",
            maxStack: 1,
            tool: "shears",
            durability: 238
        };
    }
    if (!itemTypes.hasOwnProperty("oak_leaves")) {
        itemTypes.oak_leaves = {
            name: "Oak Leaves",
            texture: "oak_leaves",
            maxStack: 64,
            block: 11
        };
    }

    var oreDefinitions = {
        copper: {label: "Copper", drop: "raw_copper", tier: 1, minDrop: 2, maxDrop: 5},
        gold: {label: "Gold", drop: "raw_gold", tier: 2},
        redstone: {label: "Redstone", drop: "redstone", tier: 2, minDrop: 4, maxDrop: 5, minXp: 1, maxXp: 5},
        lapis: {label: "Lapis Lazuli", drop: "lapis_lazuli", tier: 1, minDrop: 4, maxDrop: 9, minXp: 2, maxXp: 5},
        diamond: {label: "Diamond", drop: "diamond", tier: 2, minXp: 3, maxXp: 7},
        emerald: {label: "Emerald", drop: "emerald", tier: 2, minXp: 3, maxXp: 7}
    };
    var oreNames = Object.keys(oreDefinitions);
    for (var oreIndex = 0; oreIndex < oreNames.length; oreIndex++) {
        var oreName = oreNames[oreIndex];
        var oreDefinition = oreDefinitions[oreName];
        oreDefinition.stoneId = nextBlockId++;
        oreDefinition.deepId = nextBlockId++;
        var variants = [oreDefinition.stoneId, oreDefinition.deepId];
        for (var oreVariant = 0; oreVariant < variants.length; oreVariant++) {
            var deep = oreVariant === 1;
            var oreTexture = (deep ? "deepslate_" : "") + oreName + "_ore";
            var oreLabel = (deep ? "Deepslate " : "") + oreDefinition.label + " Ore";
            blockTypes[variants[oreVariant]] = {
                name: oreTexture,
                solid: true,
                hardness: deep ? 4.5 : 3,
                handHarvest: false,
                texture: oreTexture,
                mineTool: "pickaxe",
                harvestTier: oreDefinition.tier,
                oreDrop: oreDefinition
            };
            itemTypes[oreTexture] = {name: oreLabel, texture: oreTexture, maxStack: 64, block: variants[oreVariant]};
        }
        itemTypes[oreDefinition.drop] = {name: oreName === "copper" ? "Raw Copper" :
            (oreName === "gold" ? "Raw Gold" : oreDefinition.label), texture: oreDefinition.drop, maxStack: 64};
    }
    itemTypes.copper_ingot = {name: "Copper Ingot", texture: "copper_ingot", maxStack: 64};
    itemTypes.gold_ingot = {name: "Gold Ingot", texture: "gold_ingot", maxStack: 64};

    var mineralBlocks = [
        {name: "coal_block", label: "Block of Coal", material: "coal", hardness: 5, tier: 0},
        {name: "iron_block", label: "Block of Iron", material: "iron_ingot", hardness: 5, tier: 1},
        {name: "copper_block", label: "Block of Copper", material: "copper_ingot", hardness: 3, tier: 1},
        {name: "raw_copper_block", label: "Block of Raw Copper", material: "raw_copper", hardness: 5, tier: 1},
        {name: "gold_block", label: "Block of Gold", material: "gold_ingot", hardness: 3, tier: 2},
        {name: "raw_gold_block", label: "Block of Raw Gold", material: "raw_gold", hardness: 5, tier: 2},
        {name: "redstone_block", label: "Block of Redstone", material: "redstone", hardness: 5, tier: 0},
        {name: "lapis_block", label: "Block of Lapis Lazuli", material: "lapis_lazuli", hardness: 3, tier: 1},
        {name: "diamond_block", label: "Block of Diamond", material: "diamond", hardness: 5, tier: 2},
        {name: "emerald_block", label: "Block of Emerald", material: "emerald", hardness: 5, tier: 2}
    ];
    for (var mineralIndex = 0; mineralIndex < mineralBlocks.length; mineralIndex++) {
        var mineral = mineralBlocks[mineralIndex];
        var mineralId = nextBlockId++;
        blockTypes[mineralId] = {
            name: mineral.name,
            solid: true,
            hardness: mineral.hardness,
            handHarvest: false,
            texture: mineral.name,
            mineTool: "pickaxe",
            harvestTier: mineral.tier,
            drop: mineral.name
        };
        itemTypes[mineral.name] = {name: mineral.label, texture: mineral.name, maxStack: 64, block: mineralId};
    }
    furnaceFuels.coal_block = 16000;

    var armorSlots = ["head", "chest", "legs", "feet"];
    var armorPieceNames = ["helmet", "chestplate", "leggings", "boots"];
    var armorBaseDurability = [11, 16, 15, 13];
    var armorMaterials = {
        leather: {label: "Leather", texture: "leather", ingredient: "leather", durability: 5, defense: [1, 3, 2, 1], toughness: 0},
        copper: {label: "Copper", texture: "copper", ingredient: "copper_ingot", durability: 11, defense: [2, 4, 3, 1], toughness: 0},
        chainmail: {label: "Chainmail", texture: "chainmail", durability: 15, defense: [2, 5, 4, 1], toughness: 0},
        iron: {label: "Iron", texture: "iron", ingredient: "iron_ingot", durability: 15, defense: [2, 6, 5, 2], toughness: 0},
        golden: {label: "Golden", texture: "gold", ingredient: "gold_ingot", durability: 7, defense: [2, 5, 3, 1], toughness: 0},
        diamond: {label: "Diamond", texture: "diamond", ingredient: "diamond", durability: 33, defense: [3, 8, 6, 3], toughness: 2},
        netherite: {label: "Netherite", texture: "netherite", durability: 37, defense: [3, 8, 6, 3], toughness: 3}
    };
    var armorMaterialNames = Object.keys(armorMaterials);
    itemTypes.leather = {name: "Leather", texture: "leather", maxStack: 64};
    itemTypes.porkchop = {name: "Raw Porkchop", texture: "porkchop", maxStack: 64, food: 3, saturation: 0.3, eatDuration: 32};
    itemTypes.cooked_porkchop = {name: "Cooked Porkchop", texture: "cooked_porkchop", maxStack: 64, food: 8, saturation: 0.8, eatDuration: 32};
    itemTypes.beef = {name: "Raw Beef", texture: "beef", maxStack: 64, food: 3, saturation: 0.3, eatDuration: 32};
    itemTypes.cooked_beef = {name: "Steak", texture: "cooked_beef", maxStack: 64, food: 8, saturation: 0.8, eatDuration: 32};
    for (var armorMaterialIndex = 0; armorMaterialIndex < armorMaterialNames.length; armorMaterialIndex++) {
        var armorMaterialName = armorMaterialNames[armorMaterialIndex];
        var armorMaterial = armorMaterials[armorMaterialName];
        for (var armorSlotIndex = 0; armorSlotIndex < armorSlots.length; armorSlotIndex++) {
            var armorPieceName = armorPieceNames[armorSlotIndex];
            var armorId = armorMaterialName + "_" + armorPieceName;
            itemTypes[armorId] = {
                name: armorMaterial.label + " " + armorPieceName.charAt(0).toUpperCase() + armorPieceName.slice(1),
                texture: armorId,
                maxStack: 1,
                armorSlot: armorSlots[armorSlotIndex],
                armorIndex: armorSlotIndex,
                armorMaterial: armorMaterialName,
                rarity: armorMaterialName === "chainmail" ? "uncommon" : "common",
                defense: armorMaterial.defense[armorSlotIndex],
                toughness: armorMaterial.toughness,
                durability: armorBaseDurability[armorSlotIndex] * armorMaterial.durability
            };
        }
    }

    itemTypes.honeycomb = {name: "Honeycomb", texture: "honeycomb", maxStack: 64};
    var doorMaterials = [
        ["oak", "Oak", "oak_planks"], ["spruce", "Spruce", "spruce_planks"],
        ["birch", "Birch", "birch_planks"], ["jungle", "Jungle", "jungle_planks"],
        ["acacia", "Acacia", "acacia_planks"], ["dark_oak", "Dark Oak", "dark_oak_planks"],
        ["mangrove", "Mangrove", "mangrove_planks"], ["cherry", "Cherry", "cherry_planks"],
        ["bamboo", "Bamboo", "bamboo_planks"], ["crimson", "Crimson", "crimson_planks"],
        ["warped", "Warped", "warped_planks"], ["pale_oak", "Pale Oak", "pale_oak_planks"],
        ["iron", "Iron", "iron_ingot"], ["copper", "Copper", "copper_ingot"],
        ["exposed_copper", "Exposed Copper", null], ["weathered_copper", "Weathered Copper", null],
        ["oxidized_copper", "Oxidized Copper", null], ["waxed_copper", "Waxed Copper", null],
        ["waxed_exposed_copper", "Waxed Exposed Copper", null],
        ["waxed_weathered_copper", "Waxed Weathered Copper", null],
        ["waxed_oxidized_copper", "Waxed Oxidized Copper", null]
    ];
    for (var doorIndex = 0; doorIndex < doorMaterials.length; doorIndex++) {
        var materialDoor = doorMaterials[doorIndex];
        var doorId = nextBlockId++;
        var doorName = materialDoor[0] + "_door";
        var doorTextureName = (materialDoor[0].indexOf("waxed_") === 0 ? materialDoor[0].slice(6) : materialDoor[0]) + "_door";
        materialDoor.push(doorId);
        blockTypes[doorId] = {
            name: doorName, door: true, solid: true, shapes: [],
            hardness: materialDoor[0] === "iron" ? 5 : 3,
            handHarvest: materialDoor[0] !== "iron",
            mineTool: materialDoor[0] === "iron" || materialDoor[0].indexOf("copper") >= 0 ? "pickaxe" : "axe",
            texture: doorTextureName + "_bottom", doorTexture: doorTextureName, drop: doorName
        };
        itemTypes[doorName] = {name: materialDoor[1] + " Door", texture: doorTextureName, maxStack: 64, block: doorId};
    }

    itemTypes.shield = {name: "Shield", texture: "shield", maxStack: 1, durability: 336};

    var glassBlockId = nextBlockId++;
    blockTypes[glassBlockId] = {name: "glass", texture: "glass", solid: true, glass: true, hardness: 0.3, handHarvest: true};
    itemTypes.glass = {name: "Glass", texture: "glass", maxStack: 64, block: glassBlockId};

    var crops = {
        wheat_seeds: {start: wheatStart, maxAge: 7, produce: "wheat", seed: "wheat_seeds"},
        carrot: {maxAge: 7, produce: "carrot", seed: "carrot", texture: "carrots"},
        potato: {maxAge: 7, produce: "potato", seed: "potato", texture: "potatoes"},
        beetroot_seeds: {maxAge: 3, produce: "beetroot", seed: "beetroot_seeds", texture: "beetroots"}
    };
    itemTypes.carrot = {name: "Carrot", texture: "carrot", maxStack: 64, food: 3, saturation: 0.6, eatDuration: 32};
    itemTypes.potato = {name: "Potato", texture: "potato", maxStack: 64, food: 1, saturation: 0.3, eatDuration: 32};
    itemTypes.baked_potato = {name: "Baked Potato", texture: "baked_potato", maxStack: 64, food: 5, saturation: 0.6, eatDuration: 32};
    itemTypes.poisonous_potato = {name: "Poisonous Potato", texture: "poisonous_potato", maxStack: 64,
        food: 2, saturation: 0.3, eatDuration: 32, statusEffect: "poison", effectChance: 0.6, effectDuration: 100};
    itemTypes.beetroot = {name: "Beetroot", texture: "beetroot", maxStack: 64, food: 1, saturation: 0.6, eatDuration: 32};
    itemTypes.beetroot_seeds = {name: "Beetroot Seeds", texture: "beetroot_seeds", maxStack: 64};
    var cropNames = Object.keys(crops);
    for (var cropIndex = 0; cropIndex < cropNames.length; cropIndex++) {
        var crop = crops[cropNames[cropIndex]];
        if (crop.start === undefined) {
            crop.start = nextBlockId;
            for (var age = 0; age <= crop.maxAge; age++) {
                var textureAge = crop.maxAge === 3 ? age : age === 7 ? 3 : min(2, floor(age / 2));
                blockTypes[nextBlockId++] = {name: crop.texture, texture: crop.texture + "_stage" + textureAge,
                    cropAge: age, crop: crop, plant: true, solid: false, hardness: 0, handHarvest: true};
            }
        } else {
            for (var wheatIndex = 0; wheatIndex <= crop.maxAge; wheatIndex++) {
                blockTypes[crop.start + wheatIndex].crop = crop;
            }
        }
    }

    var lavaSource = nextBlockId;
    var fallingLava = lavaSource + 4;
    nextBlockId += 5;
    var lavaType = {name: "lava", solid: false, replaceable: true, hardness: -1, lightLevel: 15};
    for (var lavaId = lavaSource; lavaId <= fallingLava; lavaId++) {
        blockTypes[lavaId] = lavaType;
    }
    var isLava = function(id) {
        return id >= lavaSource && id <= fallingLava;
    };
    var obsidianId = nextBlockId++;
    blockTypes[obsidianId] = {name: "obsidian", texture: "obsidian", solid: true, hardness: 50,
        mineTool: "pickaxe", harvestTier: 3, handHarvest: false, drop: "obsidian"};
    itemTypes.obsidian = {name: "Obsidian", texture: "obsidian", maxStack: 64, block: obsidianId};
    itemTypes.lava_bucket = {name: "Lava Bucket", texture: "lava_bucket", maxStack: 1};
    furnaceFuels.lava_bucket = 20000;

    var heavyCoreId = nextBlockId++;
    blockTypes[heavyCoreId] = {name: "heavy_core", texture: "heavy_core", solid: true,
        hardness: 10, handHarvest: true, mineTool: "pickaxe", heavyCore: true,
        shapes: [[0.25, 0.5, 0.75, 1]], outline: [4, 8, 12, 16], drop: "heavy_core"};
    itemTypes.mace = {name: "Mace", texture: "mace", maxStack: 1, tool: "mace", durability: 500, modelScale: 1.3, rarity: "epic"};
    itemTypes.heavy_core = {name: "Heavy Core", texture: "heavy_core", maxStack: 64, block: heavyCoreId, rarity: "epic"};
    itemTypes.breeze_rod = {name: "Breeze Rod", texture: "breeze_rod", maxStack: 64};

    var furnaceWoodTypes = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "cherry", "pale_oak", "mangrove", "bamboo"];
    for (var fuelWoodIndex = 0; fuelWoodIndex < furnaceWoodTypes.length; fuelWoodIndex++) {
        var fuelWood = furnaceWoodTypes[fuelWoodIndex];
        furnaceFuels[fuelWood + "_planks"] = 300;
        furnaceFuels[fuelWood + "_stairs"] = 300;
        furnaceFuels[fuelWood + "_slab"] = 150;
        furnaceFuels[fuelWood + "_door"] = 200;
        if (itemTypes[fuelWood + "_sapling"]) {
            furnaceFuels[fuelWood + "_sapling"] = 100;
        }
    }
    furnaceFuels.bamboo_mosaic = 300;
    furnaceFuels.bamboo_mosaic_stairs = 300;
    furnaceFuels.bamboo_mosaic_slab = 150;
    furnaceFuels.mangrove_propagule = 100;
    furnaceFuels.azalea = 100;
    furnaceFuels.flowering_azalea = 100;
    furnaceFuels.shield = 300;
    var nonflammableWood = ["crimson", "warped"];
    for (var nonflammableIndex = 0; nonflammableIndex < nonflammableWood.length; nonflammableIndex++) {
        var nonflammablePrefix = nonflammableWood[nonflammableIndex];
        delete furnaceFuels[nonflammablePrefix + "_planks"];
        delete furnaceFuels[nonflammablePrefix + "_stairs"];
        delete furnaceFuels[nonflammablePrefix + "_slab"];
        delete furnaceFuels[nonflammablePrefix + "_door"];
    }

    var furnaceRecipeData = [
        ["acacia_log", "charcoal", 0.15],
        ["beef", "cooked_beef", 0.35],
        ["porkchop", "cooked_porkchop", 0.35],
        ["birch_log", "charcoal", 0.15],
        ["cherry_log", "charcoal", 0.15],
        ["coal_ore", "coal", 0.1],
        ["cobbled_deepslate", "deepslate", 0.1],
        ["cobblestone", "stone", 0.1],
        ["copper_ore", "copper_ingot", 0.7],
        ["dark_oak_log", "charcoal", 0.15],
        ["deepslate_coal_ore", "coal", 0.1],
        ["deepslate_copper_ore", "copper_ingot", 0.7],
        ["deepslate_diamond_ore", "diamond", 1.0],
        ["deepslate_emerald_ore", "emerald", 1.0],
        ["deepslate_gold_ore", "gold_ingot", 1.0],
        ["deepslate_iron_ore", "iron_ingot", 0.7],
        ["deepslate_lapis_ore", "lapis_lazuli", 0.2],
        ["deepslate_redstone_ore", "redstone", 0.7],
        ["diamond_ore", "diamond", 1.0],
        ["emerald_ore", "emerald", 1.0],
        ["gold_ore", "gold_ingot", 1.0],
        ["iron_ore", "iron_ingot", 0.7],
        ["jungle_log", "charcoal", 0.15],
        ["lapis_ore", "lapis_lazuli", 0.2],
        ["mangrove_log", "charcoal", 0.15],
        ["oak_log", "charcoal", 0.15],
        ["pale_oak_log", "charcoal", 0.15],
        ["potato", "baked_potato", 0.35],
        ["quartz_block", "smooth_quartz", 0.1],
        ["raw_copper", "copper_ingot", 0.7],
        ["raw_gold", "gold_ingot", 1.0],
        ["raw_iron", "iron_ingot", 0.7],
        ["red_sandstone", "smooth_red_sandstone", 0.1],
        ["redstone_ore", "redstone", 0.7],
        ["sand", "glass", 0.1],
        ["sandstone", "smooth_sandstone", 0.1],
        ["spruce_log", "charcoal", 0.15],
    ];
    for (var furnaceRecipeIndex = 0; furnaceRecipeIndex < furnaceRecipeData.length; furnaceRecipeIndex++) {
        var furnaceRecipeEntry = furnaceRecipeData[furnaceRecipeIndex];
        furnaceRecipes[furnaceRecipeEntry[0]] = {result: furnaceRecipeEntry[1], experience: furnaceRecipeEntry[2]};
    }

    var woolColors = ["white", "orange", "magenta", "light_blue", "yellow", "lime", "pink", "gray", "light_gray", "cyan", "purple", "blue", "brown", "green", "red", "black"];
    var woolIds = {};
    var bedIds = {};
    for (var woolIndex = 0; woolIndex < woolColors.length; woolIndex++) {
        var woolColor = woolColors[woolIndex];
        var woolLabel = stairLabel(woolColor);
        var woolName = woolColor + "_wool";
        var bedName = woolColor + "_bed";
        var woolBlock = nextBlockId++;
        var bedFoot = nextBlockId++;
        var bedHead = nextBlockId++;
        woolIds[woolColor] = woolBlock;
        bedIds[woolColor] = [bedFoot, bedHead];
        blockTypes[woolBlock] = {name: woolName, texture: woolName, solid: true, hardness: 0.8, handHarvest: true, drop: woolName};
        blockTypes[bedFoot] = {name: bedName, texture: woolColor + "_bed_foot_side", topTexture: woolColor + "_bed_foot_top", bed: true,
            bedHead: bedHead, solid: true, shapes: [[0, 7 / 16, 1, 1]], hardness: 0.2, handHarvest: true, drop: bedName};
        blockTypes[bedHead] = {name: bedName, texture: woolColor + "_bed_head_side", topTexture: woolColor + "_bed_head_top", bed: true,
            bedFoot: bedFoot, solid: true, shapes: [[0, 7 / 16, 1, 1]], hardness: 0.2, handHarvest: true, drop: bedName};
        itemTypes[woolName] = {name: woolLabel + " Wool", texture: woolName, maxStack: 64, block: woolBlock};
        itemTypes[bedName] = {name: woolLabel + " Bed", texture: bedName, maxStack: 1, block: bedFoot};
        itemTypes[woolColor + "_dye"] = {name: woolLabel + " Dye", texture: woolColor + "_dye", maxStack: 64, dye: woolColor};
    }
    itemTypes.mutton = {name: "Raw Mutton", texture: "mutton", maxStack: 64, food: 2, saturation: 0.3, eatDuration: 32};
    itemTypes.cooked_mutton = {name: "Cooked Mutton", texture: "cooked_mutton", maxStack: 64, food: 6, saturation: 0.8, eatDuration: 32};
    furnaceRecipes.mutton = {result: "cooked_mutton", experience: 0.35};

    var fenceWoods = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "bamboo", "pale_oak", "crimson", "warped"];
    for (var fenceIndex = 0; fenceIndex < fenceWoods.length; fenceIndex++) {
        var fenceWood = fenceWoods[fenceIndex];
        var fenceTexture = fenceWood + "_planks";
        var fenceName = fenceWood + "_fence";
        var gateName = fenceWood + "_fence_gate";
        var fenceId = nextBlockId++;
        var gateId = nextBlockId++;
        blockTypes[fenceId] = {name: fenceName, fence: true, solid: true, shapes: [[0.375, -0.5, 0.625, 1]],
            texture: fenceTexture, hardness: 2, handHarvest: true, mineTool: "axe", drop: fenceName};
        blockTypes[gateId] = {name: gateName, fenceGate: true, solid: true, shapes: [[0, -0.5, 1, 1]],
            texture: fenceTexture, hardness: 2, handHarvest: true, mineTool: "axe", drop: gateName};
        itemTypes[fenceName] = {name: stairLabel(fenceName), texture: fenceTexture, maxStack: 64, block: fenceId};
        itemTypes[gateName] = {name: stairLabel(gateName), texture: fenceTexture, maxStack: 64, block: gateId};
    }

    var ladderId = nextBlockId++;
    blockTypes[ladderId] = {name: "ladder", texture: "ladder", ladder: true, solid: false,
        hardness: 0.4, handHarvest: true, mineTool: "axe", shapes: []};
    itemTypes.ladder = {name: "Ladder", texture: "ladder", maxStack: 64, block: ladderId};
    furnaceFuels.ladder = 300;

    var fireId = nextBlockId++;
    blockTypes[fireId] = {name: "fire", fire: true, solid: false, replaceable: true, hardness: 0, lightLevel: 15};

    var chestId = nextBlockId++;
    blockTypes[chestId] = {name: "chest", texture: "chest_icon", chest: true, solid: true,
        hardness: 2.5, handHarvest: true, mineTool: "axe", drop: "chest", shapes: [[1 / 16, 2 / 16, 15 / 16, 1]]};
    itemTypes.chest = {name: "Chest", texture: "chest_icon", maxStack: 64, block: chestId};
    furnaceFuels.chest = 300;

    var hotbar = [null, null, null, null, null, null, null, null, null];
    var inventoryPageSize = 27;
    itemTypes.paper = {name: "Paper", texture: "paper", maxStack: 64};
    itemTypes.book = {name: "Book", texture: "book", maxStack: 64};
    itemTypes.enchanted_book = {name: "Enchanted Book", texture: "enchanted_book", maxStack: 1, rarity: "uncommon"};
    var sugarCaneId = nextBlockId++;
    blockTypes[sugarCaneId] = {name: "sugar_cane", texture: "sugar_cane_block", plant: true, sugarCane: true,
        solid: false, hardness: 0, handHarvest: true, drop: "sugar_cane"};
    itemTypes.sugar_cane = {name: "Sugar Cane", texture: "sugar_cane", maxStack: 64, block: sugarCaneId};
    var bookshelfId = nextBlockId++;
    blockTypes[bookshelfId] = {name: "bookshelf", bookshelf: true, texture: "bookshelf", topTexture: "oak_planks",
        bottomTexture: "oak_planks", solid: true, hardness: 1.5, handHarvest: true, mineTool: "axe", drop: "book"};
    itemTypes.bookshelf = {name: "Bookshelf", texture: "bookshelf", maxStack: 64, block: bookshelfId};
    furnaceFuels.bookshelf = 300;
    var enchantingTableId = nextBlockId++;
    blockTypes[enchantingTableId] = {name: "enchanting_table", texture: "enchanting_table_side",
        topTexture: "enchanting_table_top", bottomTexture: "enchanting_table_bottom", enchantingTable: true,
        solid: true, hardness: 5, mineTool: "pickaxe", harvestTier: 0, handHarvest: false,
        drop: "enchanting_table", shapes: [[0, 0.25, 1, 1]]};
    itemTypes.enchanting_table = {name: "Enchanting Table", texture: "enchanting_table_top", maxStack: 64, block: enchantingTableId};
    var anvilIds = [];
    var anvilNames = ["anvil", "chipped_anvil", "damaged_anvil"];
    var anvilLabels = ["Anvil", "Chipped Anvil", "Damaged Anvil"];
    for (var anvilIndex = 0; anvilIndex < anvilNames.length; anvilIndex++) {
        var anvilId = nextBlockId++;
        var anvilName = anvilNames[anvilIndex];
        anvilIds.push(anvilId);
        blockTypes[anvilId] = {name: anvilName, texture: "anvil", topTexture: anvilName + "_top",
            solid: true, falling: true, anvil: true, anvilDamage: anvilIndex, hardness: 5,
            mineTool: "pickaxe", handHarvest: false, drop: anvilName,
            shapes: [[0, 0, 1, 6 / 16], [4 / 16, 6 / 16, 12 / 16, 11 / 16],
                [3 / 16, 11 / 16, 13 / 16, 12 / 16], [2 / 16, 12 / 16, 14 / 16, 1]]};
        itemTypes[anvilName] = {name: anvilLabels[anvilIndex], texture: anvilName + "_top", maxStack: 64, block: anvilId};
    }
    var tntBlockId = nextBlockId++;
    blockTypes[tntBlockId] = {name: "tnt", texture: "tnt_side", topTexture: "tnt_top",
        bottomTexture: "tnt_bottom", solid: true, tnt: true, hardness: 0, handHarvest: true, drop: "tnt", blastResistance: 0};
    itemTypes.tnt = {name: "TNT", texture: "tnt_side", maxStack: 64, block: tntBlockId};
    itemTypes.gunpowder = {name: "Gunpowder", texture: "gunpowder", maxStack: 64};
    var enchantmentTypes = {
        protection: {name: "Protection", max: 4, anvilCost: 1, offer: {weight: 10, base: 1, step: 11, span: 11}},
        feather_falling: {name: "Feather Falling", max: 4, anvilCost: 2, offer: {weight: 5, base: 5, step: 6, span: 6}},
        sharpness: {name: "Sharpness", max: 5, anvilCost: 1, offer: {weight: 10, base: 1, step: 11, span: 20}},
        unbreaking: {name: "Unbreaking", max: 3, anvilCost: 2, offer: {weight: 5, base: 5, step: 8, span: 50}},
        fire_aspect: {name: "Fire Aspect", max: 2, anvilCost: 4, offer: {weight: 2, base: 10, step: 20, span: 50}},
        sweeping_edge: {name: "Sweeping Edge", max: 3, anvilCost: 4, offer: {weight: 2, base: 5, step: 9, span: 15}},
        knockback: {name: "Knockback", max: 2, anvilCost: 2, offer: {weight: 5, base: 5, step: 20, span: 50}},
        density: {name: "Density", max: 5, anvilCost: 2, offer: {weight: 5, base: 5, step: 8, span: 20}},
        breach: {name: "Breach", max: 4, anvilCost: 4, offer: {weight: 2, base: 15, step: 9, span: 50}},
        wind_burst: {name: "Wind Burst", max: 3, anvilCost: 4},
        efficiency: {name: "Efficiency", max: 5, anvilCost: 1, offer: {weight: 10, base: 1, step: 10, span: 50}},
        mending: {name: "Mending", max: 1, anvilCost: 4},
        power: {name: "Power", max: 5, anvilCost: 1, offer: {weight: 10, base: 1, step: 10, span: 15}},
        punch: {name: "Punch", max: 2, anvilCost: 4, offer: {weight: 2, base: 12, step: 20, span: 25}},
        flame: {name: "Flame", max: 1, anvilCost: 4, offer: {weight: 2, base: 20, step: 0, span: 30}},
        infinity: {name: "Infinity", max: 1, anvilCost: 8, offer: {weight: 1, base: 20, step: 0, span: 30}},
        fire_protection: {name: "Fire Protection", max: 4, anvilCost: 2, offer: {weight: 5, base: 10, step: 8, span: 8}},
        blast_protection: {name: "Blast Protection", max: 4, anvilCost: 4, offer: {weight: 2, base: 5, step: 8, span: 8}},
        projectile_protection: {name: "Projectile Protection", max: 4, anvilCost: 2, offer: {weight: 5, base: 3, step: 6, span: 6}},
        smite: {name: "Smite", max: 5, anvilCost: 2, offer: {weight: 5, base: 5, step: 8, span: 20}},
        respiration: {name: "Respiration", max: 3, anvilCost: 4, offer: {weight: 2, base: 10, step: 10, span: 30}},
        aqua_affinity: {name: "Aqua Affinity", max: 1, anvilCost: 4, offer: {weight: 2, base: 1, step: 0, span: 40}},
        fortune: {name: "Fortune", max: 3, anvilCost: 4, offer: {weight: 2, base: 15, step: 9, span: 50}},
        silk_touch: {name: "Silk Touch", max: 1, anvilCost: 8, offer: {weight: 1, base: 15, step: 0, span: 50}}
    };
    var enchantmentLevel = function(stack, name) {
        return stack && stack.enchantments && enchantmentTypes[name] ? max(0, floor(stack.enchantments[name] || 0)) : 0;
    };
    var copyEnchantments = function(enchantments) {
        if (!enchantments) {
            return null;
        }
        var result = {};
        var names = Object.keys(enchantments);
        for (var i = 0; i < names.length; i++) {
            result[names[i]] = enchantments[names[i]];
        }
        return result;
    };
    var enchantmentsCompatible = function(first, second) {
        if (first === second) {
            return true;
        }
        var protectionGroup = ["protection", "fire_protection", "blast_protection", "projectile_protection"];
        var damageGroup = ["sharpness", "smite", "density", "breach"];
        if (protectionGroup.indexOf(first) >= 0 && protectionGroup.indexOf(second) >= 0 ||
                damageGroup.indexOf(first) >= 0 && damageGroup.indexOf(second) >= 0 ||
                first === "infinity" && second === "mending" || first === "mending" && second === "infinity" ||
                first === "fortune" && second === "silk_touch" || first === "silk_touch" && second === "fortune") {
            return false;
        }
        return true;
    };
    var canEnchant = function(stack, name, level) {
        var enchantment = enchantmentTypes[name];
        var type = stack && itemTypes[stack.id];
        if (!type || !enchantment || level < 1 || level > enchantment.max || floor(level) !== level) {
            return false;
        }
        var currentEnchantments = Object.keys(stack.enchantments || {});
        for (var enchantIndex = 0; enchantIndex < currentEnchantments.length; enchantIndex++) {
            if (!enchantmentsCompatible(name, currentEnchantments[enchantIndex])) {
                return false;
            }
        }
        if (stack.id === "enchanted_book") {
            return true;
        }
        if (name === "unbreaking" || name === "mending") {
            return !!type.durability;
        }
        if (name === "power" || name === "punch" || name === "flame" || name === "infinity") {
            return stack.id === "bow";
        }
        if (name === "protection" || name === "fire_protection" || name === "blast_protection" || name === "projectile_protection") {
            return !!type.armorSlot;
        }
        if (name === "respiration" || name === "aqua_affinity") {
            return type.armorSlot === "head";
        }
        if (name === "smite") {
            return type.tool === "sword" || type.tool === "axe" || type.tool === "mace";
        }
        if (name === "feather_falling") {
            return type.armorSlot === "feet";
        }
        if (name === "sharpness") {
            return type.tool === "sword" || type.tool === "axe";
        }
        if (name === "fire_aspect") {
            return type.tool === "sword" || type.tool === "mace";
        }
        if (name === "sweeping_edge" || name === "knockback") {
            return type.tool === "sword";
        }
        if (name === "wind_burst") {
            return type.tool === "mace";
        }
        if (name === "density" || name === "breach") {
            return type.tool === "mace";
        }
        if (name === "fortune" || name === "silk_touch") {
            return type.tool === "pickaxe" || type.tool === "axe" || type.tool === "shovel" || type.tool === "hoe";
        }
        if (name === "efficiency") {
            return type.tool === "pickaxe" || type.tool === "axe" || type.tool === "shovel" || type.tool === "hoe" || type.tool === "shears";
        }
        return false;
    };
    var enchantStack = function(stack, values) {
        var names = Object.keys(values || {});
        for (var i = 0; i < names.length; i++) {
            var name = names[i];
            if (canEnchant(stack, name, values[name])) {
                if (!stack.enchantments) {
                    stack.enchantments = {};
                }
                stack.enchantments[name] = values[name];
            }
        }
        return stack;
    };
    var startingItemIds = Object.keys(itemTypes);
    var inventoryPages = max(1, ceil((startingItemIds.length - hotbar.length + 1) / inventoryPageSize));
    var inventoryPage = 0;
    var inventory = [];
    for (var inventoryIndex = 0; inventoryIndex < inventoryPageSize * inventoryPages; inventoryIndex++) {
        inventory.push(null);
    }
    var armor = [null, null, null, null];
    var offhand = [null];
    var crafting = [null, null, null, null, null, null, null, null, null];
    var craftingSize = 2;
    var inventoryOpen = false;
    var cursorStack = null;
    var lastInventoryClick = 0;
    var lastInventoryItem = null;
    var lastInventorySlots = null;
    var lastInventorySlotIndex = -1;
    var selectedSlot = 0;
    var mining = {
        held: false,
        x: null,
        y: null,
        id: null,
        revision: null,
        tool: null,
        slot: null,
        progress: 0
    };
    var player;
    var Chunk = function(x) {
        this.x = x;
        this.subchunks = {};
    };

    var getSubchunk = function(x, y, create) {
        var chunkX = floor(x / chunkSize);
        var subchunkY = floor(y / subchunkSize);
        var chunk = chunks[chunkX];
        if (!chunk && create) {
            chunk = new Chunk(chunkX);
            chunks[chunkX] = chunk;
        }
        if (!chunk) {
            return null;
        }
        var subchunk = chunk.subchunks[subchunkY];
        if (!subchunk && create) {
            subchunk = {y: subchunkY, blocks: [], blockCount: 0, randomTickCount: 0};
            chunk.subchunks[subchunkY] = subchunk;
        }
        return subchunk || null;
    };

    var localIndex = function(x, y) {
        return (y % subchunkSize) * chunkSize + ((x % chunkSize) + chunkSize) % chunkSize;
    };

    var lightingDrawRevision = 0;
    var writeBlock = function(x, y, id, keepPrecipitationHeight) {
        lightingDrawRevision++;
        if (!keepPrecipitationHeight) {
            delete precipitationHeightCache[x];
        }
        var subchunk = getSubchunk(x, y, id !== 0);
        if (!subchunk) {
            return;
        }
        var index = localIndex(x, y);
        var previous = subchunk.blocks[index] || 0;
        if (id !== previous && (worldMeshBlock(id) || worldMeshBlock(previous))) {
            subchunk.meshRevision = (subchunk.meshRevision || 0) + 1;
        }
        if (previous === 0 && id !== 0) {
            subchunk.blockCount++;
        } else if (previous !== 0 && id === 0) {
            subchunk.blockCount--;
        }
        if (previous !== id) {
            if (blockTypes[previous] && blockTypes[previous].randomTick) {
                subchunk.randomTickCount--;
            }
            if (blockTypes[id] && blockTypes[id].randomTick) {
                subchunk.randomTickCount++;
            }
        }
        if (previous === enchantingTableId || id === enchantingTableId) {
            var tables = subchunk.enchantingTables || (subchunk.enchantingTables = {});
            if (id === enchantingTableId) {
                tables[index] = {x: x, y: y};
            } else {
                delete tables[index];
            }
        }
        subchunk.blocks[index] = id;
        if (subchunk.blockCount === 0) {
            var chunk = chunks[floor(x / chunkSize)];
            delete chunk.subchunks[floor(y / subchunkSize)];
        }
    };

    var blockAt = function(x, y) {
        if (x < worldMinX || x > worldMaxX || y >= worldHeight) {
            return 3;
        }
        if (y < 0) {
            return 0;
        }
        var subchunk = getSubchunk(x, y, false);
        if (!subchunk) {
            return 0;
        }
        return subchunk.blocks[localIndex(x, y)] || 0;
    };

    var inWorld = function(x, y) {
        return x === floor(x) && y === floor(y) && x >= worldMinX && x <= worldMaxX && y >= 0 && y < worldHeight;
    };

    var generatedBiomeId = function(x) {
        if (abs(x - 6) < 48) {
            return defaultBiome;
        }
        var temperature = terrainNoise(x * 0.003 + 8000);
        var humidity = terrainNoise(x * 0.0038 + 11200);
        var variation = terrainNoise(x * 0.006 + 13600);
        if (temperature < 0.38) {
            return humidity < 0.49 ? "snowy_plains" : "taiga";
        }
        if (temperature > 0.61) {
            if (humidity < 0.43) {
                return "desert";
            }
            if (humidity > 0.60) {
                return "jungle";
            }
            return "savanna";
        }
        if (humidity < 0.42) {
            return "plains";
        }
        if (humidity > 0.61 && temperature > 0.52) {
            return "mangrove_swamp";
        }
        if (humidity > 0.56) {
            return variation > 0.56 ? "dark_forest" : "forest";
        }
        if (variation > 0.62) {
            return "cherry_grove";
        }
        if (variation < 0.38) {
            return "birch_forest";
        }
        return variation < 0.47 ? "plains" : "forest";
    };

    var getBiomeId = function(x, y) {
        if (!inWorld(x, y)) {
            return null;
        }
        return biomeOverrides[blockKey(x, y)] || generatedBiomeId(x);
    };

    var setBiomeId = function(x, y, id) {
        if (!inWorld(x, y) || !biomeTypes.hasOwnProperty(id)) {
            return false;
        }
        var key = blockKey(x, y);
        if (id === generatedBiomeId(x)) {
            delete biomeOverrides[key];
        } else {
            biomeOverrides[key] = id;
        }
        biomeTintCache = {};
        biomeTintCacheSize = 0;
        for (var i = 0; i < worldRenderer.sections.length; i++) {
            var section = worldRenderer.sections[i];
            section.meshRevision = (section.meshRevision || 0) + 1;
        }
        return true;
    };

    var biomeTint = function(x, y, foliage) {
        var radius = max(0, floor(biomeBlendRadius));
        var cacheKey = x + "," + y + "," + radius + "," + (foliage ? 1 : 0);
        if (biomeTintCache[cacheKey]) {
            return biomeTintCache[cacheKey];
        }
        var red = 0;
        var green = 0;
        var blue = 0;
        var count = 0;
        for (var offset = -radius; offset <= radius; offset++) {
            var sampleX = x + offset;
            var id = biomeOverrides[blockKey(sampleX, y)] || generatedBiomeId(sampleX);
            var biome = biomeTypes[id] || biomeTypes[defaultBiome];
            var color = foliage ? (biome.foliageColor || biome.grassColor) : biome.grassColor;
            red += color[0];
            green += color[1];
            blue += color[2];
            count++;
        }
        var result = [floor(red / count), floor(green / count), floor(blue / count)];
        if (biomeTintCacheSize >= 8192) {
            biomeTintCache = {};
            biomeTintCacheSize = 0;
        }
        biomeTintCache[cacheKey] = result;
        biomeTintCacheSize++;
        return result;
    };

    var temperatureAt = function(x, y) {
        var biome = biomeTypes[getBiomeId(x, y) || defaultBiome];
        var altitude = worldTopY - y;
        return biome.temperature - max(0, altitude - 80) * 0.00125;
    };

    var precipitationAt = function(x, y) {
        var biome = biomeTypes[getBiomeId(x, y) || defaultBiome];
        if (!biome.precipitation) {
            return "none";
        }
        return temperatureAt(x, y) < 0.15 ? "snow" : "rain";
    };

    var blockKey = function(x, y) {
        return x + "," + y;
    };

    var copyData = function(data) {
        if (data === null || data === undefined) {
            return null;
        }
        if (typeof data !== "object") {
            return data;
        }
        var result = Array.isArray(data) ? [] : {};
        var keys = Object.keys(data);
        for (var i = 0; i < keys.length; i++) {
            var key = keys[i];
            result[key] = copyData(data[key]);
        }
        return result;
    };

    var sameState = function(a, b) {
        if (a === b) {
            return true;
        }
        if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) {
            return false;
        }
        var keys = Object.keys(a);
        if (keys.length !== Object.keys(b).length) {
            return false;
        }
        for (var i = 0; i < keys.length; i++) {
            var key = keys[i];
            if (!b.hasOwnProperty(key) || !sameState(a[key], b[key])) {
                return false;
            }
        }
        return true;
    };

    var notifyNeighbors = function(x, y, oldId, newId) {
        var offsets = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (var i = 0; i < offsets.length; i++) {
            var neighborX = x + offsets[i][0];
            var neighborY = y + offsets[i][1];
            if (inWorld(neighborX, neighborY)) {
                neighborQueue.push({
                    x: neighborX,
                    y: neighborY,
                    changedX: x,
                    changedY: y,
                    oldId: oldId,
                    newId: newId
                });
            }
        }
        processNeighborUpdates();
    };

    var processNeighborUpdates = function() {
        if (processingNeighbors) {
            return;
        }
        processingNeighbors = true;
        var processed = 0;
        try {
            while (neighborQueue.length > 0 && processed < neighborLimit) {
                var event = neighborQueue.shift();
                var type = blockTypes[blockAt(event.x, event.y)];
                if (type.onNeighborChanged) {
                    type.onNeighborChanged(world, event.x, event.y, event.changedX, event.changedY, event.oldId, event.newId);
                }
                processed++;
            }
        } finally {
            processingNeighbors = false;
        }
    };

    var setBlock = function(x, y, id) {
        if (!inWorld(x, y) || typeof id !== "number" || !blockTypes.hasOwnProperty(id)) {
            return false;
        }
        var oldId = blockAt(x, y);
        if (oldId === id) {
            return false;
        }
        var raisedEntities = [];
        if (id === 2 && blockTypes[oldId].farmland) {
            var surface = y * tileSize;
            var left = x * tileSize;
            for (var entityIndex = 0; entityIndex < entities.length; entityIndex++) {
                var standing = entities[entityIndex];
                if (!standing.living || standing.health <= 0 || standing.remove) {
                    continue;
                }
                var feet = standing.y + standing.h;
                if (feet > surface && standing.y < surface + tileSize / 16 &&
                        standing.x < left + tileSize && standing.x + standing.w > left) {
                    var raisedY = surface - standing.h;
                    if (!areaIsClear(standing.x, raisedY, standing.w, standing.h)) {
                        return false;
                    }
                    raisedEntities.push({entity: standing, y: raisedY});
                }
            }
        }
        var key = blockKey(x, y);
        var oldEmission = blockEmission(oldId, x, y);
        var oldOpacity = lightOpacity(oldId, x, y);
        var wasSolid = blockTypes[oldId].solid ? true : false;
        var isSolid = blockTypes[id].solid ? true : false;
        writeBlock(x, y, id, wasSolid === isSolid && isWater(oldId) === isWater(id) && isLava(oldId) === isLava(id));
        for (var raisedIndex = 0; raisedIndex < raisedEntities.length; raisedIndex++) {
            var raised = raisedEntities[raisedIndex];
            raised.entity.y = raised.y;
            raised.entity.previousY = raised.y;
            if (raised.entity.vy >= 0) {
                raised.entity.vy = 0;
                raised.entity.onGround = true;
            }
        }
        var chunkX = floor(x / chunkSize);
        var edits = chunkEdits[chunkX] || (chunkEdits[chunkX] = {});
        edits[key] = id;
        if (oldId === 29 && torchesByChunk[chunkX]) {
            delete torchesByChunk[chunkX][key];
            if (Object.keys(torchesByChunk[chunkX]).length === 0) {
                delete torchesByChunk[chunkX];
            }
        }
        if (id === 29) {
            var torches = torchesByChunk[chunkX] || (torchesByChunk[chunkX] = {});
            torches[key] = {x: x, y: y};
        }
        if (oldId === fireId) {
            delete scheduledFire[key];
        }
        if (id === fireId) {
            scheduleFire(x, y);
        }
        blockRevisions[key] = (blockRevisions[key] || 0) + 1;
        delete blockStates[key];
        if (oldId === chestId) {
            updateChestBlock(x, y, oldId, 0);
        } else if (oldId === furnaceBlockId) {
            updateFurnaceBlock(x, y, oldId, 0);
        }
        delete blockEntities[key];
        if (id === chestId) {
            updateChestBlock(x, y, 0, id);
        } else if (id === furnaceBlockId) {
            updateFurnaceBlock(x, y, 0, id);
        }
        if (oldOpacity !== lightOpacity(id, x, y) ||
                oldEmission !== blockEmission(id, x, y)) {
            invalidateLighting(x, x);
        }
        notifyNeighbors(x, y, oldId, id);
        scheduleFallingBlock(x, y);
        scheduleFallingBlock(x, y - 1);
        scheduleWater(x, y);
        scheduleWater(x - 1, y);
        scheduleWater(x + 1, y);
        scheduleWater(x, y - 1);
        scheduleWater(x, y + 1);
        scheduleLava(x, y);
        scheduleLava(x - 1, y);
        scheduleLava(x + 1, y);
        scheduleLava(x, y - 1);
        scheduleLava(x, y + 1);
        resolveLavaContact(x, y);
        resolveLavaContact(x - 1, y);
        resolveLavaContact(x + 1, y);
        resolveLavaContact(x, y - 1);
        resolveLavaContact(x, y + 1);
        return true;
    };

    var hasFullTopSupport = function(x, y) {
        if (!inWorld(x, y)) {
            return false;
        }
        var shapes = blockShapes(x, y);
        for (var i = 0; i < shapes.length; i++) {
            var shape = shapes[i];
            if (shape[0] <= 0 && shape[2] >= 1 && shape[1] <= 0 && shape[3] > 0) {
                return true;
            }
        }
        return false;
    };

    var hasTorchSupport = function(x, y, face) {
        var sx = x + (face === "left" ? -1 : (face === "right" ? 1 : 0));
        var sy = y + (face === "floor" ? 1 : 0);
        if (!inWorld(sx, sy)) {
            return false;
        }
        var type = blockTypes[blockAt(sx, sy)];
        if (type.door || type.farmland && face !== "floor") {
            return false;
        }
        if (type.fence) {
            return face === "floor";
        }
        if (type.fenceGate || type.bed || type.heavyCore) {
            return false;
        }
        if (type.slab) {
            var slabSupportState = blockStates[blockKey(sx, sy)];
            return !!(slabSupportState && slabSupportState.double) ||
                face === "floor" && !!(slabSupportState && slabSupportState.top);
        }
        if (!type.stair) {
            if (type.farmland && face === "floor") {
                return true;
            }
            if (face === "floor") {
                return hasFullTopSupport(sx, sy);
            }
            var shapes = blockShapes(sx, sy);
            for (var i = 0; i < shapes.length; i++) {
                var shape = shapes[i];
                if (shape[1] <= 0 && shape[3] >= 1 &&
                        (face === "left" ? shape[2] >= 1 : shape[0] <= 0)) {
                    return true;
                }
            }
            return false;
        }
        var state = blockStates[blockKey(sx, sy)];
        return face === "floor" ? !!(state && state.upsideDown) :
            face === "right" ? !!(state && state.left) : !(state && state.left);
    };

    var getTorchSupport = function(x, y, preferred) {
        if (preferred) {
            return hasTorchSupport(x, y, preferred) ? preferred : null;
        }
        if (hasTorchSupport(x, y, "floor")) {
            return "floor";
        }
        if (hasTorchSupport(x, y, "left")) {
            return "left";
        }
        return hasTorchSupport(x, y, "right") ? "right" : null;
    };

    var getLadderSupport = function(x, y, preferred) {
        if (preferred) {
            return (preferred === "left" || preferred === "right") && hasTorchSupport(x, y, preferred) ? preferred : null;
        }
        if (hasTorchSupport(x, y, "left")) {
            return "left";
        }
        return hasTorchSupport(x, y, "right") ? "right" : null;
    };

    var canSupportSnow = function(x, y) {
        var ground = blockTypes[blockAt(x, y + 1)];
        if (ground.snowLayers) {
            return ground.snowLayers === 8;
        }
        if (ground.name === "honey_block" || ground.name === "soul_sand" || ground.name === "mud") {
            return true;
        }
        if (!ground.solid || ground.name === "ice" || ground.name === "packed_ice" || ground.name === "barrier") {
            return false;
        }
        var shapes = blockShapes(x, y + 1);
        if (!shapes) {
            return true;
        }
        for (var i = 0; i < shapes.length; i++) {
            var shape = shapes[i];
            if (shape[0] === 0 && shape[1] === 0 && shape[2] === 1 && shape[3] > 0) {
                return true;
            }
        }
        return false;
    };

    var placementBlockId = function(id, existing) {
        var layers = blockTypes[existing].snowLayers;
        return id === snowLayerIds[1] && layers && layers < 8 ? snowLayerIds[layers + 1] : id;
    };

    var placementFacing = function(x, y) {
        var eyeX = player.x + player.w / 2;
        var eyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var dx = (x + 0.5) * tileSize - eyeX;
        var dy = (y + 0.5) * tileSize - eyeY;
        return {left: dx < 0, top: dy < 0, axis: abs(dx) > abs(dy) ? "x" : "y"};
    };
    var placementSupport = function(id, x, y) {
        var type = blockTypes[id];
        if (!type.stair && !type.slab && !type.log) {
            return null;
        }
        var facing = placementFacing(x, y);
        if (type.stair) {
            return {left: facing.left, upsideDown: facing.top};
        }
        if (type.slab) {
            return {top: facing.top};
        }
        return {axis: facing.axis};
    };

    var doorPlacementState = function(x, y) {
        var facing = placementFacing(x, y);
        var edgeLeft = !facing.left;
        var hingeLeft = !facing.left;
        for (var side = -1; side <= 1; side += 2) {
            var adjacent = blockAt(x + side, y);
            var neighbor = blockStates[blockKey(x + side, y)];
            if (blockTypes[adjacent].door && neighbor && !neighbor.upper && neighbor.edgeLeft === edgeLeft) {
                hingeLeft = !neighbor.hingeLeft;
                break;
            }
        }
        var playerTop = player.y;
        var playerBottom = player.y + player.h;
        if (player.x < (x + 1) * tileSize && player.x + player.w > x * tileSize &&
                playerTop < (y + 1) * tileSize && playerBottom > (y - 1) * tileSize) {
            var currentShape = doorClosedShape({edgeLeft: edgeLeft});
            var otherShape = doorClosedShape({edgeLeft: !edgeLeft});
            var playerLeft = player.x;
            var playerRight = player.x + player.w;
            if (playerRight > (x + currentShape[0]) * tileSize &&
                    playerLeft < (x + currentShape[2]) * tileSize &&
                    !(playerRight > (x + otherShape[0]) * tileSize &&
                        playerLeft < (x + otherShape[2]) * tileSize)) {
                edgeLeft = !edgeLeft;
            }
        }
        return {edgeLeft: edgeLeft, hingeLeft: hingeLeft};
    };
    var doorClosedShape = function(state) {
        return state && state.edgeLeft === false ? [13 / 16, 0, 1, 1] : [0, 0, 3 / 16, 1];
    };

    var canPlaceBlock = function(x, y, id, support) {
        if (!inWorld(x, y) || id === 0 || !blockTypes.hasOwnProperty(id)) {
            return false;
        }
        var existing = blockAt(x, y);
        var placed = placementBlockId(id, existing);
        var mergingSlab = blockTypes[id].slab && existing === id && support && support.double &&
            !(blockStates[blockKey(x, y)] && blockStates[blockKey(x, y)].double);
        if (!mergingSlab && placed === id && existing !== 0 && !blockTypes[existing].replaceable) {
            return false;
        }
        var type = blockTypes[placed];
        if (type.snowLayers && (isWater(existing) || !canSupportSnow(x, y))) {
            return false;
        }
        if (type.torch && !getTorchSupport(x, y, support)) {
            return false;
        }
        if (type.ladder && !getLadderSupport(x, y, support)) {
            return false;
        }
        if (type.sugarCane && !sugarCaneCanStay(x, y)) {
            return false;
        }
        if ((isWater(existing) && !type.solid) || type.plant && !type.sugarCane && blockAt(x, y + 1) !== 1 && blockAt(x, y + 1) !== 2) {
            return false;
        }
        if (type.bed && type.bedHead) {
            var bedDirection = placementFacing(x, y).left ? -1 : 1;
            var bedX = x + bedDirection;
            var otherBlock = blockAt(bedX, y);
            if (!inWorld(bedX, y) || otherBlock !== 0 && !blockTypes[otherBlock].replaceable) {
                return false;
            }
            for (var bedEntityIndex = 0; bedEntityIndex < entities.length; bedEntityIndex++) {
                var bedEntity = entities[bedEntityIndex];
                if (!bedEntity.remove && bedEntity.blocksPlacement !== false && overlaps(bedEntity.x, bedEntity.y,
                        bedEntity.x + bedEntity.w, bedEntity.y + bedEntity.h,
                        {left: bedX * tileSize, right: (bedX + 1) * tileSize,
                            top: (y + 7 / 16) * tileSize, bottom: (y + 1) * tileSize})) {
                    return false;
                }
            }
        }
        if (type.door) {
            if (!inWorld(x, y - 1) || !hasFullTopSupport(x, y + 1) ||
                    (blockAt(x, y - 1) !== 0 && !blockTypes[blockAt(x, y - 1)].replaceable)) {
                return false;
            }
        }
        var doorState = type.door ? doorPlacementState(x, y) : null;
        var shapes = type.door ? [doorClosedShape(doorState)] : type.stair ? stairProfile(support).shapes :
            type.slab ? slabShapes(support) : type.fence ? fenceCollisionShapes(x, y) :
            type.shapes || (type.solid ? [[0, 0, 1, 1]] : []);
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            if (!entity.remove && entity.blocksPlacement !== false) {
                for (var j = 0; j < shapes.length; j++) {
                    var shape = shapes[j];
                    var box = {
                        left: (x + shape[0]) * tileSize,
                        top: (y + shape[1]) * tileSize,
                        right: (x + shape[2]) * tileSize,
                        bottom: (y + shape[3]) * tileSize
                    };
                    if (overlaps(entity.x, entity.y, entity.x + entity.w, entity.y + entity.h, box)) {
                        return false;
                    }
                }
            }
        }
        if (type.door) {
            for (var entityIndex = 0; entityIndex < entities.length; entityIndex++) {
                var upperEntity = entities[entityIndex];
                if (!upperEntity.remove && upperEntity.blocksPlacement !== false &&
                        overlaps(upperEntity.x, upperEntity.y, upperEntity.x + upperEntity.w, upperEntity.y + upperEntity.h,
                            {left: (x + shapes[0][0]) * tileSize, right: (x + shapes[0][2]) * tileSize,
                                top: (y - 1) * tileSize, bottom: y * tileSize})) {
                    return false;
                }
            }
        }
        return true;
    };

    var placeBlock = function(x, y, id, support) {
        if (!canPlaceBlock(x, y, id, support)) {
            return false;
        }
        var replaced = blockAt(x, y);
        if (blockTypes[id].slab && replaced === id && support && support.double) {
            return setBlockState(x, y, {double: true});
        }
        id = placementBlockId(id, replaced);
        if (!setBlock(x, y, id)) {
            return false;
        }
        if (replaced && blockTypes[replaced].plant && replaced !== 22) {
            dropItem(blockTypes[replaced].name, 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, -0.05 * tileSize);
        }
        if (id === chestId && player && player.sneaking) {
            var placedChest = chestAt(x, y);
            var connectedChest = placedChest && placedChest.partner && chestAt(x + placedChest.partner, y);
            if (connectedChest) {
                connectedChest.partner = 0;
                placedChest.partner = 0;
            }
        }
        if (blockTypes[id].fenceGate) {
            setBlockState(x, y, {open: false});
        } else if (blockTypes[id].bed && blockTypes[id].bedHead) {
            var bedDirection = placementFacing(x, y).left ? -1 : 1;
            var bedHeadId = blockTypes[id].bedHead;
            setBlock(x + bedDirection, y, bedHeadId);
            setBlockState(x, y, {bedOffset: bedDirection});
            setBlockState(x + bedDirection, y, {bedOffset: -bedDirection});
        } else if (blockTypes[id].door) {
            setBlock(x, y - 1, id);
            var doorPlacement = doorPlacementState(x, y);
            setBlockState(x, y, {upper: false, open: false, hingeLeft: doorPlacement.hingeLeft, edgeLeft: doorPlacement.edgeLeft});
            setBlockState(x, y - 1, {upper: true, open: false, hingeLeft: doorPlacement.hingeLeft, edgeLeft: doorPlacement.edgeLeft});
        } else if (blockTypes[id].slab) {
            setBlockState(x, y, {top: !!(support && support.top)});
        } else if (blockTypes[id].leaves) {
            setBlockState(x, y, {persistent: true});
        } else if (blockTypes[id].stair && support) {
            setBlockState(x, y, {left: !!support.left, upsideDown: !!support.upsideDown});
        } else if (blockTypes[id].log && support && support.axis === "x") {
            setBlockState(x, y, {axis: "x"});
        } else if (id === ladderId) {
            setBlockState(x, y, {support: getLadderSupport(x, y, support)});
        } else if (id === 29) {
            setBlockState(x, y, {support: getTorchSupport(x, y, support)});
        }
        return true;
    };

    var cellLoaded = function(x, y) {
        return inWorld(x, y) && !!chunks[floor(x / chunkSize)] &&
            (!generationActive || x < generationMinX || x > generationMaxX);
    };

    var canWaterEnter = function(x, y, id) {
        if (!cellLoaded(x, y)) {
            return false;
        }
        if (id === undefined) {
            id = blockAt(x, y);
        }
        return !isLava(id) && (id === 0 || id === 29 || blockTypes[id].cropAge !== undefined || blockTypes[id].snowLayers > 0 || (blockTypes[id].replaceable && id !== waterSource));
    };

    var fallingBlockQueue = [];
    var pendingFallingBlocks = {};
    var scheduleFallingBlock = function(x, y) {
        if (!cellLoaded(x, y) || !blockTypes[blockAt(x, y)].falling) {
            return;
        }
        var key = blockKey(x, y);
        if (!pendingFallingBlocks[key]) {
            pendingFallingBlocks[key] = true;
            fallingBlockQueue.push({x: x, y: y, key: key, tick: simulationTicks + 2});
        }
    };
    var fallingBlockCanPass = function(x, y) {
        if (!inWorld(x, y)) {
            return false;
        }
        var id = blockAt(x, y);
        return id === 0 || isWater(id) || !!blockTypes[id].replaceable;
    };
    var updateFallingBlocks = function() {
        var count = 0;
        while (fallingBlockQueue.length && fallingBlockQueue[0].tick <= simulationTicks && count < 100) {
            var entry = fallingBlockQueue.shift();
            delete pendingFallingBlocks[entry.key];
            var id = blockAt(entry.x, entry.y);
            if (cellLoaded(entry.x, entry.y) && blockTypes[id].falling && fallingBlockCanPass(entry.x, entry.y + 1)) {
                var state = copyData(blockStates[entry.key]);
                if (setBlock(entry.x, entry.y, 0)) {
                    entities.push(new FallingBlock(entry.x, entry.y, id, state));
                }
            }
            count++;
        }
    };

    var scheduleWater = function(x, y) {
        var key = blockKey(x, y);
        if (cellLoaded(x, y) && !pendingWater[key] && isWater(blockAt(x, y))) {
            pendingWater[key] = true;
            waterQueue.push({x: x, y: y, key: key, tick: simulationTicks + waterTickDelay});
        }
    };

    var waterDropDistance = function(x, y, direction) {
        for (var distance = 0; distance <= 4 && canWaterEnter(x, y); distance++, x += direction) {
            if (canWaterEnter(x, y + 1)) {
                return distance;
            }
        }
        return Infinity;
    };

    var waterSpreadsToward = function(x, y, direction) {
        if (!canWaterEnter(x + direction, y) || canWaterEnter(x, y + 1)) {
            return false;
        }
        return waterDropDistance(x + direction, y, direction) <= waterDropDistance(x - direction, y, -direction);
    };

    var writeWater = function(x, y, id) {
        var replaced = blockAt(x, y);
        if (!setBlock(x, y, id)) {
            return false;
        }
        if (blockTypes[replaced].cropAge !== undefined) {
            dropCrop(x, y, replaced);
        } else if (replaced === 29 || (blockTypes[replaced].plant && replaced !== 22)) {
            dropItem(blockTypes[replaced].name, 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, 0);
        }
        return true;
    };

    var updateWaterCell = function(x, y) {
        var id = blockAt(x, y);
        if (!cellLoaded(x, y) || !isWater(id)) {
            return;
        }
        if (id !== waterSource) {
            var left = blockAt(x - 1, y);
            var right = blockAt(x + 1, y);
            var below = blockAt(x, y + 1);
            if (left === waterSource && right === waterSource && (blockTypes[below].solid || below === waterSource)) {
                id = waterSource;
            } else if (isWater(blockAt(x, y - 1))) {
                id = fallingWater;
            } else {
                id = fallingWater;
                if (isWater(left) && waterSpreadsToward(x - 1, y, 1)) {
                    id = min(id, left === fallingWater ? waterSource + 1 : left + 1);
                }
                if (isWater(right) && waterSpreadsToward(x + 1, y, -1)) {
                    id = min(id, right === fallingWater ? waterSource + 1 : right + 1);
                }
                if (id === fallingWater) {
                    if ((x % chunkSize === 0 && !cellLoaded(x - 1, y)) ||
                            ((x + 1) % chunkSize === 0 && !cellLoaded(x + 1, y))) {
                        return;
                    }
                    setBlock(x, y, 0);
                    return;
                }
            }
            if (id !== blockAt(x, y)) {
                writeWater(x, y, id);
            }
        }
        var belowId = blockAt(x, y + 1);
        if (canWaterEnter(x, y + 1, belowId)) {
            if (belowId !== fallingWater) {
                writeWater(x, y + 1, fallingWater);
            }
            return;
        }
        var next = id === fallingWater ? waterSource + 1 : id + 1;
        if (next >= fallingWater) {
            return;
        }
        for (var dir = -1; dir <= 1; dir += 2) {
            var target = blockAt(x + dir, y);
            if ((!isWater(target) || next < target && target !== fallingWater) && waterSpreadsToward(x, y, dir)) {
                writeWater(x + dir, y, next);
            }
        }
    };

    var updateWater = function() {

        var stop = min(waterQueue.length, waterQueueHead + 96);
        var started = millis();
        var first = waterQueueHead;
        while (waterQueueHead < stop && waterQueue[waterQueueHead].tick <= simulationTicks &&
                (waterQueueHead === first || millis() - started < 3)) {
            var entry = waterQueue[waterQueueHead++];
            delete pendingWater[entry.key];
            updateWaterCell(entry.x, entry.y);
        }
        if (waterQueueHead === waterQueue.length || waterQueueHead >= 4096) {
            waterQueue = waterQueue.slice(waterQueueHead);
            waterQueueHead = 0;
        }
    };

    var lavaQueue = [];
    var lavaQueueHead = 0;
    var pendingLava = {};
    var scheduleLava = function(x, y) {
        var key = blockKey(x, y);
        if (cellLoaded(x, y) && !pendingLava[key] && isLava(blockAt(x, y))) {
            pendingLava[key] = true;
            lavaQueue.push({x: x, y: y, key: key, tick: simulationTicks + 30});
        }
    };
    var resolveLavaContact = function(x, y) {
        var id = blockAt(x, y);
        if (isLava(id) && (isWater(blockAt(x - 1, y)) || isWater(blockAt(x + 1, y)) ||
                isWater(blockAt(x, y - 1)))) {
            if (setBlock(x, y, id === lavaSource ? obsidianId : 20)) {
                spawnSteamBurst(x, y);
                return true;
            }
        }
        return false;
    };
    var canLavaEnter = function(x, y, id) {
        if (!cellLoaded(x, y)) {
            return false;
        }
        id = id === undefined ? blockAt(x, y) : id;
        return !isWater(id) && (id === 0 || id === 29 || blockTypes[id].replaceable && id !== lavaSource);
    };
    var lavaDropDistance = function(x, y, direction) {
        for (var distance = 0; distance <= 2 && canLavaEnter(x, y); distance++, x += direction) {
            if (canLavaEnter(x, y + 1) || isWater(blockAt(x, y + 1))) {
                return distance;
            }
        }
        return Infinity;
    };
    var lavaSpreadsToward = function(x, y, direction) {
        if (!canLavaEnter(x + direction, y) || canLavaEnter(x, y + 1) || isWater(blockAt(x, y + 1))) {
            return false;
        }
        return lavaDropDistance(x + direction, y, direction) <= lavaDropDistance(x - direction, y, -direction);
    };
    var updateLavaCell = function(x, y) {
        var id = blockAt(x, y);
        if (!cellLoaded(x, y) || !isLava(id) || resolveLavaContact(x, y)) {
            return;
        }
        if (id !== lavaSource) {
            var left = blockAt(x - 1, y);
            var right = blockAt(x + 1, y);
            if (isLava(blockAt(x, y - 1))) {
                id = fallingLava;
            } else {
                id = fallingLava;
                if (isLava(left) && lavaSpreadsToward(x - 1, y, 1)) {
                    id = min(id, left === fallingLava ? lavaSource + 1 : left + 1);
                }
                if (isLava(right) && lavaSpreadsToward(x + 1, y, -1)) {
                    id = min(id, right === fallingLava ? lavaSource + 1 : right + 1);
                }
                if (id === fallingLava) {
                    setBlock(x, y, 0);
                    return;
                }
            }
            if (id !== blockAt(x, y)) {
                setBlock(x, y, id);
            }
        }
        var below = blockAt(x, y + 1);
        if (isWater(below)) {
            if (setBlock(x, y + 1, 3)) {
                spawnSteamBurst(x, y + 1);
            }
            return;
        }
        if (canLavaEnter(x, y + 1, below)) {
            if (below !== fallingLava) {
                setBlock(x, y + 1, fallingLava);
            }
            return;
        }
        var next = id === fallingLava ? lavaSource + 1 : id + 1;
        if (next >= fallingLava) {
            return;
        }
        for (var direction = -1; direction <= 1; direction += 2) {
            var target = blockAt(x + direction, y);
            if ((!isLava(target) || next < target && target !== fallingLava) && lavaSpreadsToward(x, y, direction)) {
                setBlock(x + direction, y, next);
            }
        }
    };
    var updateLava = function() {
        var stop = min(lavaQueue.length, lavaQueueHead + 96);
        var started = millis();
        var first = lavaQueueHead;
        while (lavaQueueHead < stop && lavaQueue[lavaQueueHead].tick <= simulationTicks &&
                (lavaQueueHead === first || millis() - started < 3)) {
            var entry = lavaQueue[lavaQueueHead++];
            delete pendingLava[entry.key];
            updateLavaCell(entry.x, entry.y);
        }
        if (lavaQueueHead === lavaQueue.length || lavaQueueHead >= 4096) {
            lavaQueue = lavaQueue.slice(lavaQueueHead);
            lavaQueueHead = 0;
        }
    };
    var lavaHeight = function(id, x, y) {
        if (id === fallingLava || isLava(blockAt(x, y - 1))) {
            return 1;
        }
        return (8 - 2 * (id - lavaSource)) / 9;
    };
    var lavaCornerHeight = function(id, x, y, direction) {
        var height = lavaHeight(id, x, y);
        var neighbor = blockAt(x + direction, y);
        if (isLava(neighbor)) {
            var adjacent = lavaHeight(neighbor, x + direction, y);
            return max(height, adjacent) === 1 ? 1 : (height + adjacent) / 2;
        }
        return height;
    };

    var waterHeight = function(id, x, y) {
        if (id === fallingWater || isWater(blockAt(x, y - 1))) {
            return 1;
        }
        return (8 - (id - waterSource)) / 9;
    };

    var waterCornerHeight = function(id, x, y, direction) {
        var height = waterHeight(id, x, y);
        var neighbor = blockAt(x + direction, y);
        if (isWater(neighbor)) {
            var adjacent = waterHeight(neighbor, x + direction, y);
            return max(height, adjacent) === 1 ? 1 : (height + adjacent) / 2;
        }
        return height;
    };

    var waterAtPoint = function(px, py) {
        var x = floor(px / tileSize);
        var y = floor(py / tileSize);
        var id = blockAt(x, y);
        if (!isWater(id)) {
            return false;
        }
        var left = waterCornerHeight(id, x, y, -1);
        var right = waterCornerHeight(id, x, y, 1);
        var height = left + (right - left) * (px / tileSize - x);
        return py / tileSize - y >= 1 - height;
    };

    var waterMotionAt = function(px, py) {
        if (!waterAtPoint(px, py)) {
            return null;
        }
        var x = floor(px / tileSize);
        var y = floor(py / tileSize);
        var id = blockAt(x, y);
        var ownLevel = id === fallingWater ? waterSource : id;
        return {x: constrain(horizontalWaterMotion(x, y, ownLevel), -1, 1), y: id === fallingWater ? 1 : 0};
    };

    var waterSideDrop = function(x, y, ownLevel) {
        var neighbor = blockAt(x, y);
        if (isWater(neighbor)) {
            return (neighbor === fallingWater ? waterSource : neighbor) - ownLevel;
        }
        if (canWaterEnter(x, y, neighbor)) {
            var lower = blockAt(x, y + 1);
            if (isWater(lower)) {
                return (lower === fallingWater ? waterSource : lower) + 8 - ownLevel;
            }
        }
        return 0;
    };

    var horizontalWaterMotion = function(x, y, ownLevel) {
        return waterSideDrop(x + 1, y, ownLevel) - waterSideDrop(x - 1, y, ownLevel);
    };

    var entityWaterCurrent = function(entity, minimumPush) {
        var inset = 0.001;
        var feet = (entity.y + entity.h) / tileSize - inset;
        var left = floor(entity.x / tileSize + inset);
        var right = ceil((entity.x + entity.w) / tileSize - inset);
        var top = floor(entity.y / tileSize + inset);
        var bottom = ceil(feet) - 1;
        var depth = 0;
        var contacts = 0;
        var pushX = 0;
        var pushY = 0;
        for (var x = left; x < right; x++) {
            for (var y = bottom; y >= top; y--) {
                var id = blockAt(x, y);
                if (!isWater(id)) {
                    continue;
                }
                var above = isWater(blockAt(x, y - 1));
                var amount = id === fallingWater ? 8 : 8 - (id - waterSource);
                var height = above ? 1 : amount / 9;
                var surface = y + 1 - height;
                var overlap = feet - surface;
                if (overlap < 0) {
                    continue;
                }
                depth = max(depth, overlap);
                contacts++;
                var ownLevel = id === fallingWater ? waterSource : id;
                var motion = horizontalWaterMotion(x, y, ownLevel);
                var flowX = motion === 0 ? 0 : (motion > 0 ? 1 : -1);
                var flowY = 0;
                if (id === fallingWater && (blockTypes[blockAt(x - 1, y)].solid ||
                        blockTypes[blockAt(x + 1, y)].solid || blockTypes[blockAt(x - 1, y - 1)].solid ||
                        blockTypes[blockAt(x + 1, y - 1)].solid)) {
                    flowY = 6;
                    var length = sqrt(flowX * flowX + flowY * flowY);
                    flowX /= length;
                    flowY /= length;
                }
                var weight = depth < 0.4 ? depth : 1;
                pushX += flowX * weight;
                pushY += flowY * weight;
            }
        }
        if (contacts === 0) {
            return null;
        }
        var pushScale = 0.014 / contacts;
        var pushLength = sqrt(pushX * pushX + pushY * pushY);
        if (minimumPush && abs(entity.vx) < 0.003 * tileSize && pushLength > 0 && pushLength * pushScale < 0.0045) {
            pushScale = 0.0045 / pushLength;
        }
        return {x: pushX * pushScale * tileSize, y: pushY * pushScale * tileSize, depth: depth};
    };

    var eyesInWater = function(entity) {
        var eyeHeight = entity.sneaking ? 1.27 : entity.eyeHeight || 1.62;
        return waterAtPoint(entity.x + entity.w / 2, entity.y + entity.h - eyeHeight * tileSize);
    };

    var changingDoor = false;
    var breakBlock = function(x, y) {
        if (!inWorld(x, y) || blockAt(x, y) === 0 || isWater(blockAt(x, y))) {
            return false;
        }
        var id = blockAt(x, y);
        if (blockTypes[id].bed) {
            var bedState = blockStates[blockKey(x, y)];
            var bedOtherX = x + (bedState ? bedState.bedOffset : 0);
            if (bedOtherX !== x && blockTypes[blockAt(bedOtherX, y)].bed &&
                    blockTypes[blockAt(bedOtherX, y)].name === blockTypes[id].name) {
                setBlock(bedOtherX, y, 0);
            }
            if (!setBlock(x, y, 0)) {
                return false;
            }
        } else if (blockTypes[id].door) {
            var doorState = blockStates[blockKey(x, y)];
            var otherY = y + (doorState && doorState.upper ? 1 : -1);
            changingDoor = true;
            try {
                if (blockAt(x, otherY) === id) {
                    setBlock(x, otherY, 0);
                }
                if (!setBlock(x, y, 0)) {
                    return false;
                }
            } finally {
                changingDoor = false;
            }
        } else if (!setBlock(x, y, 0)) {
            return false;
        }
        spawnBlockParticles(x, y, id);
        return true;
    };

    var getBlockState = function(x, y) {
        if (!inWorld(x, y)) {
            return null;
        }
        return copyData(blockStates[blockKey(x, y)]);
    };

    var setBlockState = function(x, y, state) {
        if (!inWorld(x, y) || blockAt(x, y) === 0) {
            return false;
        }
        var key = blockKey(x, y);
        var id = blockAt(x, y);
        var oldOpacity = lightOpacity(id, x, y);
        if (sameState(getBlockState(x, y), state)) {
            return false;
        }
        if (state === null) {
            delete blockStates[key];
        } else {
            blockStates[key] = copyData(state);
        }
        blockRevisions[key] = (blockRevisions[key] || 0) + 1;
        if (blockTypes[id].log) {
            var section = getSubchunk(x, y, false);
            if (section) {
                section.meshRevision = (section.meshRevision || 0) + 1;
            }
        }
        if (oldOpacity !== lightOpacity(id, x, y)) {
            invalidateLighting(x, x);
        }
        notifyNeighbors(x, y, id, id);
        return true;
    };

    var getBlockEntity = function(x, y) {
        if (!inWorld(x, y)) {
            return null;
        }
        return copyData(blockEntities[blockKey(x, y)]);
    };

    var setBlockEntity = function(x, y, data) {
        if (!inWorld(x, y) || blockAt(x, y) === 0) {
            return false;
        }
        var key = blockKey(x, y);
        if (blockAt(x, y) === chestId) {
            var currentChest = chestAt(x, y);
            if (!currentChest || data && (data.type !== "chest" || !Array.isArray(data.slots) || data.slots.length !== 27)) {
                return false;
            }
            var replacementSlots = data ? copyData(data.slots) : newChest().slots;
            for (var chestSlot = 0; chestSlot < replacementSlots.length; chestSlot++) {
                var stack = replacementSlots[chestSlot];
                if (stack !== null && (!stack || !itemTypes.hasOwnProperty(stack.id) || stack.count !== floor(stack.count) ||
                        stack.count < 1 || stack.count > itemTypes[stack.id].maxStack)) {
                    return false;
                }
            }
            currentChest.slots = replacementSlots;
            return true;
        }
        if (blockAt(x, y) === furnaceBlockId) {
            var previousLight = blockEmission(furnaceBlockId, x, y);
            var furnace = data === null ? newFurnace() : copyData(data);
            if (!validFurnaceData(furnace)) {
                return false;
            }
            blockEntities[key] = furnace;
            if (previousLight !== blockEmission(furnaceBlockId, x, y)) {
                invalidateLighting(x, x);
            }
            return true;
        }
        if (data === null) {
            delete blockEntities[key];
        } else {
            blockEntities[key] = copyData(data);
        }
        return true;
    };

    var stairProfile = function(state) {
        return stairProfiles[state ? (state.left ? 1 : 0) + (state.upsideDown ? 2 : 0) : 0];
    };

    var slabShapes = function(state) {
        if (state && state.double) {
            return [[0, 0, 1, 1]];
        }
        return state && state.top ? [[0, 0, 1, 0.5]] : [[0, 0.5, 1, 1]];
    };

    var fenceCollisionShapes = function(x, y) {
        var leftType = blockTypes[blockAt(x - 1, y)];
        var rightType = blockTypes[blockAt(x + 1, y)];
        var leftConnection = leftType.fence || leftType.fenceGate || leftType.solid && !leftType.shapes;
        var rightConnection = rightType.fence || rightType.fenceGate || rightType.solid && !rightType.shapes;
        return [[leftConnection ? 0 : 0.375, -0.5, rightConnection ? 1 : 0.625, 1]];
    };

    var blockShapes = function(x, y) {
        var type = blockTypes[blockAt(x, y)];
        if (type.chest) {
            var chest = chestAt(x, y);
            return [[chest && chest.partner < 0 ? 0 : 1 / 16, 2 / 16,
                chest && chest.partner > 0 ? 1 : 15 / 16, 1]];
        }
        if (type.fenceGate) {
            var gateState = blockStates[blockKey(x, y)];
            return gateState && gateState.open ? [] : type.shapes;
        }
        if (type.fence) {
            return fenceCollisionShapes(x, y);
        }
        if (type.door) {
            var state = blockStates[blockKey(x, y)];
            return state && state.open ? [] : [doorClosedShape(state)];
        }
        if (type.stair) {
            return stairProfile(blockStates[blockKey(x, y)]).shapes;
        }
        if (type.slab) {
            return slabShapes(blockStates[blockKey(x, y)]);
        }
        if (type.shapes) {
            return type.shapes;
        }
        if (type.solid) {
            return [[0, 0, 1, 1]];
        }
        return [];
    };

    var entityBlockIsSolid = function(x, y, collidesWithNaturalTrees) {
        return blockTypes[blockAt(x, y)].solid && (collidesWithNaturalTrees || !naturalTreeAt(x, y));
    };

    var getCollisionBoxes = function(left, top, right, bottom, ignoreNaturalTrees) {
        var boxes = [];
        var epsilon = 0.0000001;
        var minX = floor(left / tileSize);
        var maxX = floor((right - epsilon) / tileSize);
        var minY = floor(top / tileSize);
        var maxY = floor((bottom - epsilon) / tileSize) + 1;
        for (var y = minY; y <= maxY; y++) {
            for (var x = minX; x <= maxX; x++) {
                if (ignoreNaturalTrees && naturalTreeAt(x, y)) {
                    continue;
                }
                var shapes = blockShapes(x, y);
                for (var i = 0; i < shapes.length; i++) {
                    var shape = shapes[i];
                    boxes.push({
                        blockX: x,
                        blockY: y,
                        left: (x + shape[0]) * tileSize,
                        top: (y + shape[1]) * tileSize,
                        right: (x + shape[2]) * tileSize,
                        bottom: (y + shape[3]) * tileSize,
                        bed: !!blockTypes[blockAt(x, y)].bed
                    });
                }
            }
        }
        return boxes;
    };

    var naturalTreeTops = function(left, top, right, bottom) {
        var tops = [];
        var minX = floor(left / tileSize);
        var maxX = floor((right - 0.0000001) / tileSize);
        var minY = floor(top / tileSize);
        var maxY = floor(bottom / tileSize);
        for (var y = minY; y <= maxY; y++) {
            for (var x = minX; x <= maxX; x++) {
                if (naturalTreeAt(x, y) && !blockTypes[blockAt(x, y - 1)].solid) {
                    tops.push({left: x * tileSize, right: (x + 1) * tileSize, top: y * tileSize});
                }
            }
        }
        return tops;
    };

    var overlaps = function(left, top, right, bottom, box) {
        return right > box.left && left < box.right && bottom > box.top && top < box.bottom;
    };

    var lightOpacity = function(id, x, y) {
        if (id === 0 || id === glassBlockId) {
            return 0;
        }
        if (isWater(id)) {

            return 0;
        }
        if (blockTypes[id] && blockTypes[id].leaves) {
            return 1;
        }
        var type = blockTypes[id];
        if (type && type.slab && x !== undefined && y !== undefined) {
            var state = blockStates[blockKey(x, y)];
            return state && state.double ? 15 : 0;
        }
        if (type && type.farmland) {
            return 16;
        }
        if (!type || !type.solid || type.shapes || type.stair) {
            return 0;
        }
        return 15;
    };

    var lightInColumn = function(columns, x, y) {
        var column = columns[x];
        return column && column[y] || 0;
    };

    var invalidateLighting = function(firstX, lastX) {
        lightingDrawRevision++;
        var torch = lighting.heldTorch;
        if (torch && firstX <= torch.x + torch.level && lastX >= torch.x - torch.level) {
            lighting.heldTorch = null;
        }
        if (lighting.geometry) {
            for (var x = firstX; x <= lastX; x++) {
                delete lighting.geometry[x];
            }
        }
        var minX = max(worldMinX, firstX - 15);
        var maxX = min(worldMaxX, lastX + 15);
        lighting.minX = lighting.minX === null ? minX : min(lighting.minX, minX);
        lighting.maxX = lighting.maxX === null ? maxX : max(lighting.maxX, maxX);
        lighting.dirty = true;
    };

    var startLighting = function() {
        var minX = lighting.sky ? max(worldMinX, lighting.minX) : worldMinX;
        var maxX = lighting.sky ? min(worldMaxX, lighting.maxX) : worldMaxX;
        lighting.minX = null;
        lighting.maxX = null;
        lighting.dirty = false;
        if (minX > maxX) {
            return;
        }
        var size = (maxX - minX + 3) * worldHeight;
        var sky = [];
        for (var i = 0; i < size; i++) {
            sky.push(0);
        }
        lighting.pending = {
            sky: sky,
            block: sky.slice(),
            opacity: sky.slice(),
            skyQueue: [],
            blockQueue: [],
            skyHead: 0,
            blockHead: 0,
            column: minX,
            minX: minX,
            maxX: maxX,
            boundaryAdded: false,
            commitColumn: null
        };
    };

    var propagateLight = function(values, queue, head, opacity, budget) {
        var limit = values.length - worldHeight;
        var stop = head + budget;
        while (head < queue.length && head < stop) {
            var index = queue[head++];
            var value = values[index];
            if (value <= 1) {
                continue;
            }
            var row = index % worldHeight;
            for (var direction = 0; direction < 4; direction++) {
                var neighbor = index;
                if (direction === 0) {
                    neighbor -= worldHeight;
                } else if (direction === 1) {
                    neighbor += worldHeight;
                } else if (direction === 2 && row > 0) {
                    neighbor--;
                } else if (direction === 3 && row < worldHeight - 1) {
                    neighbor++;
                } else {
                    continue;
                }
                if (neighbor < worldHeight || neighbor >= limit || values[neighbor] >= value - 1) {
                    continue;
                }
                var attenuation = opacity[neighbor];

                if (direction === 3 && opacity[index] === 16 || direction === 2 && attenuation === 16) {
                    continue;
                }
                if (attenuation === 16) {
                    attenuation = 1;
                }
                var next = value - attenuation;
                if (next > values[neighbor]) {
                    values[neighbor] = next;
                    queue.push(neighbor);
                }
            }
        }
        return head;
    };

    var updateLighting = function() {
        if (!lighting.pending && lighting.dirty) {
            startLighting();
        }
        var work = lighting.pending;
        if (!work) {
            return;
        }
        var end = min(work.maxX + 1, work.column + 16);
        var geometry = lighting.geometry || (lighting.geometry = {});
        for (var x = work.column; x < end; x++) {
            var column = geometry[x];
            if (!column) {
                column = {sky: [], opacity: [], emitters: []};
                var sunlight = 15;
                var aboveFarmland = false;
                for (var y = 0; y < worldHeight; y++) {
                    var id = blockAt(x, y);
                    var opacity = lightOpacity(id, x, y);
                    sunlight = aboveFarmland ? 0 : max(0, sunlight - (opacity === 16 ? 0 : opacity));
                    aboveFarmland = opacity === 16;
                    column.sky[y] = sunlight;
                    column.opacity[y] = max(1, opacity);
                    var emission = blockEmission(id, x, y);
                    if (emission > 0) {
                        column.emitters.push([y, emission]);
                    }
                }
                geometry[x] = column;
            }
            var offset = (x - work.minX + 1) * worldHeight;
            var hasLeftColumn = x > work.minX;
            for (var row = 0; row < worldHeight; row++) {
                var index = offset + row;
                var directSky = column.sky[row];
                work.sky[index] = directSky;
                work.opacity[index] = column.opacity[row];
                if (hasLeftColumn) {

                    var leftIndex = index - worldHeight;
                    var leftSunlight = work.sky[leftIndex];
                    if (leftSunlight - (work.opacity[index] === 16 ? 1 : work.opacity[index]) > directSky) {
                        work.skyQueue.push(leftIndex);
                    } else if (directSky - (work.opacity[leftIndex] === 16 ? 1 : work.opacity[leftIndex]) > leftSunlight) {
                        work.skyQueue.push(index);
                    }
                }
            }
            for (var i = 0; i < column.emitters.length; i++) {
                var emitter = column.emitters[i];
                var emitterIndex = offset + emitter[0];
                work.block[emitterIndex] = emitter[1];
                work.blockQueue.push(emitterIndex);
            }
        }
        work.column = end;
        if (work.column <= work.maxX) {
            return;
        }
        if (!work.boundaryAdded) {
            for (var side = -1; side <= 1; side += 2) {
                var boundaryX = side < 0 ? work.minX - 1 : work.maxX + 1;
                if (!lighting.sky || boundaryX < worldMinX || boundaryX > worldMaxX) {
                    continue;
                }
                var boundaryOffset = (boundaryX - work.minX + 1) * worldHeight;
                for (var boundaryY = 0; boundaryY < worldHeight; boundaryY++) {
                    var boundaryIndex = boundaryOffset + boundaryY;
                    var sky = lightInColumn(lighting.sky, boundaryX, boundaryY);
                    var block = lightInColumn(lighting.block, boundaryX, boundaryY);
                    if (sky) {
                        work.sky[boundaryIndex] = sky;
                        work.skyQueue.push(boundaryIndex);
                    }
                    if (block) {
                        work.block[boundaryIndex] = block;
                        work.blockQueue.push(boundaryIndex);
                    }
                }
            }
            work.boundaryAdded = true;
        }
        work.skyHead = propagateLight(work.sky, work.skyQueue, work.skyHead, work.opacity, 10000);
        work.blockHead = propagateLight(work.block, work.blockQueue, work.blockHead, work.opacity, 10000);
        if (work.skyHead < work.skyQueue.length || work.blockHead < work.blockQueue.length) {
            return;
        }
        var firstLighting = !lighting.sky;
        if (firstLighting) {
            lighting.sky = {};
            lighting.block = {};
        }
        if (work.commitColumn === null) {
            work.commitColumn = work.minX;
        }
        var commitEnd = firstLighting ? work.maxX + 1 : min(work.maxX + 1, work.commitColumn + 16);
        for (var commitX = max(work.commitColumn, worldMinX); commitX < commitEnd && commitX <= worldMaxX; commitX++) {
            var commitOffset = (commitX - work.minX + 1) * worldHeight;
            lighting.sky[commitX] = work.sky.slice(commitOffset, commitOffset + worldHeight);
            lighting.block[commitX] = work.block.slice(commitOffset, commitOffset + worldHeight);
        }
        lightingDrawRevision++;
        work.commitColumn = commitEnd;
        if (work.commitColumn > work.maxX) {
            lighting.pending = null;
        }
    };

    var daylightFactor = function(ticks) {
        var phase = ((ticks % 24000) / 24000 + 0.75) % 1;
        var eased = (phase * 2 + (1 - cos(phase * 180)) / 2) / 3;
        return constrain(cos(eased * 360) * 2 + 0.5, 0, 1);
    };

    var updateSkyDarkness = function() {
        var daylight = daylightFactor(worldClock.ticks);
        worldClock.skyDarkness = floor((1 - daylight * (1 - weather.intensity * 0.3125)) * 11);
    };

    var updateHeldTorch = function() {
        var main = selectedStack();
        var off = offhand[0];
        if (player.health <= 0 || !(main && main.id === "torch" || off && off.id === "torch")) {
            lighting.heldTorch = null;
            return;
        }
        var x = floor((player.x + player.w / 2) / tileSize);
        var y = floor((player.y + player.h * 0.55) / tileSize);
        var previous = lighting.heldTorch;
        if (previous && previous.x === x && previous.y === y) {
            return;
        }
        var level = blockTypes[29].lightLevel;
        var columns = {};
        var queue = [[x, y, level]];
        columns[x] = {};
        columns[x][y] = level;
        for (var i = 0; i < queue.length; i++) {
            var cell = queue[i];
            var next = cell[2] - 1;
            if (next <= 0) {
                continue;
            }
            for (var direction = 0; direction < 4; direction++) {
                var nx = cell[0] + (direction === 0 ? -1 : direction === 1 ? 1 : 0);
                var ny = cell[1] + (direction === 2 ? -1 : direction === 3 ? 1 : 0);
                if (!inWorld(nx, ny) || lightInColumn(columns, nx, ny) >= next) {
                    continue;
                }
                var opacity = lightOpacity(blockAt(nx, ny), nx, ny);
                if (opacity === 15 || direction === 2 && opacity === 16 ||
                        direction === 3 && lightOpacity(blockAt(cell[0], cell[1]), cell[0], cell[1]) === 16) {
                    continue;
                }
                var column = columns[nx] || (columns[nx] = {});
                column[ny] = next;
                queue.push([nx, ny, next]);
            }
        }
        lighting.heldTorch = {x: x, y: y, level: level, columns: columns};
    };

    var blockLightAt = function(x, y, showHeldTorch) {
        var level = lighting.block ? lightInColumn(lighting.block, x, y) : 0;
        var torch = lighting.heldTorch;
        if (showHeldTorch && torch && abs(x - torch.x) + abs(y - torch.y) < torch.level) {
            level = max(level, lightInColumn(torch.columns, x, y));
        }
        return level;
    };

    var lightAt = function(x, y, showHeldTorch) {
        var skyDarkness = worldClock.skyDarkness;
        if (y < 0) {
            return 15 - skyDarkness;
        }
        if (!lighting.sky || x < worldMinX || x > worldMaxX || y >= worldHeight) {
            return lighting.sky ? 0 : 15 - skyDarkness;
        }
        return max(0, max(lightInColumn(lighting.sky, x, y) - skyDarkness, blockLightAt(x, y, showHeldTorch)));
    };

    var visibleLightAt = function(x, y) {
        var light = lightAt(x, y, true);
        if (lightOpacity(blockAt(x, y), x, y) >= 15) {
            light = max(light, lightAt(x - 1, y, true));
            light = max(light, lightAt(x + 1, y, true));
            if (!blockTypes[blockAt(x, y - 1)].farmland) {
                light = max(light, lightAt(x, y - 1, true));
            }
            light = max(light, lightAt(x, y + 1, true));
        }
        return light;
    };

    var blockLightForDrawing = function(x, y) {
        var level = blockLightAt(x, y, true);
        if (lightOpacity(blockAt(x, y), x, y) >= 15) {
            level = max(level, blockLightAt(x - 1, y, true));
            level = max(level, blockLightAt(x + 1, y, true));
            if (!blockTypes[blockAt(x, y - 1)].farmland) {
                level = max(level, blockLightAt(x, y - 1, true));
            }
            level = max(level, blockLightAt(x, y + 1, true));
        }
        return level;
    };

    var frameLightStyles = {};
    var lightStyleAt = function(x, y) {
        var key = x + "," + y;
        var cached = frameLightStyles[key];
        if (cached !== undefined) {
            return cached;
        }
        var level = visibleLightAt(x, y);
        var style = level < 15 && level > 0 && level === blockLightForDrawing(x, y) ? level + 16 : level;
        frameLightStyles[key] = style;
        return style;
    };

    var lightBrightness = function(level, warm) {
        var brightness = level / (60 - 3 * level);
        if (!warm && level > 0 && worldClock.skyDarkness > 0) {
            brightness += (1 - brightness) * 0.012 * worldClock.skyDarkness / 11;
        }
        brightness = warm ? 1 - pow(1 - brightness, 1.65) : brightness;
        return brightness + (1 - brightness) * (settings.brightness / 100) * 0.35;
    };

    var exposedFaceLight = function(x, y) {
        var level = lightAt(x, y, true);
        var warm = level > 0 && level < 15 && level === blockLightAt(x, y, true);
        return level + (warm ? 16 : 0);
    };

    var waterLightStyle = function(x, y, style) {
        if (style < 16) {
            return style;
        }
        var depth = 0;
        while (depth < 4 && isWater(blockAt(x, y - depth))) {
            depth++;
        }
        var level = style % 16;
        var warm = style >= 16;

        level = max(0, level - floor((depth + 1) / 2));
        return level + (warm && level > 0 ? 16 : 0);
    };

    var lightingRuns = null;
    var renderLighting = function(startX, endX, startY, endY) {
        var key = startX + "," + endX + "," + startY + "," + endY;
        var darkness = worldClock.skyDarkness;
        if (!lightingRuns || lightingRuns.key !== key || lightingRuns.revision !== lightingDrawRevision ||
                lightingRuns.darkness !== darkness || lightingRuns.heldTorch !== lighting.heldTorch) {
            var runs = [];
            for (var y = startY; y <= endY; y++) {
                var x = startX;
                while (x <= endX) {
                    var style = lightStyleAt(x, y);
                    if (isWater(blockAt(x, y))) {
                        style = waterLightStyle(x, y, style);
                    }
                    var end = x + 1;
                    while (end <= endX) {
                        var nextStyle = lightStyleAt(end, y);
                        if (isWater(blockAt(end, y))) {
                            nextStyle = waterLightStyle(end, y, nextStyle);
                        }
                        if (nextStyle !== style) {
                            break;
                        }
                        end++;
                    }
                    var level = style % 16;
                    if (level < 15) {
                        var warm = style >= 16;
                        var brightness = lightBrightness(level, warm);
                        runs.push({x: x, end: end, y: y, shade: round((1 - brightness) * 255),
                            glow: warm ? round(22 * (level / 14) * brightness) : 0, warm: warm});
                    }
                    x = end;
                }
            }
            lightingRuns = {key: key, revision: lightingDrawRevision, darkness: darkness,
                heldTorch: lighting.heldTorch, runs: runs};
        }
        noStroke();
        var cachedRuns = lightingRuns.runs;
        for (var i = 0; i < cachedRuns.length; i++) {
            var run = cachedRuns[i];
            var tileTop = round(run.y * tileSize - camera.y);
            var top = round(tileTop * camera.zoom);
            var bottom = round((tileTop + tileSize) * camera.zoom);
            var left = round(round(run.x * tileSize - camera.x) * camera.zoom);
            var right = round(round(run.end * tileSize - camera.x) * camera.zoom);
            fill(0, 0, 0, run.shade);
            rect(left, top, right - left, bottom - top);
            if (run.warm) {
                fill(255, 158, 64, run.glow);
                rect(left, top, right - left, bottom - top);
            }
        }
    };

    var fireFuel = function(id) {
        var type = blockTypes[id];
        if (!type || !id) {
            return 0;
        }
        var name = type.name;
        if (type.tnt) {
            return 15;
        }
        if (name.indexOf("crimson_") === 0 || name.indexOf("warped_") === 0) {
            return 0;
        }
        if (type.leaves) {
            return 60;
        }
        if (name.indexOf("wool") >= 0) {
            return 30;
        }
        if (type.log || type.wood || name.indexOf("planks") >= 0 || type.fence || type.fenceGate ||
                name.indexOf("_slab") >= 0 && type.texture && type.texture.indexOf("planks") >= 0 ||
                name.indexOf("_stairs") >= 0 && type.texture && type.texture.indexOf("planks") >= 0 ||
                type.door && name.indexOf("iron") < 0 || type.ladder) {
            return 20;
        }
        if (type.plant && !type.crop) {
            return 60;
        }
        return 0;
    };
    var fireHasFuel = function(x, y) {
        return fireFuel(blockAt(x - 1, y)) || fireFuel(blockAt(x + 1, y)) ||
            fireFuel(blockAt(x, y - 1)) || fireFuel(blockAt(x, y + 1));
    };
    var fireCanStay = function(x, y) {
        return inWorld(x, y) && (hasFullTopSupport(x, y + 1) || fireHasFuel(x, y));
    };
    var placeFire = function(x, y) {
        if (!inWorld(x, y) || !cellLoaded(x, y) || blockAt(x, y) !== 0 || !fireCanStay(x, y)) {
            return false;
        }
        return setBlock(x, y, fireId);
    };
    var fireContact = function(entity) {
        var left = floor(entity.x / tileSize);
        var right = floor((entity.x + entity.w - 0.0001) / tileSize);
        var top = floor(entity.y / tileSize);
        var bottom = floor((entity.y + entity.h - 0.0001) / tileSize);
        for (var y = top; y <= bottom; y++) {
            for (var x = left; x <= right; x++) {
                if (blockAt(x, y) === fireId) {
                    return true;
                }
            }
        }
        return false;
    };
    var updateFire = function() {
        var work = min(64, fireQueue.length - fireQueueHead);
        for (var i = 0; i < work; i++) {
            var fire = fireQueue[fireQueueHead++];
            var key = blockKey(fire.x, fire.y);
            if (scheduledFire[key] !== fire) {
                continue;
            }
            if (!cellLoaded(fire.x, fire.y)) {
                fireQueue.push(fire);
                continue;
            }
            if (blockAt(fire.x, fire.y) !== fireId) {
                delete scheduledFire[key];
                continue;
            }
            if (fire.due > simulationTicks) {
                fireQueue.push(fire);
                continue;
            }
            var x = fire.x;
            var y = fire.y;
            var fuel = fireHasFuel(x, y);
            if (!fireCanStay(x, y) || weather.raining && precipitationAt(x, y) === "rain" &&
                    precipitationTop(x) > y && random(1) < 0.3 || !fuel && fire.age >= 3 && random(1) < 0.25 ||
                    fire.age >= 15 && random(1) < 0.25) {
                setBlock(x, y, 0);
                delete scheduledFire[key];
                continue;
            }
            if (fuel) {
                for (var direction = 0; direction < 4; direction++) {
                    var bx = x + (direction === 0 ? -1 : direction === 1 ? 1 : 0);
                    var by = y + (direction === 2 ? -1 : direction === 3 ? 1 : 0);
                    var chance = fireFuel(blockAt(bx, by));
                    if (chance && random(300) < chance) {
                        if (blockTypes[blockAt(bx, by)].tnt) {
                            primeTnt(bx, by, 80, null);
                            continue;
                        }
                        breakBlock(bx, by);
                        if (random(1) < 0.5) {
                            placeFire(bx, by);
                        }
                    }
                }
                for (var sy = y - 4; sy <= y + 1; sy++) {
                    for (var sx = x - 1; sx <= x + 1; sx++) {
                        if (blockAt(sx, sy) === 0 && fireHasFuel(sx, sy) && random(100) < 5) {
                            placeFire(sx, sy);
                        }
                    }
                }
            }
            fire.age = min(15, fire.age + floor(random(3)));
            fire.due = simulationTicks + 30 + floor(random(10));
            fireQueue.push(fire);
        }
        if (fireQueueHead > 256 && fireQueueHead * 2 > fireQueue.length) {
            fireQueue = fireQueue.slice(fireQueueHead);
            fireQueueHead = 0;
        }
    };

    var randomTickSpeed = 3;
    var randomTickRadius = 128;

    var leavesConnectedToLog = function(x, y) {
        var queue = [{
            x: x,
            y: y,
            distance: 0
        }];
        var visited = {};
        visited[blockKey(x, y)] = true;
        var head = 0;
        while (head < queue.length) {
            var current = queue[head++];
            if (current.distance >= 6) {
                continue;
            }
            for (var direction = 0; direction < 4; direction++) {
                var nx = current.x + (direction === 0 ? -1 : (direction === 1 ? 1 : 0));
                var ny = current.y + (direction === 2 ? -1 : (direction === 3 ? 1 : 0));
                var id = blockAt(nx, ny);
                if (blockTypes[id].log) {
                    return true;
                }
                var key = blockKey(nx, ny);
                if (blockTypes[id].leaves && !visited[key]) {
                    visited[key] = true;
                    queue.push({
                        x: nx,
                        y: ny,
                        distance: current.distance + 1
                    });
                }
            }
        }
        return false;
    };

    var grassRandomTick = function(x, y) {
        if (!lighting.sky || lighting.dirty || lighting.pending) {
            return;
        }
        var above = blockAt(x, y - 1);
        if (lightOpacity(above, x, y - 1) >= 15 || blockTypes[above].snowLayers > 1 ||
                (!blockTypes[above].snowLayers && lightAt(x, y - 1) < 4)) {
            setBlock(x, y, 2);
            return;
        }
        if (lightAt(x, y - 1) < 9) {
            return;
        }
        for (var i = 0; i < 4; i++) {
            var dx = floor(random(3)) - 1;
            var dy = floor(random(5)) - 1;
            var dz = floor(random(3)) - 1;
            var targetX = x + dx;
            var targetY = y + dy;
            var cover = blockAt(targetX, targetY - 1);
            if (dz === 0 && inWorld(targetX, targetY) && blockAt(targetX, targetY) === 2 &&
                    lightOpacity(cover, targetX, targetY - 1) < 15 && (blockTypes[cover].snowLayers || 0) <= 1 && lightAt(targetX, targetY - 1) >= 4) {
                setBlock(targetX, targetY, 1);
            }
        }
    };

    var dropLeafLoot = function(x, y, tree, mined, fortune) {
        var level = constrain(floor(fortune || 0), 0, 3);
        var stickChances = [1 / 50, 1 / 45, 1 / 40, 1 / 30];
        var appleChances = [1 / 200, 1 / 180, 1 / 160, 1 / 120];
        var saplingChances = tree.saplingChance === 0.025 ? [1 / 40, 1 / 36, 1 / 32, 1 / 24] :
            [tree.saplingChance || 1 / 20, 1 / 16, 1 / 12, 1 / 10];
        var sticks = random(1) < stickChances[level] ? 1 + floor(random(2)) : 0;
        var apple = tree.apples && random(1) < appleChances[level];
        var sapling = !tree.hanging && random(1) < saplingChances[level];
        var dropX = (x + 0.375) * tileSize;
        var dropY = (y + 0.35) * tileSize;
        var velocityY = (mined ? -0.14 : -0.05) * tileSize;
        if (sticks) {
            dropItem("stick", sticks, dropX, dropY, mined ? random(-0.04, 0.04) * tileSize : 0, velocityY);
        }
        if (apple) {
            dropItem("apple", 1, dropX, dropY, mined ? random(-0.04, 0.04) * tileSize : 0, velocityY);
        }
        if (sapling) {
            dropItem(tree.plantItem, 1, dropX, dropY, mined ? random(-0.04, 0.04) * tileSize : 0, velocityY);
        }
    };

    var leavesRandomTick = function(x, y) {
        var state = blockStates[blockKey(x, y)];
        if (state && state.persistent) {
            return;
        }
        var tree = blockTypes[blockAt(x, y)].leaves;
        if (tree && !leavesConnectedToLog(x, y) && setBlock(x, y, 0)) {
            dropLeafLoot(x, y, tree, false);
        }
    };

    var growSapling = function(x, y) {
        var tree = blockTypes[blockAt(x, y)].sapling;
        if (!tree) {
            return;
        }
        var state = getBlockState(x, y);
        if (!state || !state.readyToGrow) {
            setBlockState(x, y, {readyToGrow: true});
            return;
        }
        var wide = false;
        if (tree.pairRequired || tree.tallPair) {
            var otherX = blockAt(x - 1, y) === tree.sapling ? x - 1 : x + 1;
            wide = blockAt(otherX, y) === tree.sapling;
            if (wide) {
                x = min(x, otherX);
            } else if (tree.pairRequired) {
                return;
            }
        }
        var soil = blockAt(x, y + 1);
        var otherSoil = wide ? blockAt(x + 1, y + 1) : soil;
        if ((soil !== 1 && soil !== 2) || (otherSoil !== 1 && otherSoil !== 2)) {
            return;
        }
        var tiles = treeTiles(tree, x, y + 1, wide, random(1));
        for (var i = 0; i < tiles.length; i++) {
            var tile = tiles[i];
            if (!cellLoaded(tile.x, tile.y)) {
                return;
            }
            var existing = blockAt(tile.x, tile.y);
            var baseSapling = tile.y === y && (tile.x === x || wide && tile.x === x + 1) && existing === tree.sapling;
            if ((existing && existing !== 22 && existing !== 28 && !baseSapling) ||
                    (tile.id !== tree.hanging && !canPlaceBlock(tile.x, tile.y, tile.id))) {
                return;
            }
        }
        for (var j = 0; j < tiles.length; j++) {
            var grownTile = tiles[j];
            if (setBlock(grownTile.x, grownTile.y, grownTile.id) &&
                    (grownTile.id === tree.log || grownTile.id === tree.leaves)) {
                setBlockState(grownTile.x, grownTile.y, {naturalTree: "grown:" + x + "," + y});
            }
        }
    };

    var saplingRandomTick = function(x, y) {
        if (lighting.sky && !lighting.dirty && !lighting.pending && lightAt(x, y - 1) >= 9 && random(7) < 1) {
            growSapling(x, y);
        }
    };

    blockTypes[1].randomTick = grassRandomTick;
    for (var tickTree = 0; tickTree < treeNames.length; tickTree++) {
        var tickSpecies = trees[treeNames[tickTree]];
        blockTypes[tickSpecies.leaves].randomTick = leavesRandomTick;
        blockTypes[tickSpecies.sapling].randomTick = saplingRandomTick;
    }

    var farmlandRandomTick = function(x, y) {
        if (blockTypes[blockAt(x, y - 1)].solid) {
            setBlock(x, y, 2);
            return;
        }
        var hydrated = weather.raining && precipitationAt(x, y - 1) === "rain" && precipitationTop(x) >= y;
        for (var dx = -4; dx <= 4 && !hydrated; dx++) {
            hydrated = isWater(blockAt(x + dx, y)) || isWater(blockAt(x + dx, y - 1));
        }
        var id = blockAt(x, y);
        if (hydrated) {
            setBlock(x, y, wetFarmland);
            delete blockStates[blockKey(x, y)];
        } else if (id === wetFarmland) {
            var state = blockStates[blockKey(x, y)];
            var moisture = state && state.moisture ? state.moisture - 1 : 6;
            if (moisture > 0) {
                setBlockState(x, y, {moisture: moisture});
            } else {
                setBlock(x, y, dryFarmland);
            }
        } else if (blockTypes[blockAt(x, y - 1)].cropAge === undefined) {
            setBlock(x, y, 2);
        }
    };

    var wheatRandomTick = function(x, y) {
        if (!lighting.sky || lighting.dirty || lighting.pending || lightAt(x, y, false) < 9) {
            return;
        }
        var strength = blockAt(x, y + 1) === wetFarmland ? 4 : 2;
        for (var dx = -1; dx <= 1; dx += 2) {
            var soil = blockAt(x + dx, y + 1);
            strength += soil === wetFarmland ? 0.75 : (soil === dryFarmland ? 0.25 : 0);
        }
        if (random(floor(25 / strength) + 1) < 1 &&
                (blockTypes[blockAt(x, y)].crop.maxAge !== 3 || random(3) >= 1)) {
            setBlock(x, y, blockAt(x, y) + 1);
        }
    };
    blockTypes[dryFarmland].randomTick = farmlandRandomTick;
    blockTypes[wetFarmland].randomTick = farmlandRandomTick;
    for (var cropTickIndex = 0; cropTickIndex < cropNames.length; cropTickIndex++) {
        var tickingCrop = crops[cropNames[cropTickIndex]];
        for (var cropStage = 0; cropStage < tickingCrop.maxAge; cropStage++) {
            blockTypes[tickingCrop.start + cropStage].randomTick = wheatRandomTick;
        }
    }

    var sugarCaneCanStay = function(x, y) {
        var below = blockAt(x, y + 1);
        if (below === sugarCaneId) {
            return true;
        }
        var soil = blockTypes[below].name;
        return (below === 1 || below === 2 || below === 17 || soil === "red_sand" || soil === "coarse_dirt" ||
                soil === "podzol" || soil === "rooted_dirt" || soil === "moss_block" || soil === "mud" || soil === "muddy_mangrove_roots") &&
            (isWater(blockAt(x - 1, y + 1)) || isWater(blockAt(x + 1, y + 1)));
    };
    blockTypes[sugarCaneId].randomTick = function(x, y) {
        if (!sugarCaneCanStay(x, y)) {
            if (setBlock(x, y, 0)) {
                dropItem("sugar_cane", 1, (x + 0.375) * tileSize, (y + 0.35) * tileSize, 0, 0);
            }
            return;
        }
        if (blockAt(x, y - 1) !== 0) {
            return;
        }
        var height = 1;
        while (height < 3 && blockAt(x, y + height) === sugarCaneId) {
            height++;
        }
        if (height >= 3) {
            return;
        }
        var state = getBlockState(x, y);
        var age = state && state.age || 0;
        if (age >= 15) {
            if (setBlock(x, y - 1, sugarCaneId)) {
                setBlockState(x, y, {age: 0});
            }
        } else {
            setBlockState(x, y, {age: age + 1});
        }
    };
    var updateRandomTicks = function() {
        if (!player || randomTickSpeed <= 0) {
            return;
        }
        var playerX = (player.x + player.w / 2) / tileSize;
        var firstChunk = floor((playerX - randomTickRadius) / chunkSize);
        var lastChunk = floor((playerX + randomTickRadius) / chunkSize);
        for (var chunkX = firstChunk; chunkX <= lastChunk; chunkX++) {
            var centerX = chunkX * chunkSize + chunkSize / 2;
            if (abs(centerX - playerX) >= randomTickRadius) {
                continue;
            }
            var chunk = chunks[chunkX];
            if (!chunk) {
                continue;
            }
            var sectionIds = Object.keys(chunk.subchunks);
            for (var sectionIndex = 0; sectionIndex < sectionIds.length; sectionIndex++) {
                var sectionY = +sectionIds[sectionIndex];
                var section = chunk.subchunks[sectionY];
                if (!section || section.randomTickCount <= 0) {
                    continue;
                }
                for (var attempt = 0; attempt < randomTickSpeed; attempt++) {
                    var choice = floor(random(4096));
                    var localX = choice % 16;
                    var localZ = floor(choice / 16) % 16;
                    var localY = floor(choice / 256);
                    if (localZ !== 0) {
                        continue;
                    }
                    var x = chunkX * chunkSize + localX;
                    var y = sectionY * subchunkSize + localY;
                    if (!inWorld(x, y)) {
                        continue;
                    }
                    var id = blockAt(x, y);
                    var handler = blockTypes[id].randomTick;
                    if (handler) {
                        handler(x, y);
                    }
                }
            }
        }
    };

    var precipitationTop = function(x) {
        if (precipitationHeightCache.hasOwnProperty(x)) {
            return precipitationHeightCache[x];
        }
        var y = 0;
        while (y < worldHeight) {
            var id = blockAt(x, y);
            if (blockTypes[id].solid || isWater(id) || isLava(id)) {
                break;
            }
            y++;
        }
        if (precipitationHeightCacheSize >= 4096) {
            precipitationHeightCache = {};
            precipitationHeightCacheSize = 0;
        }
        precipitationHeightCache[x] = y;
        precipitationHeightCacheSize++;
        return y;
    };

    var precipitationSurface = function(x, localX) {
        var y = precipitationTop(x);
        if (y >= worldHeight) {
            return y;
        }
        var id = blockAt(x, y);
        if (isWater(id) || isLava(id)) {
            var left = isWater(id) ? waterCornerHeight(id, x, y, -1) : lavaCornerHeight(id, x, y, -1);
            var right = isWater(id) ? waterCornerHeight(id, x, y, 1) : lavaCornerHeight(id, x, y, 1);
            return y + 1 - (left + (right - left) * localX);
        }
        var type = blockTypes[id];
        if (type && type.farmland) {
            return y + 1 / 16;
        }
        var shapes = blockShapes(x, y);
        var highest = 1;
        for (var i = 0; i < shapes.length; i++) {
            if (localX >= shapes[i][0] && localX <= shapes[i][2]) {
                highest = min(highest, shapes[i][1]);
            }
        }
        return y + highest;
    };

    var settleSnow = function(x, surface, duringWeather) {
        var y = surface - 1;
        var limit = weather.snowAccumulationHeight;
        if (!limit || !inWorld(x, y) || !canSupportSnow(x, y) ||
                precipitationAt(x, y) !== "snow" || blockLightAt(x, y, false) >= 10 ||
                blockTypes[blockAt(x, surface)].snowLayers) {
            return false;
        }
        var id = blockAt(x, y);
        var layers = blockTypes[id].snowLayers || 0;
        if ((id && !layers) || layers >= limit) {
            return false;
        }
        var next = snowLayerIds[layers + 1];
        if (duringWeather) {
            return setBlock(x, y, next);
        }
        writeBlock(x, y, next);
        return true;
    };

    var updateWeather = function() {
        weather.previousIntensity = weather.intensity;
        weather.intensity = constrain(weather.intensity + (weather.raining ? 0.01 : -0.01), 0, 1);
        for (var splashIndex = weather.splashes.length - 1; splashIndex >= 0; splashIndex--) {
            weather.splashes[splashIndex].age++;
            if (weather.splashes[splashIndex].age >= 8) {
                weather.splashes.splice(splashIndex, 1);
            }
        }
        weather.remaining--;
        if (weather.remaining <= 0) {
            weather.raining = !weather.raining;
            weather.remaining = weather.raining ? 12000 + floor(random(12001)) : 12000 + floor(random(168001));
        }
        if (weather.intensity > 0 && player) {
            var attempts = floor(3 * weather.intensity * weather.intensity);
            var playerColumn = floor((player.x + player.w / 2) / tileSize);
            for (var attempt = 0; attempt < attempts; attempt++) {
                var splashX = playerColumn + floor(generationRandom(simulationTicks, attempt, 95) * 21) - 10;
                if (splashX < worldMinX || splashX > worldMaxX) {
                    continue;
                }
                var splashY = precipitationTop(splashX);
                if (splashY < worldHeight && precipitationAt(splashX, max(0, splashY - 1)) === "rain") {
                    var splashOffset = generationRandom(simulationTicks, attempt, 96);
                    var splashBlock = blockAt(splashX, splashY);
                    if (isLava(splashBlock)) {
                        var lavaLeft = lavaCornerHeight(splashBlock, splashX, splashY, -1);
                        var lavaRight = lavaCornerHeight(splashBlock, splashX, splashY, 1);
                        var lavaSurface = splashY + 1 - (lavaLeft + (lavaRight - lavaLeft) * splashOffset);
                        spawnSteamParticle((splashX + splashOffset) * tileSize, lavaSurface * tileSize, false);
                    } else {
                        var splashSurface = precipitationSurface(splashX, splashOffset);
                        weather.splashes.push({
                            x: (splashX + splashOffset) * tileSize,
                            y: splashSurface * tileSize,
                            age: 0
                        });
                    }
                }
            }
        }
        if (weather.raining && player && weather.snowAccumulationHeight > 0 && simulationTicks % 40 === 0) {
            var x = floor((player.x + player.w / 2) / tileSize) + floor(random(65)) - 32;
            if (x >= worldMinX && x <= worldMaxX) {
                settleSnow(x, precipitationTop(x), true);
            }
        }
    };

    var texturePixel = function(definition, x, y) {
        if (!definition || !definition.palette) {
            return null;
        }
        if (!definition.data) {
            var row = definition.pixels && definition.pixels[y];
            return row ? definition.palette[row.charAt(x)] : null;
        }
        var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
        var offset = (y * definition.width + x) * definition.stride;
        var index = 0;
        for (var digit = 0; digit < definition.stride; digit++) {
            index = index * 64 + alphabet.indexOf(definition.data.charAt(offset + digit));
        }
        var value = definition.palette[index];
        if (!value) {
            return null;
        }
        var decoded = definition.decodedPalette || (definition.decodedPalette = []);
        if (!decoded[index]) {
            decoded[index] = [parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16),
                parseInt(value.slice(6, 8), 16), parseInt(value.slice(0, 2), 16)];
        }
        return decoded[index];
    };

    var shieldAssets = {ready: false, front: null, back: null, faces: null};
    var prepareShieldFace = function(definition, sourceX, sourceY, faceWidth, faceHeight) {
        var resolution = 8;
        var graphic = createGraphics(faceWidth * resolution, faceHeight * resolution, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < faceHeight; y++) {
            for (var x = 0; x < faceWidth; x++) {
                var pixel = texturePixel(definition, sourceX + x, sourceY + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x * resolution, y * resolution, resolution, resolution);
                }
            }
        }
        return graphic.get();
    };
    var updateShieldAssets = function() {
        var sheet = textureDefinitions.shield_sheet;
        if (shieldAssets.ready || !sheet) {
            return;
        }
        shieldAssets.front = prepareShieldFace(sheet, 1, 1, 12, 22);
        shieldAssets.back = prepareShieldFace(sheet, 14, 1, 12, 22);
        shieldAssets.faces = {
            shieldFront: shieldAssets.front,
            shieldBack: shieldAssets.back,
            shieldLeft: prepareShieldFace(sheet, 13, 1, 1, 22),
            shieldRight: prepareShieldFace(sheet, 0, 1, 1, 22),
            shieldTop: prepareShieldFace(sheet, 1, 0, 12, 1),
            shieldBottom: prepareShieldFace(sheet, 13, 0, 12, 1),
            handleRight: prepareShieldFace(sheet, 26, 6, 6, 6),
            handleFront: prepareShieldFace(sheet, 32, 6, 2, 6),
            handleLeft: prepareShieldFace(sheet, 34, 6, 6, 6),
            handleBack: prepareShieldFace(sheet, 40, 6, 2, 6),
            handleTop: prepareShieldFace(sheet, 32, 0, 2, 6),
            handleBottom: prepareShieldFace(sheet, 34, 0, 2, 6)
        };
        itemTypes.shield.heldModel = {
            faces: shieldAssets.faces,
            idleTurn: 96,
            activeTurn: 0,
            idlePitch: 0,
            activePitch: -25,
            idleRoll: -89,
            activeRoll: 0,
            armPitch: 31,
            restOffset: [0, -1.5, 0],
            blockOffset: [0, 0, 0],
            pieces: [
                {name: "handle", offset: [0, 0, 0], size: [2, 6, 6]},
                {name: "shield", offset: [0, -3, 3.5], size: [12, 22, 1]}
            ]
        };
        var icon = createGraphics(tileSize, tileSize, P2D);
        icon.noSmooth();
        icon.background(0, 0, 0, 0);
        icon.image(shieldAssets.front, 9, 3, 14, 26);
        textures.shield = icon.get();
        shieldAssets.ready = true;
    };

    var playerFaceResolution = 8;
    var skinAssets = {
        status: "idle",
        retryAt: 0,
        definition: null,
        images: {},
        parts: [],
        index: 0,
        ready: false
    };
    var setupSkin = function(definition) {
        if (!definition || definition.width !== 64 || definition.height !== 64 || definition.stride !== 2 || !definition.palette || !definition.data || definition.data.length !== 8192) {
            return false;
        }
        skinAssets.definition = definition;
        var armWidth = definition.model === "slim" ? 3 : 4;
        var boxes = [
            ["head", 0, 0, 8, 8, 8], ["hat", 32, 0, 8, 8, 8],
            ["body", 16, 16, 8, 4, 12], ["jacket", 16, 32, 8, 4, 12],
            ["rightArm", 40, 16, armWidth, 4, 12], ["rightSleeve", 40, 32, armWidth, 4, 12],
            ["leftArm", 32, 48, armWidth, 4, 12], ["leftSleeve", 48, 48, armWidth, 4, 12],
            ["rightLeg", 0, 16, 4, 4, 12], ["rightPants", 0, 32, 4, 4, 12],
            ["leftLeg", 16, 48, 4, 4, 12], ["leftPants", 0, 48, 4, 4, 12]
        ];
        skinAssets.parts = [];
        for (var i = 0; i < boxes.length; i++) {
            var box = boxes[i];
            var name = box[0];
            var u = box[1], v = box[2], w = box[3], d = box[4], h = box[5];
            skinAssets.parts.push(
                [name + "Right", u, v + d, d, h],
                [name + "Front", u + d, v + d, w, h],
                [name + "Left", u + d + w, v + d, d, h],
                [name + "Back", u + 2 * d + w, v + d, w, h],
                [name + "Top", u + d, v, w, d],
                [name + "Bottom", u + d + w, v, w, d]
            );
        }
        skinAssets.index = 0;
        skinAssets.status = "building";
        return true;
    };
    var updateSkinAssets = function() {
        if (skinAssets.ready) {
            return;
        }
        if ((skinAssets.status === "idle" || skinAssets.status === "error") && millis() >= skinAssets.retryAt) {
            if (!hasBankLoader()) {
                return;
            }
            skinAssets.status = "loading";
            try {
                loadBankScript(assetBase + "environment/skin-bank.js", function(incoming) {
                    if (!setupSkin(incoming)) {
                        skinAssets.status = "error";
                        skinAssets.retryAt = millis() + 5000;
                    }
                }, function() {
                    skinAssets.status = "error";
                    skinAssets.retryAt = millis() + 5000;
                });
            } catch (error) {
                skinAssets.status = "error";
                skinAssets.retryAt = millis() + 5000;
            }
        }
        if (skinAssets.status !== "building") {
            return;
        }
        var part = skinAssets.parts[skinAssets.index];
        var graphic = createGraphics(part[3] * playerFaceResolution, part[4] * playerFaceResolution, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < part[4]; y++) {
            for (var x = 0; x < part[3]; x++) {
                var pixel = texturePixel(skinAssets.definition, part[1] + x, part[2] + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x * playerFaceResolution, y * playerFaceResolution,
                        playerFaceResolution, playerFaceResolution);
                }
            }
        }
        skinAssets.images[part[0]] = graphic.get();
        skinAssets.index++;
        if (skinAssets.index >= skinAssets.parts.length) {
            skinAssets.ready = true;
            skinAssets.status = "ready";
        }
    };

    var updateWeatherAssets = function() {
        if (weatherAssets.status === "ready") {
            return;
        }
        if ((weatherAssets.status === "idle" || weatherAssets.status === "error") && millis() >= weatherAssets.retryAt) {
            if (!hasBankLoader()) {
                return;
            }
            weatherAssets.status = "loading";
            try {
                loadBankScript(assetBase + "environment/weather-bank.js", function(incoming) {
                    if (!incoming || !incoming.rain || !incoming.splash_0 || !incoming.splash_1 || !incoming.splash_2 || !incoming.splash_3) {
                        weatherAssets.status = "error";
                        weatherAssets.retryAt = millis() + 5000;
                        return;
                    }
                    weatherAssets.definitions = incoming;
                    weatherAssets.names = ["rain", "splash_0", "splash_1", "splash_2", "splash_3"];
                    if (incoming.bubble) {
                        weatherAssets.names.push("bubble");
                    }
                    weatherAssets.index = 0;
                    weatherAssets.row = 0;
                    weatherAssets.status = "building";
                }, function() {
                    weatherAssets.status = "error";
                    weatherAssets.retryAt = millis() + 5000;
                });
            } catch (error) {
                weatherAssets.status = "error";
                weatherAssets.retryAt = millis() + 5000;
            }
        }
        if (weatherAssets.status !== "building") {
            return;
        }
        var name = weatherAssets.names[weatherAssets.index];
        var definition = weatherAssets.definitions[name];
        if (!weatherAssets.graphic) {
            weatherAssets.graphic = createGraphics(definition.width, definition.height, P2D);
            weatherAssets.graphic.background(0, 0, 0, 0);
            weatherAssets.graphic.noStroke();
        }
        var graphic = weatherAssets.graphic;
        var lastRow = min(definition.height, weatherAssets.row + 16);
        for (var y = weatherAssets.row; y < lastRow; y++) {
            for (var x = 0; x < definition.width; x++) {
                var pixel = texturePixel(definition, x, y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x, y, 1, 1);
                }
            }
        }
        weatherAssets.row = lastRow;
        if (lastRow >= definition.height) {
            weatherAssets.images[name] = graphic.get();
            weatherAssets.graphic = null;
            weatherAssets.row = 0;
            weatherAssets.index++;
            if (weatherAssets.index >= weatherAssets.names.length) {
                weatherAssets.status = "ready";
            }
        }
    };

    var updateSkyAssets = function() {
        if (skyAssets.status === "ready") {
            return;
        }
        if ((skyAssets.status === "idle" || skyAssets.status === "error") && millis() >= skyAssets.retryAt) {
            if (!hasBankLoader()) {
                return;
            }
            skyAssets.status = "loading";
            try {
                loadBankScript(assetBase + "environment/sky-bank.js", function(incoming) {
                    if (!incoming || !incoming.sun || !incoming.moon_0) {
                        skyAssets.status = "error";
                        skyAssets.retryAt = millis() + 5000;
                        return;
                    }
                    skyAssets.definitions = incoming;
                    skyAssets.names = ["sun", "moon_0", "moon_1", "moon_2", "moon_3", "moon_4", "moon_5", "moon_6", "moon_7"];
                    skyAssets.index = 0;
                    skyAssets.status = "building";
                }, function() {
                    skyAssets.status = "error";
                    skyAssets.retryAt = millis() + 5000;
                });
            } catch (error) {
                skyAssets.status = "error";
                skyAssets.retryAt = millis() + 5000;
            }
        }
        if (skyAssets.status !== "building") {
            return;
        }
        var name = skyAssets.names[skyAssets.index];
        var definition = skyAssets.definitions[name];
        if (!definition) {
            skyAssets.status = "error";
            skyAssets.retryAt = millis() + 5000;
            return;
        }
        var graphic = createGraphics(definition.width, definition.height, P2D);
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < definition.height; y++) {
            for (var x = 0; x < definition.width; x++) {
                var pixel = texturePixel(definition, x, y);
                if (pixel && pixel[3] > 0) {
                    var brightness = max(pixel[0], max(pixel[1], pixel[2]));
                    if (brightness > 0) {
                        var opacity = pixel[3] * brightness / 255;
                        graphic.fill(round(pixel[0] * 255 / brightness), round(pixel[1] * 255 / brightness), round(pixel[2] * 255 / brightness), round(opacity));
                        graphic.rect(x, y, 1, 1);
                    }
                }
            }
        }
        skyAssets.images[name] = graphic.get();
        skyAssets.index++;
        if (skyAssets.index >= skyAssets.names.length) {
            skyAssets.status = "ready";
        }
    };

    var prepareTexture = function(definition, tintColor, profile, cropTop) {
        var packed = !!definition.data;
        var sourceHeight = packed ? definition.height : definition.pixels.length;
        var sourceWidth = packed ? definition.width : definition.pixels[0].length;
        var top = cropTop || 0;
        var graphics = createGraphics(tileSize, tileSize - top, P2D);
        graphics.background(0, 0, 0, 0);
        graphics.noStroke();
        for (var y = top; y < tileSize; y++) {
            var sourceY = floor(y * sourceHeight / tileSize);
            var narrow = profile && ((y < tileSize / 2) !== (profile.index >= 2));
            var x = narrow && profile.index % 2 === 0 ? tileSize / 2 : 0;
            var right = narrow && profile.index % 2 === 1 ? tileSize / 2 : tileSize;
            while (x < right) {
                var sourceX = floor(x * sourceWidth / tileSize);
                var rgba = texturePixel(definition, sourceX, sourceY);
                var end = x + 1;
                while (end < right && floor(end * sourceWidth / tileSize) === sourceX) {
                    end++;
                }
                if (rgba && rgba[3] !== 0) {
                    if (tintColor) {
                        rgba = [round(rgba[0] * tintColor[0] / 255), round(rgba[1] * tintColor[1] / 255), round(rgba[2] * tintColor[2] / 255), rgba.length > 3 ? rgba[3] : 255];
                    }
                    graphics.fill(rgba[0], rgba[1], rgba[2], rgba.length > 3 ? rgba[3] : 255);
                    graphics.rect(x, y - top, end - x, 1);
                }
                x = end;
            }
        }
        return graphics.get();
    };

    var prepareTextureRegion = function(definition, left, top, regionWidth, regionHeight) {
        if (!definition || !definition.palette) {
            return null;
        }
        var packed = !!definition.data;
        var sourceHeight = packed ? definition.height : definition.pixels.length;
        var sourceWidth = packed ? definition.width : definition.pixels[0].length;
        var graphic = createGraphics(regionWidth, regionHeight, P2D);
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < regionHeight; y++) {
            for (var x = 0; x < regionWidth; x++) {
                var sourceX = floor((left + x) * sourceWidth / tileSize);
                var sourceY = floor((top + y) * sourceHeight / tileSize);
                var pixel = texturePixel(definition, sourceX, sourceY);
                if (pixel && (pixel.length < 4 || pixel[3] > 0)) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel.length > 3 ? pixel[3] : 255);
                    graphic.rect(x, y, 1, 1);
                }
            }
        }
        return graphic.get();
    };

    var textureBankNumber = function(name) {
        return max(0, name.toLowerCase().charCodeAt(0) - 97);
    };

    var requestTextureBankNumber = function(bank) {
        if (!textureBankUrl || !hasBankLoader()) {
            return;
        }
        var bankState = textureBankStatus[bank];
        if (bankState === "loading" || bankState === "ready" || (textureBankRetryAt[bank] && millis() < textureBankRetryAt[bank])) {
            return;
        }
        textureBankStatus[bank] = "loading";
        var file = "blocks-" + String.fromCharCode(97 + bank) + ".js";
        try {
            loadBankScript(textureBankUrl + file, function(incoming) {
                if (!incoming) {
                    textureBankStatus[bank] = "error";
                    textureBankRetryAt[bank] = millis() + 5000;
                    return;
                }
                var names = Object.keys(incoming);
                for (var i = 0; i < names.length; i++) {
                    textureDefinitions[names[i]] = incoming[names[i]];
                }
                textureBankStatus[bank] = "ready";
                for (var j = 0; j < names.length; j++) {
                    requestTexture(names[j]);
                }
            }, function() {
                textureBankStatus[bank] = "error";
                textureBankRetryAt[bank] = millis() + 5000;
            });
        } catch (error) {
            textureBankStatus[bank] = "error";
            textureBankRetryAt[bank] = millis() + 5000;
        }
    };

    var itemTextureNames = {coal: true, charcoal: true, stick: true, wooden_pickaxe: true, wooden_axe: true, wooden_shovel: true, wooden_hoe: true, wooden_sword: true, stone_pickaxe: true, stone_axe: true, stone_shovel: true, stone_hoe: true, stone_sword: true, raw_iron: true, iron_ingot: true, wheat_seeds: true, apple: true};
    var itemBank = {status: "idle", retryAt: 0};

    for (var textureMaterialIndex = 0; textureMaterialIndex < toolMaterialNames.length; textureMaterialIndex++) {
        for (var textureToolIndex = 0; textureToolIndex < toolKinds.length; textureToolIndex++) {
            itemTextureNames[toolMaterialNames[textureMaterialIndex] + "_" + toolKinds[textureToolIndex]] = true;
        }
    }
    itemTextureNames.porkchop = true;
    itemTextureNames.cooked_porkchop = true;
    itemTextureNames.beef = true;
    itemTextureNames.cooked_beef = true;
    itemTextureNames.rotten_flesh = true;
    itemTextureNames.particle_crit = true;
    for (var poofTexture = 0; poofTexture < 8; poofTexture++) {
        itemTextureNames["particle_poof_" + poofTexture] = true;
        itemTextureNames["particle_sweep_" + poofTexture] = true;
    }
    itemTextureNames.bone_meal = true;
    itemTextureNames.bread = true;
    itemTextureNames.wheat = true;
    var foodTextures = ["carrot", "potato", "baked_potato", "poisonous_potato", "beetroot", "beetroot_seeds"];
    for (var foodTextureIndex = 0; foodTextureIndex < foodTextures.length; foodTextureIndex++) {
        itemTextureNames[foodTextures[foodTextureIndex]] = true;
    }
    for (var cropTextureIndex = 1; cropTextureIndex < cropNames.length; cropTextureIndex++) {
        for (var cropTextureStage = 0; cropTextureStage < 4; cropTextureStage++) {
            itemTextureNames[crops[cropNames[cropTextureIndex]].texture + "_stage" + cropTextureStage] = true;
        }
    }
    itemTextureNames.farmland = true;
    itemTextureNames.farmland_moist = true;
    for (var cropTexture = 0; cropTexture <= 7; cropTexture++) {
        itemTextureNames["wheat_stage" + cropTexture] = true;
    }
    itemTextureNames.snowball = true;
    itemTextureNames.wind_charge = true;
    itemTextureNames.bow = true;
    itemTextureNames.arrow = true;
    itemTextureNames.bone = true;
    itemTextureNames.shears = true;
    itemTextureNames.book = true;
    itemTextureNames.enchanted_book = true;
    itemTextureNames.paper = true;
    itemTextureNames.bucket = true;
    itemTextureNames.water_bucket = true;
    itemTextureNames.water_still = true;
    itemTextureNames.water_flow = true;
    itemTextureNames.lava_still = true;
    itemTextureNames.lava_flow = true;
    itemTextureNames.lava_bucket = true;
    itemTextureNames.obsidian = true;
    itemTextureNames.heavy_core = true;
    itemTextureNames.heavy_core_gui = true;
    itemTextureNames.torch_flame_particle = true;
    itemTextureNames.torch_smoke_particle = true;
    for (var orbSize = 0; orbSize < 11; orbSize++) {
        for (var orbPhase = 0; orbPhase < 4; orbPhase++) {
            itemTextureNames["experience_orb_" + orbSize + "_" + orbPhase] = true;
        }
    }

    for (var glyphTextureIndex = 0; glyphTextureIndex < 26; glyphTextureIndex++) {
        itemTextureNames["particle_sga_" + String.fromCharCode(97 + glyphTextureIndex)] = true;
    }
    itemTextureNames.flint_and_steel = true;
    var enchantingTextures = ["enchanting_table_top", "enchanting_table_side", "enchanting_table_bottom",
        "enchanting_book_sheet", "enchanting_panel", "bookshelf", "sugar_cane", "sugar_cane_block",
        "anvil", "anvil_top", "chipped_anvil_top", "damaged_anvil_top", "anvil_panel"];
    for (var enchantingTextureIndex = 0; enchantingTextureIndex < enchantingTextures.length; enchantingTextureIndex++) {
        itemTextureNames[enchantingTextures[enchantingTextureIndex]] = true;
    }

    var requestBank = function(bank, url, receive) {
        if (bank.status === "ready" || bank.status === "loading" || millis() < bank.retryAt || !hasBankLoader()) {
            return;
        }
        bank.status = "loading";
        var fail = function() {
            bank.status = "error";
            bank.retryAt = millis() + 5000;
        };
        try {
            loadBankScript(url, function(incoming) {
                try {
                    receive(incoming);
                    bank.status = "ready";
                } catch (error) {
                    fail();
                }
            }, fail);
        } catch (error) {
            fail();
        }
    };
    var requestItemBank = function() {
        requestBank(itemBank, itemBankUrl, function(incoming) {
            if (!incoming) {
                throw new Error("Item texture bank is empty.");
            }
            var names = Object.keys(incoming);
            for (var i = 0; i < names.length; i++) {
                textureDefinitions[names[i]] = incoming[names[i]];
            }
            for (var j = 0; j < names.length; j++) {
                if (names[j] !== "zombie_skin" && names[j] !== "shield_sheet" && names[j] !== "font_ascii" &&
                        names[j] !== "tooltip_frame" && names[j] !== "tooltip_background" && names[j] !== "font_sga" &&
                        names[j].indexOf("fire_sprite_") !== 0 &&
                        (names[j].indexOf("armor_") !== 0 || names[j].indexOf("_humanoid") < 0)) {
                    requestTexture(names[j]);
                }
            }
        });
    };

    var glintBank = {status: "idle", retryAt: 0};
    var glintCanvas = null;
    var glintBuildFrame = -1;
    var requestGlint = function() {
        requestBank(glintBank, assetBase + "items/enchant-bank.js", function(incoming) {
            var definition = incoming.enchanted_glint_item;
            var graphic = createGraphics(definition.width, definition.height, P2D);
            var context = graphic.externals.context;
            var data = context.createImageData(definition.width, definition.height);
            for (var y = 0; y < definition.height; y++) {
                for (var x = 0; x < definition.width; x++) {
                    var pixel = texturePixel(definition, x, y);
                    var index = (y * definition.width + x) * 4;
                    data.data[index] = pixel[0];
                    data.data[index + 1] = pixel[1];
                    data.data[index + 2] = pixel[2];
                    data.data[index + 3] = pixel[3];
                }
            }
            context.putImageData(data, 0, 0);
            glintCanvas = context.canvas;
        });
    };
    var enchantedTexture = function(texture, stack) {
        if (!texture || !stack || (!itemTypes[stack.id].glint && (!stack.enchantments || !Object.keys(stack.enchantments).length))) {
            return texture;
        }
        if (!glintCanvas) {
            requestGlint();
            return texture;
        }
        var frames = texture.enchantmentFrames || (texture.enchantmentFrames = []);
        var frame = floor(millis() / 180) % 8;
        if (!frames[frame] && glintBuildFrame !== frameCount) {
            glintBuildFrame = frameCount;
            var w = texture.width || 32;
            var h = texture.height || 32;
            var graphic = createGraphics(w, h, P2D);
            graphic.background(0, 0, 0, 0);
            graphic.image(texture, 0, 0, w, h);
            var context = graphic.externals.context;
            var offset = frame / 8;
            context.globalCompositeOperation = "source-atop";
            context.globalAlpha = 0.3;
            for (var row = 0; row < 2; row++) {
                for (var col = 0; col < 2; col++) {
                    context.drawImage(glintCanvas, (col - offset) * w * 2, (row - offset * 0.5) * h * 2, w * 2, h * 2);
                }
            }
            context.globalAlpha = 1;
            context.globalCompositeOperation = "source-over";
            frames[frame] = graphic.get();
        }
        return frames[frame] || texture;
    };
    var goldenAppleBank = {status: "idle", retryAt: 0};
    var requestGoldenAppleBank = function() {
        requestBank(goldenAppleBank, assetBase + "items/golden-apple-bank.js", function(incoming) {
            textureDefinitions.golden_apple = incoming.golden_apple;
            requestTexture("golden_apple");
            var names = Object.keys(incoming);
            for (var i = 0; i < names.length; i++) {
                var name = names[i];
                if (name === "golden_apple") {
                    continue;
                }
                var definition = incoming[name];
                var graphic = createGraphics(definition.width, definition.height, P2D);
                graphic.background(0, 0, 0, 0);
                graphic.noStroke();
                for (var y = 0; y < definition.height; y++) {
                    for (var x = 0; x < definition.width; x++) {
                        var pixel = texturePixel(definition, x, y);
                        if (pixel && pixel[3]) {
                            graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                            graphic.rect(x, y, 1, 1);
                        }
                    }
                }
                hudAssets.images[name] = graphic.get();
            }
        });
    };
    var chestBank = {status: "idle", retryAt: 0};
    var requestChestBank = function() {
        requestBank(chestBank, assetBase + "entities/chest-bank.js", function(incoming) {
            var names = Object.keys(incoming);
            for (var i = 0; i < names.length; i++) {
                textureDefinitions[names[i]] = incoming[names[i]];
            }
            for (var j = 0; j < names.length; j++) {
                requestTexture(names[j]);
            }
        });
    };

    var requestTexture = function(name) {
        if (name === "golden_apple" && !textureDefinitions[name]) {
            requestGoldenAppleBank();
            return;
        }
        if (name && name.indexOf("chest_") === 0 && !textureDefinitions.hasOwnProperty(name)) {
            requestChestBank();
            return;
        }
        if (name === "shield") {
            return;
        }
        var stairSource = stairIconTextures[name] || slabIconTextures[name];
        if (slabIconTextures[name] && !textureDefinitions[slabIconTextures[name]]) {
            requestTexture(slabIconTextures[name]);
            return;
        }
        if (stairSource && !textureDefinitions.hasOwnProperty(name)) {
            if (!textureDefinitions[stairSource]) {
                requestTexture(stairSource);
                return;
            }
            textureDefinitions[name] = textureDefinitions[stairSource];
        }
        if (itemTextureNames[name] && !textureDefinitions.hasOwnProperty(name)) {
            requestItemBank();
            return;
        }
        if (tintVariants[name] && !textureDefinitions.hasOwnProperty(name)) {
            var sourceName = tintVariants[name].source;
            if (!textureDefinitions.hasOwnProperty(sourceName)) {
                requestTexture(sourceName);
                return;
            }
            textureDefinitions[name] = textureDefinitions[sourceName];
        }
        if (biomeTextures[name] && !textureDefinitions.hasOwnProperty(name)) {
            if (!textureDefinitions.hasOwnProperty("grass_block_side_overlay")) {
                requestTexture("grass_block_side_overlay");
                return;
            }
            textureDefinitions[name] = textureDefinitions.grass_block_side_overlay;
        }
        if (name && !textureDefinitions.hasOwnProperty(name)) {
            requestTextureBankNumber(textureBankNumber(name));
            return;
        }
        if (name && textureDefinitions.hasOwnProperty(name) && !loading.queued[name]) {
            loading.queued[name] = true;
            loading.names.push(name);
        }
    };

    var hudAssets = {
        status: "idle",
        retryAt: 0,
        definitions: null,
        images: {},
        names: [],
        index: 0,
        ready: false,
        progressRuns: null
    };

    var requestHudAssets = function() {
        if (hudAssets.status === "loading" || hudAssets.status === "ready" || millis() < hudAssets.retryAt || !hasBankLoader()) {
            return;
        }
        hudAssets.status = "loading";
        try {
            loadBankScript(assetBase + "ui/hud-bank.js", function(incoming) {
                if (!incoming) {
                    hudAssets.status = "error";
                    hudAssets.retryAt = millis() + 5000;
                    return;
                }
                hudAssets.definitions = incoming;
                hudAssets.names = Object.keys(incoming);
                hudAssets.index = 0;
                hudAssets.status = "ready";
            }, function() {
                hudAssets.status = "error";
                hudAssets.retryAt = millis() + 5000;
            });
        } catch (error) {
            hudAssets.status = "error";
            hudAssets.retryAt = millis() + 5000;
        }
    };

    var prepareExperienceBar = function(definition) {
        var runs = [];
        if (!definition) {
            return runs;
        }
        for (var y = 0; y < definition.height; y++) {
            var previous = null;
            for (var x = 0; x < definition.width; x++) {
                var color = texturePixel(definition, x, y);
                if (!color || color[3] === 0) {
                    previous = null;
                } else if (previous && previous.color[0] === color[0] && previous.color[1] === color[1] &&
                        previous.color[2] === color[2] && previous.color[3] === color[3]) {
                    previous.end++;
                } else {
                    previous = {x: x, y: y, end: x + 1, color: color};
                    runs.push(previous);
                }
            }
        }
        return runs;
    };

    var updateHudAssets = function() {
        requestHudAssets();
        if (hudAssets.status !== "ready" || hudAssets.ready) {
            return;
        }
        var name = hudAssets.names[hudAssets.index];
        var definition = hudAssets.definitions[name];
        if (name === "experience_bar_progress") {
            hudAssets.progressRuns = prepareExperienceBar(definition);
        } else if (definition) {
            var graphic = createGraphics(definition.width, definition.height, P2D);
            graphic.background(0, 0, 0, 0);
            graphic.noStroke();
            for (var y = 0; y < definition.height; y++) {
                for (var x = 0; x < definition.width; x++) {
                    var rgba = texturePixel(definition, x, y);
                    if (rgba && rgba[3] > 0) {
                        graphic.fill(rgba[0], rgba[1], rgba[2], rgba[3]);
                        graphic.rect(x, y, 1, 1);
                    }
                }
            }
            hudAssets.images[name] = graphic.get();
            if (name === "heart_full" || name === "heart_half") {
                var whiteGraphic = createGraphics(definition.width, definition.height, P2D);
                whiteGraphic.background(0, 0, 0, 0);
                whiteGraphic.noStroke();
                for (var whiteY = 0; whiteY < definition.height; whiteY++) {
                    for (var whiteX = 0; whiteX < definition.width; whiteX++) {
                        var pixel = texturePixel(definition, whiteX, whiteY);
                        if (pixel && pixel[3] > 0) {
                            whiteGraphic.fill(255, 255, 255, pixel[3]);
                            whiteGraphic.rect(whiteX, whiteY, 1, 1);
                        }
                    }
                }
                hudAssets.images[name + "_white"] = whiteGraphic.get();
            }
        }
        hudAssets.index++;
        if (hudAssets.index >= hudAssets.names.length) {
            hudAssets.ready = true;
        }
    };

    var stairIconsQueued = false;

    var updateTexturePreload = function() {
        var active = itemBank.status === "loading" ? 1 : 0;
        var ready = 0;
        for (var i = 0; i < 26; i++) {
            if (textureBankStatus[i] === "loading") {
                active++;
            } else if (textureBankStatus[i] === "ready") {
                ready++;
            }
        }
        if (itemBank.status !== "ready" && itemBank.status !== "loading" && active < 4) {
            requestItemBank();
            active++;
        }
        for (var bank = 0; bank < 26 && active < 4; bank++) {
            if (textureBankStatus[bank] !== "ready" && textureBankStatus[bank] !== "loading" && (!textureBankRetryAt[bank] || millis() >= textureBankRetryAt[bank])) {
                requestTextureBankNumber(bank);
                active++;
            }
        }
        if (!stairIconsQueued && ready === 26 && itemBank.status === "ready") {
            var stairs = Object.keys(stairIconTextures);
            for (var stair = 0; stair < stairs.length; stair++) {
                requestTexture(stairs[stair]);
            }
            var slabs = Object.keys(slabIconTextures);
            for (var slab = 0; slab < slabs.length; slab++) {
                requestTexture(slabs[slab]);
            }
            stairIconsQueued = true;
        }
        prepareTooltipFont();
        updateShieldAssets();
        updateHudAssets();
        requestGoldenAppleBank();
        requestChestBank();
        requestGlint();
        updateSkinAssets();
        updateWeatherAssets();
        updateSkyAssets();
        return ready === 26 && itemBank.status === "ready" && chestBank.status === "ready" &&
            glintBank.status === "ready" && goldenAppleBank.status === "ready" &&
            cowAssets.status === "ready" && pigAssets.status === "ready" && sheepAssets.status === "ready" &&
            creeperAssets.status === "ready" &&
            !!tooltipFont.glyphs && shieldAssets.ready && hudAssets.ready && skinAssets.ready &&
            weatherAssets.status === "ready" && skyAssets.status === "ready";
    };

    var loadTextures = function(limit) {
        var startedAt = millis();
        var count = 0;
        while (loading.index < loading.names.length && count < limit && (count === 0 || millis() - startedAt < 4)) {
            var name = loading.names[loading.index];
            try {
                var biomeId = biomeTextures[name];
                var tintColor = tintVariants[name] ? tintVariants[name].color : (biomeId ? biomeTypes[biomeId].grassColor : (name === "oak_leaves" ? biomeTypes.plains.foliageColor : (name === "short_grass" ? biomeTypes.plains.grassColor : null)));
                var definition = textureDefinitions[name];
                if (slabIconTextures[name]) {
                    var slabSource = slabIconTextures[name];
                    var slabDefinition = textureDefinitions[slabSource] || definition;
                    var slabTopKey = slabSource + ":top";
                    var slabBottomKey = slabSource + ":bottom";
                    if (!slabFrontImages[slabTopKey]) {
                        slabFrontImages[slabTopKey] = prepareTextureRegion(slabDefinition, 0, 0, tileSize, tileSize / 2);
                    }
                    if (!slabFrontImages[slabBottomKey]) {
                        slabFrontImages[slabBottomKey] = prepareTextureRegion(slabDefinition, 0, tileSize / 2, tileSize, tileSize / 2);
                    }
                    var slabGraphic = createGraphics(tileSize, tileSize, P2D);
                    slabGraphic.background(0, 0, 0, 0);
                    slabGraphic.image(slabFrontImages[slabBottomKey], 0, tileSize / 2);
                    textures[name] = slabGraphic.get();
                } else if (stairIconTextures[name]) {
                    var stairKey = stairIconTextures[name] + ":0";
                    if (!stairFrontImages[stairKey]) {
                        stairFrontImages[stairKey] = prepareTexture(definition, null, stairProfiles[0]);
                    }
                    textures[name] = stairFrontImages[stairKey];
                } else if (name === "enchanting_panel" || name === "enchanting_book_sheet" || name === "anvil_panel" ||
                        name.indexOf("enchant_gui_") === 0 || name.indexOf("anvil_gui_") === 0) {
                    var enchantingGraphic = createGraphics(definition.width, definition.height, P2D);
                    var enchantingContext = enchantingGraphic.externals.context;
                    var enchantingPixels = enchantingContext.createImageData(definition.width, definition.height);
                    for (var imageY = 0; imageY < definition.height; imageY++) {
                        for (var imageX = 0; imageX < definition.width; imageX++) {
                            var imagePixel = texturePixel(definition, imageX, imageY);
                            var pixelOffset = (imageY * definition.width + imageX) * 4;
                            if (imagePixel) {
                                enchantingPixels.data[pixelOffset] = imagePixel[0];
                                enchantingPixels.data[pixelOffset + 1] = imagePixel[1];
                                enchantingPixels.data[pixelOffset + 2] = imagePixel[2];
                                enchantingPixels.data[pixelOffset + 3] = imagePixel[3];
                            }
                        }
                    }
                    enchantingContext.putImageData(enchantingPixels, 0, 0);
                    textures[name] = enchantingGraphic.get();
                } else if (name === "chest_normal" || name === "chest_left" || name === "chest_right") {
                    var atlas = createGraphics(definition.width, definition.height, P2D);
                    atlas.background(0, 0, 0, 0);
                    atlas.noStroke();
                    for (var ay = 0; ay < definition.height; ay++) {
                        for (var ax = 0; ax < definition.width; ax++) {
                            var pixel = texturePixel(definition, ax, ay);
                            if (pixel && pixel[3]) {
                                atlas.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                                atlas.rect(ax, ay, 1, 1);
                            }
                        }
                    }
                    textures[name] = atlas.get();
                } else {
                    textures[name] = definition.animation ? prepareWaterArtwork(definition, name === "water_flow" || name === "lava_flow") : prepareTexture(definition, tintColor);
                }
            } catch (error) {
                if (!startupComplete) {
                    loading.error = "Could not load texture: " + name;
                    return;
                }
                throw new Error("Could not load texture " + name + ": " + (error && error.message ? error.message : String(error)));
            }
            loading.index++;
            count++;
        }
    };

    var prepareWorld = function() {
        if (loading.ready || !createWorld()) {
            return;
        }
        scheduleGeneratedWater(worldMinX, worldMaxX);
        player = new Player(6 * tileSize, (terrainSurface(6) - 3) * tileSize);
        entities.push(player);
        loading.ready = true;
        previousTime = 0;
    };

    var renderLoading = function(progress, message) {
        background(26, 31, 32);
        noStroke();
        fill(37, 44, 43);
        rect(0, height * 0.76, width, height * 0.24);
        fill(80, 92, 67);
        rect(0, height * 0.76, width, 3);
        pixelFont.draw("MINECRAFT 2", width / 2, height * 0.39 - 7, 2, "center", 240, 242, 232, true);
        pixelFont.draw(message, width / 2, height * 0.48 - 4, 1, "center", 185, 194, 178, true);
        var barWidth = min(width - 80, 300);
        var barX = (width - barWidth) / 2;
        var barY = height * 0.55;
        fill(12, 16, 14);
        rect(barX, barY, barWidth, 16);
        fill(77, 109, 59);
        rect(barX + 3, barY + 3, (barWidth - 6) * constrain(progress, 0, 1), 10);
        pixelFont.draw(floor(progress * 100) + "%", width / 2, barY + 27, 1, "center", 185, 194, 178, true);
    };

    var seedTerrainNoise = function(seed) {
        var radix = 16777216;
        var multiplier = 25214903917;
        var lowMultiplier = multiplier % radix;
        var highMultiplier = floor(multiplier / radix);
        var low = (seed & 16777215) ^ lowMultiplier;
        var high = (floor(seed / radix) & 16777215) ^ highMultiplier;
        var next = function(bits) {
            var product = low * lowMultiplier + 11;
            high = (high * lowMultiplier + low * highMultiplier + floor(product / radix)) % radix;
            low = product % radix;
            return floor((high * radix + low) / pow(2, 48 - bits));
        };
        var nextDouble = function() {
            return (next(26) * 134217728 + next(27)) / 9007199254740992;
        };
        noiseOrigin = [nextDouble() * 256, nextDouble() * 256, nextDouble() * 256];
        noisePermutation = [];
        for (var i = 0; i < 256; i++) {
            noisePermutation[i] = i;
        }
        for (var index = 0; index < 256; index++) {
            var bound = 256 - index;
            var bits = next(31);
            var offset;
            if ((bound & (bound - 1)) === 0) {
                offset = floor(bits * bound / 2147483648);
            } else {
                while (bits - bits % bound + bound - 1 >= 2147483648) {
                    bits = next(31);
                }
                offset = bits % bound;
            }
            var other = index + offset;
            var entry = noisePermutation[index];
            noisePermutation[index] = noisePermutation[other];
            noisePermutation[other] = entry;
        }
    };

    var noiseFade = function(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    };

    var noiseGradient = function(hash, x, y, z) {
        var h = hash & 15;
        var u = h < 8 ? x : y;
        var v = h < 4 ? y : (h === 12 || h === 14 ? x : z);
        return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
    };

    var noiseBlend = function(t, a, b) {
        return a + t * (b - a);
    };

    var terrainNoise = function(x, y) {
        if (!noisePermutation) {
            seedTerrainNoise(worldSeed);
        }
        x += noiseOrigin[0];
        y = (y || 0) + noiseOrigin[1];
        var z = noiseOrigin[2];
        var cellX = floor(x);
        var cellY = floor(y);
        var cellZ = floor(z);
        x -= cellX;
        y -= cellY;
        z -= cellZ;

        var p = noisePermutation;
        var a = p[cellX & 255] + cellY;
        var b = p[(cellX + 1) & 255] + cellY;
        var aa = p[a & 255] + cellZ;
        var ab = p[(a + 1) & 255] + cellZ;
        var ba = p[b & 255] + cellZ;
        var bb = p[(b + 1) & 255] + cellZ;
        var u = noiseFade(x);
        var v = noiseFade(y);
        var near = noiseBlend(v,
            noiseBlend(u, noiseGradient(p[aa & 255], x, y, z), noiseGradient(p[ba & 255], x - 1, y, z)),
            noiseBlend(u, noiseGradient(p[ab & 255], x, y - 1, z), noiseGradient(p[bb & 255], x - 1, y - 1, z)));
        var far = noiseBlend(v,
            noiseBlend(u, noiseGradient(p[(aa + 1) & 255], x, y, z - 1), noiseGradient(p[(ba + 1) & 255], x - 1, y, z - 1)),
            noiseBlend(u, noiseGradient(p[(ab + 1) & 255], x, y - 1, z - 1), noiseGradient(p[(bb + 1) & 255], x - 1, y - 1, z - 1)));
        return constrain(0.5 + noiseBlend(noiseFade(z), near, far) * 0.5, 0, 1);
    };

    var seaRow = worldTopY - 63;

    var terrainSurfaceCache = {};
    var terrainSurfaceCacheSize = 0;
    var terrainSurface = function(x) {
        if (terrainSurfaceCache[x] !== undefined) {
            return terrainSurfaceCache[x];
        }
        var continental = (terrainNoise(x * 0.008 + 40) - 0.5) * 30;
        var rolling = (terrainNoise(x * 0.024 + 300) - 0.5) * 16;
        var roughness = terrainNoise(x * 0.012 + 550);
        var ridges = (0.5 - abs(terrainNoise(x * 0.042 + 710) - 0.5)) * max(0, roughness - 0.35) * 18;
        var detail = (terrainNoise(x * 0.09 + 900) - 0.5) * 3;
        var surface = floor(surfaceRow - continental - rolling - ridges - detail);
        var wetTerrain = constrain((abs(x - 6) - 24) / 20, 0, 1);
        if (wetTerrain > 0) {
            var ocean = max(0, 0.48 - terrainNoise(x * 0.005 + 8200));
            var river = max(0, 1 - abs(terrainNoise(x * 0.018 + 9700) - 0.5) / 0.052);
            surface = floor(surface + wetTerrain * ocean * 100);
            surface += floor(wetTerrain * min(1, river * 1.55) * max(0, seaRow + 5 - surface));
        }
        if (terrainSurfaceCacheSize >= 2048) {
            terrainSurfaceCache = {};
            terrainSurfaceCacheSize = 0;
        }
        terrainSurfaceCache[x] = surface;
        terrainSurfaceCacheSize++;
        return surface;
    };

    var generationRandom = function(x, y, salt) {
        var value = sin(x * 127.1 + y * 311.7 + worldSeed * 0.73 + salt * 74.7) * 43758.5453;
        return value - floor(value);
    };

    var oreBands = [
        {ore: 6, attempts: 30, size: 17, low: 136, high: worldTopY},
        {ore: 6, attempts: 20, size: 17, low: 0, high: 192, triangle: true, airDiscard: 0.5},
        {ore: 7, attempts: 90, size: 9, low: 80, high: 384, triangle: true},
        {ore: 7, attempts: 10, size: 9, low: -24, high: 56, triangle: true},
        {ore: 7, attempts: 10, size: 4, low: -64, high: 72},
        {ore: oreDefinitions.copper.stoneId, attempts: 16, size: 10, low: -16, high: 112, triangle: true},
        {ore: oreDefinitions.gold.stoneId, attempts: 4, size: 9, low: -64, high: 32, triangle: true, airDiscard: 0.5},
        {ore: oreDefinitions.gold.stoneId, attempts: 1, chance: 0.5, size: 9, low: -64, high: -48, airDiscard: 0.5},
        {ore: oreDefinitions.redstone.stoneId, attempts: 4, size: 8, low: -64, high: 15},
        {ore: oreDefinitions.redstone.stoneId, attempts: 8, size: 8, low: -96, high: -32, triangle: true},
        {ore: oreDefinitions.lapis.stoneId, attempts: 2, size: 7, low: -32, high: 32, triangle: true},
        {ore: oreDefinitions.lapis.stoneId, attempts: 4, size: 7, low: -64, high: 64, airDiscard: 1},
        {ore: oreDefinitions.diamond.stoneId, attempts: 7, size: 4, low: -144, high: 16, triangle: true, airDiscard: 0.5},
        {ore: oreDefinitions.diamond.stoneId, attempts: 4, size: 8, low: -144, high: 16, triangle: true, airDiscard: 1},
        {ore: oreDefinitions.diamond.stoneId, attempts: 1, chance: 1 / 9, size: 12, low: -144, high: 16, triangle: true, airDiscard: 0.7},
        {ore: oreDefinitions.diamond.stoneId, attempts: 2, size: 8, low: -64, high: -4, airDiscard: 0.5},
        {ore: oreDefinitions.emerald.stoneId, attempts: 100, size: 3, low: -16, high: 480, triangle: true, mountain: true}
    ];
    var tuffId = 31;
    var rawIronBlockId = 32;
    var generationOreChunk = null;
    var generationOrePlan = null;

    var oreRandom = function(chunkX, chunkZ, salt) {
        var state = ((chunkX * 374761393) ^ (chunkZ * 668265263) ^ (salt * 1274126177) ^ worldSeed) >>> 0;
        return function() {
            state = (state * 1664525 + 1013904223) >>> 0;
            return state / 4294967296;
        };
    };

    var oreCenterHeight = function(band, randomOre) {
        var span = band.high - band.low;
        if (!band.triangle) {
            return band.low + floor(randomOre() * (span + 1));
        }
        var half = floor(span / 2);
        return band.low + floor(randomOre() * (half + 1)) + floor(randomOre() * (span - half + 1));
    };

    var undergroundCaveAt = function(x, y, depth) {
        if (depth <= 4 || y >= worldHeight - 5) {
            return false;
        }
        var cave = terrainNoise(x * 0.055 + 120, y * 0.055 + 120);
        var caveDetail = terrainNoise(x * 0.12 + 250, y * 0.12 + 250);
        var tunnel = abs(terrainNoise(x * 0.045 + 4500, y * 0.07 + 4500) - 0.5);
        var caveDepth = min(1, (depth - 4) / 14);
        return cave * 0.7 + caveDetail * 0.3 > 0.76 - caveDepth * 0.11 || (depth > 12 && tunnel < 0.035);
    };
    var caveEntranceCache = {};
    var caveEntranceCount = 0;
    var caveEntranceForRegion = function(region) {
        if (caveEntranceCache[region] !== undefined) {
            return caveEntranceCache[region];
        }
        var center = region * 80 + 8 + floor(generationRandom(region, 0, 187) * 64);
        var direction = generationRandom(region, 0, 188) < 0.5 ? -1 : 1;
        var surface = terrainSurface(center);
        var entrance = null;
        if (abs(center - 6) >= 20 && surface <= seaRow) {
            for (var depth = 8; depth <= 48 && surface + depth < worldHeight - 5; depth++) {
                var tunnelX = center + direction * floor(depth / 3);
                if (abs(tunnelX - 6) < 16) {
                    break;
                }
                var tunnelY = surface + depth;
                var tunnelDepth = tunnelY - terrainSurface(tunnelX);
                if (tunnelDepth > 4 && undergroundCaveAt(tunnelX, tunnelY, tunnelDepth)) {
                    entrance = {x: center, top: surface, bottom: tunnelY, direction: direction};
                    break;
                }
            }
        }
        if (caveEntranceCount >= 512) {
            caveEntranceCache = {};
            caveEntranceCount = 0;
        }
        caveEntranceCache[region] = entrance;
        caveEntranceCount++;
        return entrance;
    };
    var terrainCaveAt = function(x, y, depth) {
        if (undergroundCaveAt(x, y, depth)) {
            return true;
        }
        if (depth < 0 || depth > 55 || y >= worldHeight - 5) {
            return false;
        }
        var region = floor(x / 80);
        for (var offset = -1; offset <= 1; offset++) {
            var entrance = caveEntranceForRegion(region + offset);
            if (!entrance || abs(x - entrance.x) > 18 || y < entrance.top || y > entrance.bottom ||
                    y < terrainSurface(x)) {
                continue;
            }
            var tunnelX = entrance.x + entrance.direction * floor((y - entrance.top) / 3);
            if (abs(x - tunnelX) <= 1) {
                return true;
            }
        }
        return false;
    };

    var terrainOpenCache = {};
    var terrainOpenCacheSize = 0;
    var terrainOpenAt = function(x, y) {
        var key = x + "," + y;
        if (terrainOpenCache[key] !== undefined) {
            return terrainOpenCache[key];
        }
        var depth = y - terrainSurface(x);
        var open = depth < 0 || terrainCaveAt(x, y, depth);
        if (terrainOpenCacheSize >= 20000) {
            terrainOpenCache = {};
            terrainOpenCacheSize = 0;
        }
        terrainOpenCache[key] = open;
        terrainOpenCacheSize++;
        return open;
    };

    var naturalWaterBlock = function(x, y, id, depth) {
        if (id === 0 && y >= worldHeight - 10) {
            return lavaSource;
        }
        if (id === 0 && depth > 12 && y >= seaRow + 28 &&
                terrainNoise(x * 0.037 + 7600, y * 0.032 + 7600) > 0.66) {
            return waterSource;
        }
        if ((id === 3 || id === 4) && depth > 9 && generationRandom(x, y, 91) < 0.013 &&
                !terrainOpenAt(x, y - 1) && !terrainOpenAt(x, y + 1) &&
                terrainOpenAt(x - 1, y) !== terrainOpenAt(x + 1, y)) {
            return waterSource;
        }
        return id;
    };

    var scheduleGeneratedWater = function(firstX, lastX) {
        for (var x = firstX; x <= lastX; x++) {
            for (var y = 0; y < worldHeight; y++) {
                if (isWater(blockAt(x, y)) && (x === firstX || x === lastX ||
                        blockAt(x - 1, y) === 0 || blockAt(x + 1, y) === 0 ||
                        blockAt(x, y + 1) !== waterSource)) {
                    scheduleWater(x, y);
                } else if (isLava(blockAt(x, y)) && (x === firstX || x === lastX ||
                        blockAt(x - 1, y) === 0 || blockAt(x + 1, y) === 0 ||
                        blockAt(x, y + 1) === 0)) {
                    scheduleLava(x, y);
                }
            }
        }
    };

    var planOreBlob = function(cells, firstX, band, centerX, centerY, centerZ, randomOre) {
        var heading = randomOre() * 360;
        var alongX = cos(heading);
        var alongZ = sin(heading);
        var slope = randomOre() * 0.7 - 0.35;
        var horizontalRadius = band.size / 9 + 0.65;
        var crossRadius = 0.60 + band.size * 0.035 + randomOre() * 0.35;
        var verticalRadius = 0.64 + band.size * 0.024 + randomOre() * 0.35;
        var dz = 0.5 - centerZ;
        var reach = max(horizontalRadius, crossRadius);
        if (abs(dz) >= reach) {
            return;
        }
        var first = max(firstX, floor(centerX - reach));
        var last = min(firstX + chunkSize - 1, floor(centerX + reach));
        for (var x = first; x <= last; x++) {
            var dx = x + 0.5 - centerX;
            var along = dx * alongX + dz * alongZ;
            var cross = -dx * alongZ + dz * alongX;
            var distance = along * along / (horizontalRadius * horizontalRadius) +
                cross * cross / (crossRadius * crossRadius);
            if (distance >= 1) {
                continue;
            }
            var midY = centerY + along * slope;
            if (band.mountain && generatedBiomeId(x) !== "cherry_grove" && generatedBiomeId(x) !== "snowy_plains") {
                continue;
            }
            for (var y = max(0, floor(midY - verticalRadius)); y <= min(worldHeight - 1, floor(midY + verticalRadius)); y++) {
                var dy = (y + 0.5 - midY) / verticalRadius;
                var index = (x - firstX) * worldHeight + y;
                if (distance + dy * dy < 1 && !cells[index]) {
                    var keepOre = !band.airDiscard || generationRandom(x, y, 211) >= band.airDiscard;
                    if (!keepOre) {
                        keepOre = !terrainOpenAt(x - 1, y) && !terrainOpenAt(x + 1, y) &&
                            !terrainOpenAt(x, y - 1) && !terrainOpenAt(x, y + 1);
                    }
                    if (keepOre) {
                        cells[index] = band.ore;
                    }
                }
            }
        }
    };

    var planOreChunk = function(chunkX) {
        var cells = {};
        var firstX = chunkX * chunkSize;
        for (var i = 0; i < oreBands.length; i++) {
            var band = oreBands[i];
            for (var sourceX = chunkX - 1; sourceX <= chunkX + 1; sourceX++) {
                for (var sourceZ = -1; sourceZ <= 0; sourceZ++) {
                    var randomOre = oreRandom(sourceX, sourceZ, i + 1);
                    for (var attempt = 0; attempt < band.attempts; attempt++) {
                        if (band.chance && randomOre() >= band.chance) {
                            continue;
                        }
                        var x = sourceX * chunkSize + floor(randomOre() * chunkSize) + 0.5;
                        var z = sourceZ * chunkSize + floor(randomOre() * chunkSize) + 0.5;
                        var y = worldTopY - oreCenterHeight(band, randomOre) + 0.5;
                        planOreBlob(cells, firstX, band, x, y, z, randomOre);
                    }
                }
            }
        }
        return cells;
    };

    var planDeepIron = function(chunkX) {
        var cells = {};
        var firstX = chunkX * chunkSize;
        var width = 64;
        var region = floor(firstX / width);
        for (var r = region - 1; r <= region + 1; r++) {
            var randomVein = oreRandom(r, 0, 83);
            if (randomVein() >= 0.24) {
                continue;
            }
            var start = r * width + floor(randomVein() * width);
            var end = start + 24 + floor(randomVein() * 24);
            var baseY = -49 + randomVein() * 28;
            var bend = randomVein() * 18 - 9;
            var direction = randomVein() < 0.5 ? -1 : 1;
            for (var x = max(firstX, start); x <= min(firstX + chunkSize - 1, end); x++) {
                var t = (x - start) / (end - start);
                var center = worldTopY - (baseY + bend * t + direction * sin(t * 360) * 3);
                var radius = sin(t * 180) * (2.1 + generationRandom(x, r, 222) * 2.9);
                for (var y = max(worldTopY + 8, ceil(center - radius)); y <= min(worldTopY + 60, floor(center + radius)); y++) {
                    var roll = generationRandom(x, y, 223);
                    var index = (x - firstX) * worldHeight + y;
                    if (roll < 0.76) {
                        cells[index] = roll < 0.012 ? rawIronBlockId : (roll < 0.28 ? 9 : tuffId);
                    }
                }
            }
        }
        return cells;
    };

    var generatedOre = function(id, x, y) {
        if (id !== 3 && id !== 4 && id !== 14 && id !== 15 && id !== 16) {
            return id;
        }
        var chunk = floor(x / chunkSize);
        if (chunk !== generationOreChunk) {
            generationOreChunk = chunk;
            generationOrePlan = {blobs: planOreChunk(chunk), deepIron: planDeepIron(chunk)};
        }
        var cell = (x - chunk * chunkSize) * worldHeight + y;
        if (id === 4 && generationOrePlan.deepIron[cell]) {
            id = generationOrePlan.deepIron[cell];
        }
        var ore = generationOrePlan.blobs[cell];
        if (!ore || id === 9 || id === rawIronBlockId) {
            return id;
        }
        if (id === 4 || id === tuffId) {
            for (var i = 0; i < oreNames.length; i++) {
                if (oreDefinitions[oreNames[i]].stoneId === ore) {
                    return oreDefinitions[oreNames[i]].deepId;
                }
            }
            return ore + 2;
        }
        return ore;
    };

    var treeTiles = function(tree, x, ground, wide, variation) {
        var trunkWidth = wide ? 2 : 1;
        var height = tree.height + floor(variation * 3) + (wide && tree.tallPair ? 4 : 0);
        var top = ground - height;
        var bend = tree.bends ? (variation < 0.5 ? -1 : 1) : 0;
        var tiles = [];
        var trunks = {};
        var trunkX = x;
        for (var y = ground - 1; y >= top; y--) {
            for (var trunk = 0; trunk < trunkWidth; trunk++) {
                var logX = trunkX + trunk;
                tiles.push({x: logX, y: y, id: tree.log});
                trunks[blockKey(logX, y)] = true;
            }
            if (bend && (y === top + 2 || y === top + 1)) {
                trunkX += bend;
                tiles.push({x: trunkX, y: y, id: tree.log});
                trunks[blockKey(trunkX, y)] = true;
            }
        }
        for (var row = 0; row < tree.crown.length; row++) {
            var leafY = top + row - 2;
            var radius = tree.crown[row] + (wide && tree.tallPair && row > 0 ? 1 : 0);
            for (var leafX = trunkX - radius; leafX < trunkX + trunkWidth + radius; leafX++) {
                if (!trunks[blockKey(leafX, leafY)]) {
                    tiles.push({x: leafX, y: leafY, id: tree.leaves});
                }
            }
        }
        if (tree.hanging) {
            var outerRadius = tree.crown[tree.crown.length - 1];
            var propaguleX = trunkX + (variation < 0.5 ? -outerRadius : outerRadius);
            tiles.push({x: propaguleX, y: top + tree.crown.length - 2, id: tree.hanging});
        }
        return tiles;
    };

    var treeCandidate = function(x) {
        return terrainNoise(x * 0.37 + 2700) + terrainNoise(x * 0.11 + 3200) * 0.3;
    };

    var createWorld = function() {
        generationStarted = true;
        var endColumn = min(generationMaxX + 1, generationColumn + 5);
        for (var x = generationColumn; x < endColumn; x++) {
            var surface = terrainSurface(x);
            var submerged = abs(x - 6) > 24 && surface > seaRow;
            var sandy = submerged || generatedBiomeId(x) === "desert";
            if (submerged) {
                for (var waterY = seaRow; waterY < surface; waterY++) {
                    writeBlock(x, waterY, waterSource);
                }
            }
            for (var y = surface; y < worldHeight; y++) {
                var depth = y - surface;
                var id = 3;
                if (depth === 0) {
                    id = sandy ? 17 : 1;
                } else if (depth < 4) {
                    id = sandy ? 17 : 2;
                } else if (sandy && depth < 7) {
                    id = 19;
                } else {
                    var minecraftY = worldTopY - y;
                    if (minecraftY <= 0 || (minecraftY < 8 && generationRandom(x, y, 1) < (8 - minecraftY) / 8)) {
                        id = 4;
                    }
                    if (minecraftY >= 0 && depth > 5 && id === 3) {
                        var stonePatch = terrainNoise(x * 0.075 + 2200, y * 0.075 + 2200);
                        var stoneKind = terrainNoise(x * 0.025 + 3900, y * 0.025 + 3900);
                        if (stonePatch > 0.67) {
                            id = stoneKind < 0.4 ? 14 : (stoneKind < 0.6 ? 15 : 16);
                        }
                    }
                    if (id === 3 && depth > 8 && terrainNoise(x * 0.085 + 6200, y * 0.085 + 6200) > 0.72) {
                        id = 18;
                    }
                    var bottomDepth = worldHeight - 1 - y;
                    if (bottomDepth === 0 || (bottomDepth < 5 && generationRandom(x, y, 2) > bottomDepth / 5)) {
                        id = 5;
                    } else {
                        id = generatedOre(id, x, y);
                    }
                }
                if (terrainCaveAt(x, y, depth)) {
                    id = 0;
                }
                id = naturalWaterBlock(x, y, id, depth);
                if (id !== 0) {
                    writeBlock(x, y, id);
                }
            }
        }
        generationColumn = endColumn;
        if (generationColumn <= generationMaxX) {
            return false;
        }
        worldMinX = min(worldMinX, generationMinX);
        worldMaxX = max(worldMaxX, generationMaxX);
        var decorationEnd = startupComplete ? generationMaxX + maxTreeSpread + 1 : min(generationMaxX + maxTreeSpread + 1, decorationColumn + 15);
        for (var treeX = decorationColumn; treeX < decorationEnd; treeX++) {
            if (abs(treeX - 6) < 6) {
                continue;
            }
            var biomeId = generatedBiomeId(treeX);
            if (biomeId === "desert") {
                continue;
            }
            var biome = biomeTypes[biomeId];
            var treeScore = treeCandidate(treeX);
            var clearing = terrainNoise(treeX * 0.009 + 9100);
            var clearingPenalty = constrain((clearing - 0.46) * 0.7, 0, 0.22);
            if (treeScore < (biome.treeThreshold || 0.65) + clearingPenalty || treeScore <= treeCandidate(treeX - 1) || treeScore <= treeCandidate(treeX + 1) || treeScore <= treeCandidate(treeX - 2) || treeScore <= treeCandidate(treeX + 2)) {
                continue;
            }
            var ground = terrainSurface(treeX);
            if (terrainCaveAt(treeX, ground, 0)) {
                continue;
            }
            if (abs(treeX - 6) > 24 && ground > seaRow) {
                continue;
            }
            if (abs(terrainSurface(treeX - 1) - ground) > 2 || abs(terrainSurface(treeX + 1) - ground) > 2) {
                continue;
            }
            var species = biome.trees || ["oak", "oak", "birch"];
            var tree = trees[species[floor(generationRandom(treeX, ground, 55) * species.length)]];
            var wide = tree.pairRequired || tree.tallPair && generationRandom(treeX, ground, 56) < 0.2;
            if (wide && (terrainSurface(treeX + 1) !== ground || terrainCaveAt(treeX + 1, ground, 0) ||
                    generatedBiomeId(treeX + 1) === "desert")) {
                if (tree.pairRequired) {
                    continue;
                }
                wide = false;
            }
            var tiles = treeTiles(tree, treeX, ground, wide, generationRandom(treeX, ground, 57));
            for (var tileIndex = 0; tileIndex < tiles.length; tileIndex++) {
                var tile = tiles[tileIndex];
                if (tile.x >= generationMinX && tile.x <= generationMaxX && inWorld(tile.x, tile.y)) {
                    var previous = blockAt(tile.x, tile.y);
                    if (tile.id === tree.hanging && blockAt(tile.x, tile.y - 1) !== tree.leaves) {
                        continue;
                    }
                    if (!previous || tile.id === tree.log && blockTypes[previous].leaves) {
                        writeBlock(tile.x, tile.y, tile.id);
                        var tileKey = blockKey(tile.x, tile.y);
                        var existingEdits = chunkEdits[floor(tile.x / chunkSize)];
                        if ((tile.id === tree.log || tile.id === tree.leaves) &&
                                !(existingEdits && existingEdits.hasOwnProperty(tileKey))) {
                            blockStates[tileKey] = {naturalTree: "world:" + treeX + "," + ground};
                        }
                    }
                }
            }
        }
        decorationColumn = decorationEnd;
        if (decorationColumn < generationMaxX + maxTreeSpread + 1) {
            return false;
        }
        var plantEnd = startupComplete ? generationMaxX + 1 : min(generationMaxX + 1, plantColumn + 15);
        for (var plantX = plantColumn; plantX < plantEnd; plantX++) {
            var groundY = terrainSurface(plantX);
            if (blockAt(plantX, groundY - 1) === 0 && sugarCaneCanStay(plantX, groundY - 1) &&
                    generationRandom(plantX, groundY, 81) < 0.12) {
                var caneHeight = 1 + floor(generationRandom(plantX, groundY, 82) * 3);
                for (var caneY = 1; caneY <= caneHeight && blockAt(plantX, groundY - caneY) === 0; caneY++) {
                    writeBlock(plantX, groundY - caneY, sugarCaneId);
                }
                continue;
            }
            if (precipitationAt(plantX, max(0, groundY - 16)) === "snow" &&
                    settleSnow(plantX, precipitationTop(plantX), false)) {
                continue;
            }
            if (blockAt(plantX, groundY) !== 1 || blockAt(plantX, groundY - 1) !== 0) {
                continue;
            }
            var chance = generationRandom(plantX, groundY, 27);
            if (chance < 0.04) {
                writeBlock(plantX, groundY - 1, 23 + floor(generationRandom(plantX, groundY, 28) * 5));
            } else if (chance < 0.34) {
                writeBlock(plantX, groundY - 1, 22);
            }
        }
        plantColumn = plantEnd;
        if (plantColumn <= generationMaxX) {
            return false;
        }
        generationActive = false;
        return true;
    };

    var beginChunk = function(chunkX) {
        generationMinX = chunkX * chunkSize;
        generationMaxX = generationMinX + chunkSize - 1;
        generationColumn = generationMinX;
        decorationColumn = generationMinX - maxTreeSpread;
        plantColumn = generationMinX;
        generationActive = true;
    };

    var finishChunk = function() {
        var chunkX = floor(generationMinX / chunkSize);
        var edits = chunkEdits[chunkX];
        if (edits) {
            var keys = Object.keys(edits);
            for (var i = 0; i < keys.length; i++) {
                var coords = keys[i].split(",");
                writeBlock(+coords[0], +coords[1], edits[keys[i]]);
            }
        }
        if (sleepingEntities[chunkX]) {
            entities = entities.concat(sleepingEntities[chunkX]);
            delete sleepingEntities[chunkX];
        }
        scheduleGeneratedWater(generationMinX - 1, generationMaxX + 1);
        invalidateLighting(generationMinX, generationMaxX);
    };

    var unloadChunk = function(chunkX) {
        delete chunks[chunkX];
        var firstX = chunkX * chunkSize;
        for (var x = firstX; x < firstX + chunkSize; x++) {
            delete precipitationHeightCache[x];
            if (!lighting.sky) {
                continue;
            }
            delete lighting.geometry[x];
            delete lighting.sky[x];
            delete lighting.block[x];
        }
        for (var i = entities.length - 1; i >= 0; i--) {
            var entity = entities[i];
            if (entity !== player && floor((entity.x + entity.w / 2) / (tileSize * chunkSize)) === chunkX) {
                if (!entity.remove) {
                    var items = sleepingEntities[chunkX] || (sleepingEntities[chunkX] = []);
                    items.push(entity);
                }
                entities.splice(i, 1);
            }
        }
    };

    var updateWorldGeneration = function() {
        var center = floor((player.x + player.w / 2) / (tileSize * chunkSize));
        var left = floor(worldMinX / chunkSize);
        var right = floor(worldMaxX / chunkSize);
        if (!generationActive) {
            var leftDistance = center - left;
            var rightDistance = right - center;
            if (leftDistance < chunkLoadRadius && leftDistance <= rightDistance) {
                beginChunk(left - 1);
            } else if (rightDistance < chunkLoadRadius) {
                beginChunk(right + 1);
            }
        }
        if (generationActive && createWorld()) {
            finishChunk();
        }
        while (left < center - chunkUnloadRadius && left < right) {
            unloadChunk(left++);
            worldMinX = left * chunkSize;
            invalidateLighting(worldMinX, worldMinX);
        }
        while (right > center + chunkUnloadRadius && right > left) {
            unloadChunk(right--);
            worldMaxX = (right + 1) * chunkSize - 1;
            invalidateLighting(worldMaxX, worldMaxX);
        }
    };

    var reloadSpawnChunks = function(spawnX) {
        var centerChunk = floor((spawnX === undefined ? 6 : spawnX) / chunkSize);
        var firstChunk = centerChunk - 2;
        var lastChunk = centerChunk + 3;
        if (worldMinX <= firstChunk * chunkSize && worldMaxX >= (lastChunk + 1) * chunkSize - 1) {
            return;
        }
        if (generationActive) {
            delete chunks[floor(generationMinX / chunkSize)];
            generationActive = false;
        }
        var loadedChunks = Object.keys(chunks);
        for (var loadedIndex = 0; loadedIndex < loadedChunks.length; loadedIndex++) {
            unloadChunk(+loadedChunks[loadedIndex]);
        }
        worldMinX = firstChunk * chunkSize;
        worldMaxX = worldMinX - 1;
        for (var chunkX = firstChunk; chunkX <= lastChunk; chunkX++) {
            beginChunk(chunkX);
            while (!createWorld()) {
            }
            finishChunk();
        }
        lighting.pending = null;
        lighting.geometry = {};
        lightingDrawRevision++;
        lighting.sky = null;
        lighting.block = null;
        lighting.heldTorch = null;
        invalidateLighting(worldMinX, worldMaxX);
    };

    var statusEffectTypes = {
        poison: {name: "Poison", color: [135, 163, 99]},
        hunger: {name: "Hunger", color: [88, 118, 83]},
        regeneration: {name: "Regeneration", color: [205, 92, 171]},
        absorption: {name: "Absorption", color: [37, 82, 165]},
        resistance: {name: "Resistance", color: [153, 69, 58]},
        fire_resistance: {name: "Fire Resistance", color: [255, 153, 0]}
    };
    var StatusEffect = function(type, duration, amplifier) {
        this.type = type;
        this.duration = duration;
        this.amplifier = amplifier;
    };
    StatusEffect.prototype.tick = function(entity) {
        if (this.type === "poison") {
            var interval = max(1, floor(25 / pow(2, this.amplifier)));
            if (this.duration % interval === 0 && entity.health > 1 && entity.damage) {
                entity.damage(min(1, entity.health - 1), "magic");
            }
        } else if (this.type === "regeneration" && entity.heal) {
            var healingInterval = max(1, floor(50 / pow(2, this.amplifier)));
            if (this.duration % healingInterval === 0) {
                entity.heal(1);
            }
        } else if (this.type === "hunger" && entity.addExhaustion) {
            entity.addExhaustion(0.005 * (this.amplifier + 1));
        }
        this.duration--;
    };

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

    var Player = function(x, y) {
        LivingEntity.call(this, x, y, tileSize * 0.6, tileSize * 1.8);
        this.armorEquipment = armor;
        this.facing = 1;
        this.sprinting = false;
        this.sprintAttackLock = false;
        this.renderYaw = 0;
        this.previousRenderYaw = 0;
        this.headYaw = 0;
        this.previousHeadYaw = 0;
        this.sneaking = false;
        this.jumpCooldown = 0;
        this.jumpBoost = 0;
        this.jumpBoostTicks = 0;
        this.footParticleTick = 0;
        this.walkPhase = 0;
        this.previousWalkPhase = 0;
        this.walkAmount = 0;
        this.previousWalkAmount = 0;
        this.swingTicks = 0;
        this.previousSwingTicks = 0;
        this.offSwingTicks = 0;
        this.previousOffSwingTicks = 0;
        this.attackTicks = 1000;
        this.previousAttackTicks = 1000;
        var initialHeldStack = selectedStack();
        this.attackHeldItem = initialHeldStack ? initialHeldStack.id : null;
        this.attributes.attackDamage = itemAttackDamage(initialHeldStack);
        this.attributes.attackSpeed = this.attackSpeed(initialHeldStack);
        this.flashHealth = 20;
        this.healthFlashUntil = 0;
        this.hurtTime = -10000;
        this.food = 20;
        this.saturation = 5;
        this.exhaustion = 0;
        this.foodTimer = 0;
        this.survivalTicks = 0;
        this.xpLevel = 0;
        this.xpProgress = 0;
        this.xpPickupDelay = 0;
        this.totalExperience = 0;
        this.eating = false;
        this.eatTicks = 0;
        this.eatSlot = null;
        this.eatHand = "main";
        this.shieldHand = null;
        this.shieldStack = null;
        this.lastShieldHand = null;
        this.lastShieldStack = null;
        this.shieldPose = 0;
        this.previousShieldPose = 0;
        this.shieldUseTicks = 0;
        this.shieldDisabledTicks = 0;
        this.shieldHitTicks = 0;
    };
    Player.prototype = Object.create(LivingEntity.prototype);
    Player.prototype.constructor = Player;

    Player.prototype.addExhaustion = function(amount) {
        this.exhaustion = min(40, this.exhaustion + max(0, amount));
    };
    var armorStats = function(equipment, innateArmor) {
        equipment = equipment || armor;
        var defense = innateArmor || 0;
        var toughness = 0;
        for (var i = 0; i < equipment.length; i++) {
            var stack = equipment[i];
            if (stack && itemTypes[stack.id]) {
                defense += itemTypes[stack.id].defense || 0;
                toughness += itemTypes[stack.id].toughness || 0;
            }
        }
        return {defense: defense, toughness: toughness};
    };
    var armorDamage = function(amount, cause, equipment, innateArmor, source) {
        equipment = equipment || armor;
        var bypassArmor = cause === "fall" || cause === "drowning" || cause === "starvation" ||
            cause === "suffocation" || cause === "void" || cause === "magic";
        var bypassEnchantments = cause === "void" || cause === "starvation";
        var stats = armorStats(equipment, innateArmor);
        if (!bypassArmor && stats.defense > 0) {
            var protection = min(20, max(stats.defense / 5,
                stats.defense - amount / (2 + stats.toughness / 4)));
            var breach = source === player && cause === "player" ? enchantmentLevel(selectedStack(), "breach") : 0;
            var reduction = max(0, protection / 25 - breach * 0.15);
            var wear = max(1, floor(amount / 4));
            for (var i = 0; i < equipment.length; i++) {
                var stack = equipment[i];
                if (stack && itemTypes[stack.id] && itemTypes[stack.id].durability) {
                    var unbreaking = enchantmentLevel(stack, "unbreaking");
                    for (var j = 0; j < wear; j++) {
                        if (!unbreaking || random(1) < 0.6 || random(unbreaking + 1) < 1) {
                            stack.damage = (stack.damage || 0) + 1;
                        }
                    }
                    if (stack.damage >= itemTypes[stack.id].durability) {
                        equipment[i] = null;
                    }
                }
            }
            amount *= 1 - reduction;
        }
        if (!bypassEnchantments) {
            var enchantmentProtection = 0;
            for (var piece = 0; piece < equipment.length; piece++) {
                enchantmentProtection += enchantmentLevel(equipment[piece], "protection");
                if (cause === "fall") {
                    enchantmentProtection += 3 * enchantmentLevel(equipment[piece], "feather_falling");
                } else if (cause === "fire" || cause === "lava") {
                    enchantmentProtection += 2 * enchantmentLevel(equipment[piece], "fire_protection");
                } else if ((cause === "projectile" || cause === "player_projectile")) {
                    enchantmentProtection += 2 * enchantmentLevel(equipment[piece], "projectile_protection");
                } else if (cause === "explosion") {
                    enchantmentProtection += 2 * enchantmentLevel(equipment[piece], "blast_protection");
                }
            }
            amount *= 1 - min(20, enchantmentProtection) * 0.04;
        }
        return amount;
    };

    Player.prototype.stopShield = function() {
        this.shieldHand = null;
        this.shieldStack = null;
        this.shieldUseTicks = 0;
    };
    Player.prototype.startShield = function(hand, stack) {
        if (this.shieldDisabledTicks > 0 || !stack || stack.id !== "shield") {
            return false;
        }
        if (this.shieldStack !== stack || this.shieldHand !== hand) {
            this.shieldHand = hand;
            this.shieldStack = stack;
            this.lastShieldHand = hand;
            this.lastShieldStack = stack;
            this.shieldUseTicks = 0;
            this.swingTicks = 0;
            this.previousSwingTicks = 0;
            this.offSwingTicks = 0;
            this.previousOffSwingTicks = 0;
            mining.held = false;
            resetMining();
        }
        return true;
    };
    Player.prototype.updateShield = function() {
        if (this.shieldDisabledTicks > 0) {
            this.shieldDisabledTicks--;
        }
        if (this.shieldHitTicks > 0) {
            this.shieldHitTicks--;
        }
        this.previousShieldPose = this.shieldPose;
        if (this.shieldHand && (!rightUseHeld || inventoryOpen ||
                stackForHand(this.shieldHand) !== this.shieldStack || this.shieldDisabledTicks > 0)) {
            this.stopShield();
        }
        if (this.shieldHand) {
            this.shieldUseTicks++;
        }
        var target = this.shieldHand ? 1 : 0;
        this.shieldPose += (target - this.shieldPose) * 0.8;
        if (abs(this.shieldPose - target) < 0.005) {
            this.shieldPose = target;
        }
    };
    Player.prototype.tryShieldBlock = function(amount, cause, source) {
        if (!this.shieldHand || this.shieldUseTicks < 5 || this.shieldDisabledTicks > 0 ||
                !source || typeof source.x !== "number" ||
                (cause !== "mob" && cause !== "projectile" && cause !== "player_projectile" && cause !== "explosion")) {
            return false;
        }
        var sourceX = source.x + (source.w || 0) / 2;
        var playerX = this.x + this.w / 2;
        if ((sourceX - playerX) * this.facing <= 0) {
            return false;
        }
        var stack = this.shieldStack;
        var hand = this.shieldHand;
        if (!stack || stackForHand(hand) !== stack) {
            this.stopShield();
            return false;
        }
        this.shieldHitTicks = 5;
        if (amount >= 3) {
            wearTool(stack, hand, 1 + floor(amount));
            if (stackForHand(hand) !== stack) {
                this.stopShield();
            }
        }
        var weapon = source.weapon || source.heldItem;
        var weaponType = weapon && itemTypes[weapon.id];
        if (source.isAxe || weaponType && weaponType.tool === "axe") {
            this.shieldDisabledTicks = 100;
            this.stopShield();
            rightUseHeld = false;
        }
        return true;
    };

    Player.prototype.damage = function(amount, cause, source) {
        if (this.statusEffects.fire_resistance && (cause === "fire" || cause === "lava")) {
            return false;
        }
        if (amount <= 0 || this.health <= 0) {
            return false;
        }
        if (this.tryShieldBlock(amount, cause, source)) {
            return false;
        }
        amount = this.acceptDamage(amount);
        if (!amount) {
            return false;
        }
        if (sleepState) {
            wakePlayer();
        }
        this.flashHealth = this.applyDamage(amount, cause, source);
        this.healthFlashUntil = this.hurtTime + 1000;
        if (this.health === 0) {
            this.eating = false;
            this.eatTicks = 0;
            this.deathCause = cause || "generic";
            this.deathScore = this.totalExperience;
            dropExperience(this.x + this.w / 2, this.y + this.h / 2, min(this.xpLevel * 7, 100));
            this.deathTime = millis();
            rightUseHeld = false;
            rightUseTicks = 0;
            mining.held = false;
            resetMining();
            var groups = [hotbar, inventory, armor, offhand, crafting];
            if (openAnvil) {
                groups.push(openAnvil.slots);
                openAnvil = null;
            }
            if (openEnchanting) {
                groups.push(openEnchanting.slots);
                openEnchanting = null;
            }
            for (var group = 0; group < groups.length; group++) {
                for (var i = 0; i < groups[group].length; i++) {
                    var stack = groups[group][i];
                    if (stack) {
                        dropItem(stack.id, stack.count, this.x + this.w / 2, this.y + this.h / 2, random(-0.1, 0.1) * tileSize, -0.15 * tileSize, 40, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
                        groups[group][i] = null;
                    }
                }
            }
            if (cursorStack) {
                dropItem(cursorStack.id, cursorStack.count, this.x + this.w / 2, this.y + this.h / 2, random(-0.1, 0.1) * tileSize, -0.15 * tileSize, 40, cursorStack.damage, cursorStack.enchantments, cursorStack.repairCost, cursorStack.customName);
                cursorStack = null;
            }
            craftingSize = 2;
            keys = {};
            inventoryOpen = false;
            openFurnace = null;
            openChest = null;
        }
        return true;
    };
    Player.prototype.onHealed = function(previousHealth) {
        this.flashHealth = previousHealth;
        this.healthFlashUntil = millis() + 500;
    };
    Player.prototype.getEquipment = function(slot) {
        if (slot === "mainhand") {
            return selectedStack();
        }
        if (slot === "offhand") {
            return offhand[0];
        }
        return LivingEntity.prototype.getEquipment.call(this, slot);
    };
    Player.prototype.eat = function(food, modifier) {
        this.food = min(20, this.food + food);
        this.saturation = min(this.food, this.saturation + food * modifier * 2);
    };
    Player.prototype.experienceToNextLevel = function() {
        if (this.xpLevel <= 15) {
            return 2 * this.xpLevel + 7;
        }
        if (this.xpLevel <= 30) {
            return 5 * this.xpLevel - 38;
        }
        return 9 * this.xpLevel - 158;
    };
    Player.prototype.addExperience = function(amount) {
        amount = max(0, floor(amount));
        this.totalExperience += amount;
        this.xpProgress += amount;
        while (this.xpProgress >= this.experienceToNextLevel()) {
            this.xpProgress -= this.experienceToNextLevel();
            this.xpLevel++;
        }
    };
    Player.prototype.updateSurvival = function() {
        this.survivalTicks++;
        if (this.exhaustion > 4) {
            this.exhaustion -= 4;
            if (this.saturation > 0) {
                this.saturation = max(0, this.saturation - 1);
            } else {
                this.food = max(0, this.food - 1);
            }
        }
        if (this.health < this.maxHealth && this.food === 20 && this.saturation > 0) {
            this.foodTimer++;
            if (this.foodTimer >= 10) {
                var amount = min(this.saturation, 6);
                this.heal(amount / 6);
                this.addExhaustion(amount);
                this.foodTimer = 0;
            }
        } else if (this.health < this.maxHealth && this.food >= 18) {
            this.foodTimer++;
            if (this.foodTimer >= 80) {
                this.heal(1);
                this.addExhaustion(6);
                this.foodTimer = 0;
            }
        } else if (this.food === 0) {
            this.foodTimer++;
            if (this.foodTimer >= 80) {
                if (this.health > 1) {
                    this.damage(min(1, this.health - 1), "starvation");
                }
                this.foodTimer = 0;
            }
        } else {
            this.foodTimer = 0;
        }
        if (this.eating) {
            var stack = stackForHand(this.eatHand);
            var food = stack && itemTypes[stack.id];
            if (!rightUseHeld || stack !== this.eatSlot || !food || !food.eatDuration || this.food >= 20 && !food.alwaysEdible || inventoryOpen) {
                this.eating = false;
                this.eatTicks = 0;
            } else {
                this.eatTicks++;
                if (this.eatTicks >= food.eatDuration) {
                    spawnFoodParticles(this, food, 16);
                    this.eat(food.food, food.saturation);
                    if (stack.id === "golden_apple" || stack.id === "enchanted_golden_apple") {
                        var enchantedApple = stack.id === "enchanted_golden_apple";
                        this.addStatusEffect("absorption", 2400, enchantedApple ? 3 : 0);
                        this.addStatusEffect("regeneration", enchantedApple ? 400 : 100, 1);
                        if (enchantedApple) {
                            this.addStatusEffect("resistance", 6000, 0);
                            this.addStatusEffect("fire_resistance", 6000, 0);
                        }
                    }
                    if (food.statusEffect && random(1) < food.effectChance) {
                        this.addStatusEffect(food.statusEffect, food.effectDuration, 0);
                    }
                    stack.count--;
                    if (stack.count <= 0) {
                        if (this.eatHand === "off") {
                            offhand[0] = null;
                        } else {
                            hotbar[selectedSlot] = null;
                        }
                    }
                    this.eating = false;
                    this.eatTicks = 0;
                } else if (this.eatTicks > food.eatDuration * 0.21875 && this.eatTicks % 4 === 0) {
                    spawnFoodParticles(this, food, 5);
                }
            }
        }
    };

    var areaIsClear = function(x, y, w, h, ignoreNaturalTrees) {
        var boxes = getCollisionBoxes(x, y, x + w, y + h, ignoreNaturalTrees);
        for (var i = 0; i < boxes.length; i++) {
            if (overlaps(x, y, x + w, y + h, boxes[i])) {
                return false;
            }
        }
        return true;
    };

    Player.prototype.syncAttackHeldItem = function() {
        var stack = selectedStack();
        var item = stack ? stack.id : null;
        this.attributes.attackDamage = itemAttackDamage(stack);
        this.attributes.attackSpeed = this.attackSpeed(stack);
        if (item !== this.attackHeldItem) {
            this.attackHeldItem = item;
            this.attackTicks = 0;
            this.previousAttackTicks = 0;
        }
    };

    Player.prototype.attackSpeed = function(stack) {
        if (stack === undefined) {
            return this.attributes.attackSpeed;
        }
        var item = stack && itemTypes[stack.id];
        if (!item || !item.tool) {
            return 4;
        }
        if (item.tool === "mace") {
            return 0.6;
        }
        if (item.tool === "sword") {
            return 1.6;
        }
        if (item.tool === "pickaxe") {
            return 1.2;
        }
        if (item.tool === "shovel") {
            return 1;
        }
        if (item.tool === "axe") {
            if (stack.id.indexOf("wooden_") === 0 || stack.id.indexOf("stone_") === 0 || stack.id.indexOf("copper_") === 0) {
                return 0.8;
            }
            return stack.id.indexOf("iron_") === 0 ? 0.9 : 1;
        }
        if (item.tool === "hoe") {
            if (stack.id.indexOf("stone_") === 0 || stack.id.indexOf("copper_") === 0) {
                return 2;
            }
            if (stack.id.indexOf("iron_") === 0) {
                return 3;
            }
            if (stack.id.indexOf("diamond_") === 0 || stack.id.indexOf("netherite_") === 0) {
                return 4;
            }
            return 1;
        }
        return 4;
    };

    Player.prototype.update = function() {
        if (sleepState) {
            this.vx = 0;
            this.vy = 0;
            return;
        }
        this.updateShield();
        this.previousAttackTicks = this.attackTicks;
        this.attackTicks = min(1000, this.attackTicks + 1);
        this.previousWalkPhase = this.walkPhase;
        this.previousWalkAmount = this.walkAmount;
        this.previousSwingTicks = this.swingTicks;
        this.previousOffSwingTicks = this.offSwingTicks;
        if (this.offSwingTicks > 0) {
            this.offSwingTicks--;
        }
        var left = keys[65] || keys[LEFT];
        var right = keys[68] || keys[RIGHT];
        var jump = keys[87] || keys[UP] || keys[32];
        var sneakKey = keys[83];
        var direction = (right ? 1 : 0) - (left ? 1 : 0);
        var feet = this.y + this.h;
        var standingHeight = tileSize * 1.8;
        var crouchingHeight = tileSize * 1.5;
        var currentTop = feet - this.h;
        var standingTop = feet - standingHeight;
        var canStand = currentTop <= standingTop ||
            areaIsClear(this.x, standingTop, this.w, currentTop - standingTop, true);
        this.sneaking = sneakKey || !canStand;
        this.h = this.sneaking ? crouchingHeight : standingHeight;
        this.y = feet - this.h;

        var current = entityWaterCurrent(this, true);
        var inLava = !!lavaContact(this);
        if (inLava && !current) {
            current = {x: 0, y: 0};
        }
        var swimming = current !== null;
        var submerged = eyesInWater(this);
        var mouseWorldX = mouseX / camera.zoom + camera.x;
        var centerX = this.x + this.w / 2;
        if (mouseWorldX < centerX) {
            this.facing = -1;
        } else if (mouseWorldX > centerX) {
            this.facing = 1;
        }
        this.previousRenderYaw = this.renderYaw;
        this.previousHeadYaw = this.headYaw;
        var cursorOffset = (mouseWorldX - centerX) * camera.zoom;
        var aimYaw = constrain(atan2(cursorOffset, 34), -69, 69);
        this.renderYaw += (aimYaw - this.renderYaw) * 0.40;
        this.headYaw += (aimYaw - this.headYaw) * 0.52;

        var moveAlignment = direction * sin(aimYaw) / sin(69);
        if (!keys[SHIFT] || direction === 0) {
            this.sprintAttackLock = false;
        }
        var sprinting = !this.sprintAttackLock && !this.eating && !this.shieldHand && !this.bowStack && !swimming && !!keys[SHIFT] && direction !== 0 &&
            moveAlignment > 0 && !this.sneaking && this.food > 6;
        this.sprinting = sprinting;
        var fastSwimming = !this.eating && !this.shieldHand && !this.bowStack && submerged && !!keys[SHIFT] && direction !== 0 &&
            moveAlignment > 0 && !sneakKey && this.food > 6;
        var grounded = this.onGround;
        var acceleration = inLava ? 0.01 : swimming ? 0.020 : grounded ? 0.098 : 0.0196;
        if (sprinting || fastSwimming) {
            acceleration *= 1 + 0.3 * moveAlignment;
        }
        if (this.sneaking) {
            acceleration *= 0.3;
        }
        if (this.eating || this.shieldHand || this.bowStack) {
            acceleration *= 0.2;
            this.jumpBoostTicks = 0;
        }

        if (this.jumpCooldown > 0) {
            this.jumpCooldown--;
        }
        if (jump && grounded && !swimming && this.jumpCooldown === 0) {
            this.vy = -0.42 * tileSize;
            this.addExhaustion(sprinting ? 0.2 : 0.05);
            this.jumpCooldown = 10;
            acceleration *= 0.2;
            if (sprinting) {
                this.jumpBoost = direction * 0.05 * moveAlignment * tileSize;
                this.jumpBoostTicks = 4;
            }
        }
        if (!jump) {
            this.jumpCooldown = 0;
        }

        this.vx += direction * acceleration * tileSize;
        if (this.jumpBoostTicks > 0) {
            this.vx += this.jumpBoost;
            this.jumpBoostTicks--;
        }
        if (swimming) {
            this.vx += current.x;
            this.vy += current.y + (jump ? -0.04 : sneakKey ? 0.04 : 0) * tileSize;
        }
        if (sneakKey && grounded && !swimming && this.vy >= 0) {
            var step = tileSize * 0.05;
            while (this.vx !== 0 && areaIsClear(this.x + this.vx, this.y + tileSize * 0.6, this.w, this.h, true)) {
                if (abs(this.vx) <= step) {
                    this.vx = 0;
                } else if (this.vx > 0) {
                    this.vx -= step;
                } else {
                    this.vx += step;
                }
            }
        }

        if (this.swingTicks > 0) {
            this.swingTicks--;
        }
        if (mining.held && this.swingTicks === 0 && targetedBlock()) {
            if (this.previousSwingTicks > 0) {
                this.swingTicks = swingDuration;
            } else {
                this.previousSwingTicks = swingDuration;
                this.swingTicks = swingDuration - 1;
            }
        }
        var beforeX = this.x;
        var beforeY = this.y;
        var climbing = entityOnLadder(this);
        if (climbing && !swimming) {
            if (jump) {
                this.vy = -0.2 * tileSize;
            } else if (sneakKey && this.vy > 0) {
                this.vy = 0;
            }
            this.fallDistance = 0;
        }
        this.move(swimming ? 0 : tileSize / 2);
        var walkDistance = abs(this.x - beforeX) / tileSize;
        this.walkPhase += walkDistance * 160;
        this.walkAmount += (min(1, walkDistance * 7) - this.walkAmount) * 0.4;
        if (sprinting || swimming) {
            var swimDistance = swimming ? sqrt(pow(this.x - beforeX, 2) + pow(this.y - beforeY, 2)) / tileSize : 0;
            this.addExhaustion(swimming ? swimDistance * 0.01 : abs(this.x - beforeX) / tileSize * 0.1);
        }
        this.updateFall(beforeY, grounded, climbing || entityOnLadder(this) || swimming ||
            this.y > beforeY && entityWaterCurrent(this, true) !== null);
        if (this.onGround && sprinting && abs(this.vx) > 0.03 * tileSize) {
            this.footParticleTick++;
            if (this.footParticleTick % 2 === 0) {
                spawnFootParticle(this, true);
            }
        } else {
            this.footParticleTick = 0;
        }
        if (swimming) {
            this.vx *= inLava ? 0.5 : fastSwimming ? 0.9 : 0.8;
            this.vy = this.vy * (inLava ? 0.5 : 0.8) + 0.005 * tileSize;
            if (jump && direction && this.x === beforeX &&
                    areaIsClear(this.x + direction * 0.1 * tileSize, this.y - 0.6 * tileSize, this.w, this.h, true)) {
                this.vy = -0.3 * tileSize;
            }
        } else {
            this.vx *= grounded ? 0.546 : 0.91;
            this.vy = (this.vy + 0.08 * tileSize) * 0.98;
        }
        if (abs(this.vx) < 0.003 * tileSize) {
            this.vx = 0;
        }
        if (abs(this.vy) < 0.003 * tileSize) {
            this.vy = 0;
        }
    };

    var rearShadeCache = [];
    var rearShadedImage = function(source) {
        if (!source || !source.width || !source.height) {
            return source;
        }
        for (var i = 0; i < rearShadeCache.length; i++) {
            if (rearShadeCache[i].source === source) {
                return rearShadeCache[i].image;
            }
        }
        var graphic = createGraphics(source.width, source.height, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.tint(205, 205, 205, 255);
        graphic.image(source, 0, 0, source.width, source.height);
        var result = graphic.get();
        if (rearShadeCache.length >= 128) {
            rearShadeCache.shift();
        }
        rearShadeCache.push({
            source: source,
            image: result
        });
        return result;
    };

    var playerHurtCanvasSupported = true;
    var playerHurtWarmFrame = -1;
    var playerHurtTexture = function(source) {
        if (!playerHurtCanvasSupported || !source || !source.width || !source.height) {
            return source;
        }
        if (source.playerHurtImage) {
            return source.playerHurtImage;
        }
        var graphic = createGraphics(source.width, source.height, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        var context = graphic.externals && graphic.externals.context;
        if (!context || typeof context.fillRect !== "function") {
            playerHurtCanvasSupported = false;
            return source;
        }
        graphic.image(source, 0, 0, source.width, source.height);
        context.save();
        context.globalCompositeOperation = "source-atop";
        context.fillStyle = "rgba(255, 0, 0, 0.45)";
        context.fillRect(0, 0, source.width, source.height);
        context.restore();
        source.playerHurtImage = graphic.get();
        return source.playerHurtImage;
    };

    var swingPoses = [
        [0,        0,  0,  0],
        [0.07,   -11, -5, -2],
        [0.22,    78, 45,  4],
        [0.34,    81, 18,  4],
        [0.49,    50,  3,  1],
        [0.66,    15, -2, -1],
        [1,        0,  0,  0]
    ];

    var swingSlope = function(a, b) {
        return a * b > 0 ? 2 * a * b / (a + b) : 0;
    };

    var interpolateSwing = function(previous, current, alpha) {
        var endingTicks = current > previous ? 0 : current;
        return previous + (endingTicks - previous) * alpha;
    };

    var sampleSwing = function(ticks) {
        var phase = 1 - constrain(ticks / swingDuration, 0, 1);
        var i = 1;
        while (phase > swingPoses[i][0]) {
            i++;
        }
        var from = swingPoses[i - 1];
        var to = swingPoses[i];
        var before = swingPoses[i - 2];
        var after = swingPoses[i + 1];
        var duration = to[0] - from[0];
        var t = (phase - from[0]) / duration;
        var t2 = t * t;
        var t3 = t2 * t;
        var pose = [];
        for (var channel = 1; channel < from.length; channel++) {
            var speed = (to[channel] - from[channel]) / duration;
            var startSpeed = before ? swingSlope((from[channel] - before[channel]) / (from[0] - before[0]), speed) : 0;
            var endSpeed = after ? swingSlope(speed, (after[channel] - to[channel]) / (after[0] - to[0])) : 0;
            pose.push((2 * t3 - 3 * t2 + 1) * from[channel] + (t3 - 2 * t2 + t) * startSpeed * duration +
                (-2 * t3 + 3 * t2) * to[channel] + (t3 - t2) * endSpeed * duration);
        }
        return pose;
    };

    var playerAxes = function(yaw, pitch, lean) {
        var cy = cos(yaw), sy = sin(yaw);
        var cp = cos(pitch), sp = sin(pitch);
        var cl = cos(lean), sl = sin(lean);
        return [
            [cy * cl, cy * sl, -sy],
            [sy * sp * cl - cp * sl, sy * sp * sl + cp * cl, cy * sp],
            [sy * cp * cl + sp * sl, sy * cp * sl - sp * cl, cy * cp]
        ];
    };

    var playerPoint = function(origin, axes, x, y, z) {
        return [
            origin[0] + axes[0][0] * x + axes[1][0] * y + axes[2][0] * z,
            origin[1] + axes[0][1] * x + axes[1][1] * y + axes[2][1] * z,
            origin[2] + axes[0][2] * x + axes[1][2] * y + axes[2][2] * z
        ];
    };

    var drawSkinFace = function(texture, origin, across, down, w, h, zoom) {
        var a = across[0] * zoom, b = across[1] * zoom;
        var c = down[0] * zoom, d = down[1] * zoom;
        var determinant = a * d - b * c;
        if (!texture || abs(determinant) < 0.002) {
            return;
        }
        pushMatrix();
        translate(origin[0], origin[1]);
        var angle = atan2(2 * (a * c + b * d), a * a + b * b - c * c - d * d) / 2;
        var ax = a * cos(angle) + c * sin(angle);
        var ay = b * cos(angle) + d * sin(angle);
        var length = sqrt(ax * ax + ay * ay);
        rotate(atan2(ay, ax));
        scale(length, determinant / length);
        rotate(-angle);
        image(texture, 0, 0, w, h);
        popMatrix();
    };

    var playerBoxFaces = [
        ["Right",  0, -1, 2, 1,  1, 1],
        ["Front",  2,  1, 0, 1,  1, 1],
        ["Left",   0,  1, 2, 1, -1, 1],
        ["Back",   2, -1, 0, 1, -1, 1],
        ["Top",    1, -1, 0, 2,  1, 1],
        ["Bottom", 1,  1, 0, 2,  1, 1]
    ];

    var armorFaceImages = {};
    var armorFaceTexture = function(stack, partName, faceName) {
        var type = stack && itemTypes[stack.id];
        if (!type || !type.armorMaterial) {
            return null;
        }
        var material = armorMaterials[type.armorMaterial];
        var leggings = type.armorSlot === "legs";
        var part = partName === "head" ? "head" : (partName === "body" ? "body" :
            (partName.indexOf("Arm") >= 0 ? "arm" : "leg"));
        var key = type.armorMaterial + ":" + (leggings ? 1 : 0) + ":" + partName + ":" + faceName;
        if (armorFaceImages[key]) {
            return armorFaceImages[key];
        }
        var sheet = textureDefinitions["armor_" + material.texture + "_" + (leggings ? "humanoid_leggings" : "humanoid")];
        if (!sheet) {
            return null;
        }
        var box = part === "head" ? [0, 0, 8, 8, 8] : part === "body" ? [16, 16, 8, 4, 12] :
            part === "arm" ? [40, 16, 4, 4, 12] : [0, 16, 4, 4, 12];
        var u = box[0], v = box[1], w = box[2], d = box[3], h = box[4];
        var face = faceName === "Right" ? [u, v + d, d, h] :
            faceName === "Front" ? [u + d, v + d, w, h] :
            faceName === "Left" ? [u + d + w, v + d, d, h] :
            faceName === "Back" ? [u + 2 * d + w, v + d, w, h] :
            faceName === "Top" ? [u + d, v, w, d] : [u + d + w, v, w, d];
        var graphic = createGraphics(face[2] * playerFaceResolution, face[3] * playerFaceResolution, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        var flip = partName.indexOf("left") === 0;
        for (var y = 0; y < face[3]; y++) {
            for (var x = 0; x < face[2]; x++) {
                var pixel = texturePixel(sheet, face[0] + (flip ? face[2] - 1 - x : x), face[1] + y);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x * playerFaceResolution, y * playerFaceResolution,
                        playerFaceResolution, playerFaceResolution);
                }
            }
        }
        armorFaceImages[key] = graphic.get();
        return armorFaceImages[key];
    };
    var armorForPart = function(partName, layer, equipment) {
        equipment = equipment || armor;
        if (partName === "head") {
            return layer === 3 ? equipment[0] : null;
        }
        if (partName === "body") {
            return layer === 2 ? equipment[2] : equipment[1];
        }
        if (partName.indexOf("Arm") >= 0) {
            return layer === 3 ? equipment[1] : null;
        }
        return layer === 2 ? equipment[2] : equipment[3];
    };

    var drawPlayerBox = function(part, mobFaces, hurt, equipment, renderer) {
        renderer = renderer || worldRenderer;
        var axes = part.axes;
        var scaleDepth = part.zoom;
        for (var layer = 0; layer < 4; layer++) {
            if (part.singleLayer && layer > 0) {
                continue;
            }
            var armorStack = layer >= 2 && (!mobFaces || equipment) ? armorForPart(part.base, layer, equipment) : null;
            if (layer >= 2 && !armorStack) {
                continue;
            }
            var expansion = layer === 0 ? 0 : layer === 1 ? part.shell : (layer === 2 ? 0.35 : 0.55);
            var bounds = [part.w / 2 + expansion, part.h / 2 + expansion, part.d / 2 + expansion];
            for (var i = 0; i < playerBoxFaces.length; i++) {
                var face = playerBoxFaces[i];
                var normal = axes[face[1]][2] * face[2];
                if (normal <= 0.003) {
                    continue;
                }
                var across = axes[face[3]];
                var down = axes[face[4]];
                var corner = [0, 0, 0];
                corner[face[1]] = bounds[face[1]] * face[2];
                corner[face[3]] = -bounds[face[3]] * face[5];
                corner[face[4]] = -bounds[face[4]] * face[6];
                var origin = playerPoint(part.center, axes, corner[0] * scaleDepth, corner[1] * scaleDepth, corner[2] * scaleDepth);
                var texture = layer >= 2 ? armorFaceTexture(armorStack, part.base, face[0]) :
                    (mobFaces || skinAssets.images)[(layer ? part.overlay : part.base) + face[0]];
                var shadedFace = !mobFaces && (i === 0 || i === 2 || i === 3 || i === 5);
                if (shadedFace && !renderer.actor) {
                    texture = rearShadedImage(texture);
                }
                if (!hurt && !mobFaces && texture && !texture.playerHurtImage && playerHurtWarmFrame !== frameCount) {
                    playerHurtWarmFrame = frameCount;
                    playerHurtTexture(texture);
                }
                if (hurt) {
                    texture = playerHurtTexture(texture);
                } else if (layer >= 2) {
                    texture = enchantedTexture(texture, armorStack);
                }
                if (renderer.actor) {
                    renderer.actorQuad(texture, origin,
                        [across[0] * face[5], across[1] * face[5], across[2] * face[5]], down,
                        bounds[face[3]] * 2, bounds[face[4]] * 2, scaleDepth, shadedFace ? 205 : 255);
                } else {
                    drawSkinFace(texture, origin, [across[0] * face[5], across[1] * face[5]], down,
                        bounds[face[3]] * 2, bounds[face[4]] * 2, scaleDepth);
                }
            }
        }
    };

    var playerBox = function(base, overlay, pivot, axes, w, h, d, shell, offset, zoom) {
        return {
            base: base,
            overlay: overlay,
            center: playerPoint(pivot, axes, 0, offset * zoom, 0),
            axes: axes,
            w: w,
            h: h,
            d: d,
            shell: shell,
            zoom: zoom
        };
    };

    var itemTexture = function(type) {
        var block = type.block !== undefined ? blockTypes[type.block] : null;
        var foliage = block && block.leaves && block.leaves.foliage;
        if (foliage) {
            var color = foliage === true ? biomeTypes.plains.foliageColor : foliage;
            return tintedTexture(type.texture, color);
        }
        if (!textures[type.texture]) {
            requestTexture(type.texture);
        }
        return textures[type.texture];
    };

    var drawHeldModel = function(part, model, renderer) {
        var pose = part.itemPose || 0;
        var turn = ((model.idleTurn || 0) * (1 - pose) + (model.activeTurn || 0) * pose) * (part.side || 1);
        var pitch = (model.idlePitch || 0) * (1 - pose) + (model.activePitch || 0) * pose;
        var roll = (model.idleRoll || 0) * (1 - pose) + (model.activeRoll || 0) * pose;
        var cy = cos(turn);
        var sy = sin(turn);
        var cp = cos(pitch);
        var sp = sin(pitch);
        var cr = cos(roll);
        var sr = sin(roll);
        var source = part.axes;
        var axes = [[], [], []];
        for (var i = 0; i < 3; i++) {
            var rotatedX = source[0][i] * cy - source[2][i] * sy;
            var rotatedZ = source[0][i] * sy + source[2][i] * cy;
            var rotatedY = source[1][i] * cp + rotatedZ * sp;
            axes[0][i] = rotatedX * cr + rotatedY * sr;
            axes[1][i] = rotatedY * cr - rotatedX * sr;
            axes[2][i] = rotatedZ * cp - source[1][i] * sp;
        }
        var restOffset = model.restOffset || [0, 0, 0];
        var blockOffset = model.blockOffset || restOffset;
        var anchor = playerPoint(part.grip, source,
            (restOffset[0] + (blockOffset[0] - restOffset[0]) * pose) * part.zoom,
            (restOffset[1] + (blockOffset[1] - restOffset[1]) * pose) * part.zoom,
            (restOffset[2] + (blockOffset[2] - restOffset[2]) * pose) * part.zoom);
        var pieces = [];
        for (var pieceIndex = 0; pieceIndex < model.pieces.length; pieceIndex++) {
            var piece = model.pieces[pieceIndex];
            var center = playerPoint(anchor, axes, piece.offset[0] * part.zoom,
                piece.offset[1] * part.zoom, piece.offset[2] * part.zoom);
            pieces.push({base: piece.name, center: center, axes: axes, w: piece.size[0], h: piece.size[1],
                d: piece.size[2], shell: 0, zoom: part.zoom, singleLayer: true});
        }
        pieces.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        for (var pieceIndex = 0; pieceIndex < pieces.length; pieceIndex++) {
            drawPlayerBox(pieces[pieceIndex], model.faces, false, null, renderer);
        }
    };

    var drawHeldItem = function(part, renderer) {
        renderer = renderer || worldRenderer;
        var stack = part.stack;
        var type = stack && itemTypes[stack.id];
        if (!type) {
            return;
        }
        if (type.heldModel) {
            drawHeldModel(part, type.heldModel, renderer);
            return;
        }
        var texture = enchantedTexture(itemTexture(type), stack);
        var modelType = type;
        if (stack.id === "bow" && (player.bowStack === stack || part.bowDraw > 0)) {
            var bowProgress = player.bowStack === stack ? player.bowTicks / 20 : part.bowDraw;
            var bowFrame = bowProgress >= 0.9 ? 2 : bowProgress >= 0.65 ? 1 : 0;
            var bowTexture = "bow_pulling_" + bowFrame;
            modelType = {texture: bowTexture};
            texture = textures[bowTexture];
            if (!texture) {
                requestTexture(bowTexture);
            }
        }
        if (!texture) {
            requestTexture(type.texture);
            return;
        }
        var axes = part.axes;
        var armDown = axes[1];
        var armForward = axes[2];
        var across;
        var down;
        var anchorX;
        var anchorY;
        var size;

        if (type.tool || stack.id === "stick" || stack.id === "torch" || stack.id === "bow") {
            var angle = 82;
            var alongY = -cos(angle);
            var alongZ = sin(angle);
            var edgeY = -sin(angle);
            var edgeZ = -cos(angle);
            size = stack.id === "bow" ? 14.4 : 13 * (type.modelScale || 1);
            if (stack.id === "torch") {
                across = [edgeY * armDown[0] + edgeZ * armForward[0], edgeY * armDown[1] + edgeZ * armForward[1], edgeY * armDown[2] + edgeZ * armForward[2]];
                down = [-alongY * armDown[0] - alongZ * armForward[0], -alongY * armDown[1] - alongZ * armForward[1], -alongY * armDown[2] - alongZ * armForward[2]];
                anchorX = size / 2;
                anchorY = size * 15 / 16;
            } else {
                var diagonal = sqrt(0.5);
                across = [
                    diagonal * ((alongY + edgeY) * armDown[0] + (alongZ + edgeZ) * armForward[0]),
                    diagonal * ((alongY + edgeY) * armDown[1] + (alongZ + edgeZ) * armForward[1]),
                    diagonal * ((alongY + edgeY) * armDown[2] + (alongZ + edgeZ) * armForward[2])
                ];
                down = [
                    diagonal * ((edgeY - alongY) * armDown[0] + (edgeZ - alongZ) * armForward[0]),
                    diagonal * ((edgeY - alongY) * armDown[1] + (edgeZ - alongZ) * armForward[1]),
                    diagonal * ((edgeY - alongY) * armDown[2] + (edgeZ - alongZ) * armForward[2])
                ];
                anchorX = size * (stack.id === "bow" ? 0.5 : 3 / 16);
                anchorY = size * (stack.id === "bow" ? 0.5 : 13 / 16);
            }
        } else {
            across = armForward;
            down = armDown;
            var heldBlock = type.block !== undefined && blockTypes[type.block] &&
                blockTypes[type.block].solid && !blockTypes[type.block].plant && !blockTypes[type.block].depthModel;
            size = heldBlock ? 9 / 1.4 : 9;
            anchorX = size * (heldBlock ? 0.1 : 0.35);
            anchorY = size * (heldBlock ? 0.25 : 0.44);
        }

        if (part.eatBlend) {
            across = [across[0] + (1 - across[0]) * part.eatBlend, across[1] * (1 - part.eatBlend), (across[2] || 0) * (1 - part.eatBlend)];
            down = [down[0] * (1 - part.eatBlend), down[1] + (1 - down[1]) * part.eatBlend, (down[2] || 0) * (1 - part.eatBlend)];
        }
        var grip = stack.id === "bow" ? part.grip : playerPoint(part.grip, axes, 0, 0.6 * part.zoom, -0.8 * part.zoom);
        var origin = [
            grip[0] - (anchorX * across[0] + anchorY * down[0]) * part.zoom,
            grip[1] - (anchorX * across[1] + anchorY * down[1]) * part.zoom,
            grip[2] - (anchorX * (across[2] || 0) + anchorY * (down[2] || 0)) * part.zoom
        ];
        if (renderer.actor) {
            renderer.heldItemModel(modelType, texture, origin, across, down, size, part.zoom);
        } else {
            drawSkinFace(texture, origin, across, down, size, size, part.zoom);
        }
    };

    Player.prototype.render = function(x, y, renderHeight, alpha, preview, renderer) {
        renderer = renderer || worldRenderer;
        if (!skinAssets.ready) {
            return;
        }
        alpha = alpha === undefined ? 1 : alpha;
        var unit = tileSize * 1.8 / 32;
        var yaw = preview ? preview.bodyYaw : this.previousRenderYaw + (this.renderYaw - this.previousRenderYaw) * alpha;
        var turn = yaw / 69;
        var swing = sampleSwing(preview ? 0 : interpolateSwing(this.previousSwingTicks, this.swingTicks, alpha));
        var offSwing = sampleSwing(preview ? 0 : interpolateSwing(this.previousOffSwingTicks, this.offSwingTicks, alpha));
        var walkPhase = this.previousWalkPhase + (this.walkPhase - this.previousWalkPhase) * alpha;
        var walkAmount = this.previousWalkAmount + (this.walkAmount - this.previousWalkAmount) * alpha;
        var walk = preview ? 0 : sin(walkPhase) * walkAmount * 38;
        var crouch = constrain((tileSize * 1.8 - renderHeight) / (tileSize * 0.3), 0, 1);
        var bodyDrive = swing[2] + offSwing[2] * 0.55;
        var bodyYaw = yaw - turn * bodyDrive;
        var bodyLean = turn * 9 * crouch;
        var hip = [0, -12 + crouch * 2.6, 0];
        var torso = playerAxes(bodyYaw, 0, bodyLean);
        var neck = playerPoint(hip, torso, 0, -12, 0);
        var headYaw = preview ? preview.headYaw : this.previousHeadYaw + (this.headYaw - this.previousHeadYaw) * alpha;
        headYaw = constrain(headYaw, bodyYaw - 55, bodyYaw + 55);
        var look;
        if (preview) {
            look = preview.headPitch;
        } else {
            var aimX = mouseX / camera.zoom - (x + this.w / 2 + neck[0] * unit);
            var aimY = mouseY / camera.zoom - (y + renderHeight + (neck[1] - 4) * unit);
            look = constrain(atan2(aimY, abs(aimX) + 2), -58, 58);
        }
        var head = playerAxes(headYaw, -look, turn * crouch * 2);
        var legs = playerAxes(yaw, 0, 0);
        var armWidth = skinAssets.definition.model === "slim" ? 3 : 4;
        var parts = [
            playerBox("body", "jacket", hip, torso, 8, 12, 4, 0.22, -6, 1),
            playerBox("head", "hat", neck, head, 8, 8, 8, 0.42, -4, 1)
        ];

        for (var side = -1; side <= 1; side += 2) {
            var name = side < 0 ? "right" : "left";
            var stride = side * walk;
            var leg = playerAxes(yaw, stride, 0);
            var legPivot = playerPoint([0, -12, 0], legs, side * 2, 0, 0);
            parts.push(playerBox(name + "Leg", name + "Pants", legPivot, leg, 4, 12, 4, 0.2, 6, 1));

            var handSwing = side < 0 ? swing : offSwing;
            var otherSwing = side < 0 ? offSwing : swing;
            var stack = side < 0 ? selectedStack() : offhand[0];
            var shoulder = playerPoint(neck, torso, side * (4 + armWidth / 2), 0, 0);
            var activity = constrain((abs(handSwing[0]) + abs(handSwing[1])) / 70, 0, 1);
            var pitch = constrain((-stride + (stack ? 15 : 0)) * (1 - activity) + handSwing[0] + otherSwing[0] * 0.16, -58, 90);
            var armYaw = bodyYaw - turn * handSwing[1];
            var lean = bodyLean * 0.45 + side * 3;
            var hand = side < 0 ? "main" : "off";
            var eatingHand = !preview && this.eating && this.eatSlot === stack && this.eatHand === hand;
            var shieldHand = !preview && stack && stack.id === "shield" &&
                this.lastShieldStack === stack && this.lastShieldHand === hand;
            var shieldRaise = shieldHand ? this.previousShieldPose + (this.shieldPose - this.previousShieldPose) * alpha : 0;
            if (shieldRaise > 0) {
                pitch += ((itemTypes.shield.heldModel.armPitch || 0) - look - pitch) * shieldRaise;
                armYaw += (headYaw - armYaw) * shieldRaise * 0.65;
            }
            var mouth;
            var raise = 0;
            var armLength = 1;
            if (eatingHand) {
                var eatTime = this.eatTicks + alpha;
                raise = constrain(eatTime / 5, 0, 1);
                raise = raise * raise * (3 - 2 * raise);
                var biteBob = max(0, 1 - abs(cos(eatTime * 72))) * 1.4;
                mouth = playerPoint(neck, head, side * 0.7, -1.1 - biteBob, 5.4);
                var reachX = mouth[0] - shoulder[0];
                var reachY = mouth[1] - shoulder[1];
                var reachZ = mouth[2] - shoulder[2];
                var reach = sqrt(reachX * reachX + reachY * reachY + reachZ * reachZ);
                armLength += (constrain(reach / 10.35, 0.45, 1) - 1) * raise;
                var eatLean = atan2(-reachX, reachY);
                var eatPitch = atan2(reachZ, sqrt(reachX * reachX + reachY * reachY));
                pitch += (eatPitch - pitch) * raise;
                armYaw *= 1 - raise;
                lean += (eatLean - lean) * raise;
            }
            if (!preview && this.bowStack) {
                pitch = 75 - look;
                armYaw = headYaw + side * 8;
            }
            var arm = playerAxes(armYaw, pitch, lean);
            if (eatingHand) {
                arm[1][0] *= armLength;
                arm[1][1] *= armLength;
                arm[1][2] *= armLength;
            }
            var zoom = 1 + max(0, arm[1][2]) * max(0, handSwing[1]) * 0.0025;
            var armBox = playerBox(name + "Arm", name + "Sleeve", shoulder, arm, armWidth, 12, 4, 0.22, 6, zoom);
            armBox.grip = playerPoint(armBox.center, arm, 0, 4.35 * zoom, 1.1 * zoom);
            if (eatingHand) {
                for (var axis = 0; axis < 3; axis++) {
                    armBox.grip[axis] += (mouth[axis] - armBox.grip[axis]) * raise;
                }
            }
            armBox.stack = stack;
            armBox.eatBlend = raise;
            armBox.itemPose = shieldRaise;
            armBox.side = side;
            parts.push(armBox);
        }

        parts.sort(function(a, b) {
            return a.center[2] - b.center[2];
        });
        if (!renderer.actor) {
            pushMatrix();
            noSmooth();
            translate(x + this.w / 2, y + renderHeight);
            scale(unit);
        }
        var hurtAge = millis() - this.hurtTime;
        var hurt = !preview && hurtAge >= 0 && hurtAge < 500 && simulationTicks < this.hurtFlashUntilTick;
        for (var p = 0; p < parts.length; p++) {
            var part = parts[p];
            if (!preview && this.embeddedArrows && renderer.actor) {
                renderer.drawEmbeddedArrows(this, part);
            }
            if (part.stack) {
                drawHeldItem(part, renderer);
            }
            drawPlayerBox(part, null, hurt, null, renderer);
        }
        if (!renderer.actor) {
            popMatrix();
        }
    };

    var igniteEntity = function(entity, ticks) {
        if (entity && entity.health > 0 && !waterContact(entity)) {
            var fireProtection = 0;
            var equipment = entity.armorEquipment || [];
            for (var i = 0; i < equipment.length; i++) {
                fireProtection = max(fireProtection, enchantmentLevel(equipment[i], "fire_protection"));
            }
            ticks = floor(ticks * max(0, 1 - fireProtection * 0.15));
            var wasBurning = entity.burnTicks > 0;
            entity.burnTicks = max(entity.burnTicks || 0, ticks);
            if (!wasBurning && entity.burnTicks > 0 && entity.onIgnited) {
                entity.onIgnited();
            }
        }
    };
    var updateEntityFire = function(entity) {
        if (!entity.burnTicks || entity.health <= 0) {
            return;
        }
        if (waterContact(entity)) {
            entity.burnTicks = 0;
            return;
        }
        entity.burnTicks--;
        if (simulationTicks % 20 === 0 && entity.damage) {
            entity.damage(1, "fire");
        }
    };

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
                type.name === "andesite" || type.name === "iron_block" || type.name === "gold_block" ||
                type.name === "diamond_block" || type.name === "emerald_block") {
            return 6;
        }
        if (type.name.indexOf("_ore") >= 0) {
            return 3;
        }
        if (type.plant || type.torch || type.fire) {
            return 0;
        }
        if (type.leaves) {
            return 0.2;
        }
        if (type.glass) {
            return 0.3;
        }
        if (type.log) {
            return 2;
        }
        if (type.wood || type.fence || type.fenceGate || type.name.indexOf("planks") >= 0 ||
                (type.slab || type.stair) && type.texture && type.texture.indexOf("planks") >= 0) {
            return 3;
        }
        return max(0, type.hardness || 0);
    };

    var explosionBlockDrops = function(id, state) {
        var type = blockTypes[id];
        var drops = [];
        var add = function(name, count) {
            if (name && itemTypes[name] && count > 0) {
                drops.push({id: name, count: count});
            }
        };
        if (type.glass) {
            return drops;
        }
        if (type.crop && type.cropAge !== undefined) {
            var crop = type.crop;
            if (type.cropAge === crop.maxAge) {
                add(crop.produce, 1);
                var seeds = 1;
                for (var roll = 0; roll < 3; roll++) {
                    if (random(1) < 4 / 7) {
                        seeds++;
                    }
                }
                add(crop.seed, seeds);
                if (crop.produce === "potato" && random(1) < 0.02) {
                    add("poisonous_potato", 1);
                }
            } else {
                add(crop.seed, 1);
            }
            return drops;
        }
        if (type.leaves) {
            var tree = type.leaves;
            if (!tree.hanging && random(1) < (tree.saplingChance || 0.05)) {
                add(tree.plantItem, 1);
            }
            if (random(1) < 0.02) {
                add("stick", 1 + floor(random(2)));
            }
            if (tree.apples && random(1) < 0.005) {
                add("apple", 1);
            }
            return drops;
        }
        if (id === 22) {
            if (random(1) < 0.125) {
                add("wheat_seeds", 1);
            }
        } else if (id === bookshelfId) {
            add("book", 3);
        } else if (id === snowBlockId || type.snowLayers) {
            add("snowball", type.snowLayers || 4);
        } else if (type.cropAge === undefined) {
            var name = type.farmland ? "dirt" : type.oreDrop ? type.oreDrop.drop :
                type.drop || blockDrops[id] || type.name;
            if (id === 18 && random(1) < 0.1) {
                name = "flint";
            }
            var count = type.slab && state && state.double ? 2 : type.oreDrop ? type.oreDrop.minDrop || 1 : 1;
            if (type.oreDrop && type.oreDrop.maxDrop) {
                count += floor(random(type.oreDrop.maxDrop - count + 1));
            }
            add(name, count);
        }
        return drops;
    };

    var explosionExposure = function(x, y, entity) {
        var visible = 0;
        var samples = 0;
        var stepX = 1 / (entity.w / tileSize * 2 + 1);
        var stepY = 1 / (entity.h / tileSize * 2 + 1);
        var offsetX = (1 - floor(1 / stepX) * stepX) / 2;
        for (var row = 0; row <= 1; row += stepY) {
            for (var column = 0; column <= 1; column += stepX) {
                var targetX = entity.x + entity.w * column + offsetX * tileSize;
                var targetY = entity.y + entity.h * row;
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
        var keys = Object.keys(affected);
        for (var primingIndex = 0; primingIndex < keys.length; primingIndex++) {
            var primingPosition = affected[keys[primingIndex]];
            var primingType = blockTypes[blockAt(primingPosition.x, primingPosition.y)];
            if (primingType && primingType.tnt) {
                primeTnt(primingPosition.x, primingPosition.y, 10 + floor(random(20)), this.source);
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
                var equipment = entity === player ? armor : entity.armorEquipment || [];
                var blastProtection = 0;
                for (var armorIndex = 0; armorIndex < equipment.length; armorIndex++) {
                    blastProtection = max(blastProtection, enchantmentLevel(equipment[armorIndex], "blast_protection"));
                }
                var knockback = impact * (1 - resistance) * max(0, 1 - 0.15 * blastProtection);
                var eyeY = entity.living ? entity.y + entity.h - (entity.eyeHeight || 0) * tileSize : entity.y + entity.h / 2;
                var knockbackY = eyeY - this.y;
                var directionLength = sqrt(dx * dx + knockbackY * knockbackY);
                if (directionLength > 0) {
                    entity.vx += dx / directionLength * knockback * tileSize;
                    entity.vy += knockbackY / directionLength * knockback * tileSize;
                }
            }
        }
        for (var blockIndex = 0; blockIndex < keys.length; blockIndex++) {
            var position = affected[keys[blockIndex]];
            var blockId = blockAt(position.x, position.y);
            var block = blockTypes[blockId];
            if (!block || blockId === 0 || isWater(blockId) || isLava(blockId)) {
                continue;
            }
            if (!block.tnt) {
                var drops = explosionBlockDrops(blockId, blockStates[blockKey(position.x, position.y)]);
                if (!breakBlock(position.x, position.y)) {
                    continue;
                }
                for (var dropIndex = 0; dropIndex < drops.length; dropIndex++) {
                    var stack = drops[dropIndex];
                    var count = 0;
                    for (var itemIndex = 0; itemIndex < stack.count; itemIndex++) {
                        if (this.source instanceof PrimedTnt || random(1) < 1 / this.power) {
                            count++;
                        }
                    }
                    if (count) {
                        dropItem(stack.id, count, (position.x + 0.375) * tileSize, (position.y + 0.35) * tileSize,
                            random(-0.04, 0.04) * tileSize, -0.14 * tileSize);
                    }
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

    var enchantingRules = {};
    var enchantingNames = Object.keys(enchantmentTypes);
    for (var enchantingIndex = 0; enchantingIndex < enchantingNames.length; enchantingIndex++) {
        var enchantingName = enchantingNames[enchantingIndex];
        if (enchantmentTypes[enchantingName].offer) {
            enchantingRules[enchantingName] = enchantmentTypes[enchantingName].offer;
        }
    }
    var enchantingAccepts = function(stack) {
        if (!stack || stack.enchantments && Object.keys(stack.enchantments).length) {
            return false;
        }
        if (stack.id === "book") {
            return true;
        }
        var type = itemTypes[stack.id];
        if (!type || !(type.armorSlot || type.tool === "sword" || type.tool === "axe" || type.tool === "pickaxe" ||
                type.tool === "shovel" || type.tool === "hoe" || type.tool === "mace" || stack.id === "bow")) {
            return false;
        }
        var names = Object.keys(enchantingRules);
        for (var i = 0; i < names.length; i++) {
            if (canEnchant(stack, names[i], 1)) {
                return true;
            }
        }
        return false;
    };
    var forEachEnchantingShelf = function(tableX, tableY, action) {
        for (var side = -1; side <= 1; side += 2) {
            for (var dy = -1; dy <= 0; dy++) {
                var gap = blockAt(tableX + side, tableY + dy);
                if ((gap === 0 || blockTypes[gap].plant || blockTypes[gap].snowLayers) &&
                        blockAt(tableX + side * 2, tableY + dy) === bookshelfId) {
                    action(tableX + side * 2, tableY + dy);
                }
            }
        }
    };
    var enchantingPower = function(table) {
        var power = 0;
        forEachEnchantingShelf(table.x, table.y, function() {
            power += 4;
        });
        return min(15, power);
    };
    var enchantingRandom = function(seed) {
        var low = ((seed >>> 0) % 16777216) ^ 15525485;
        var high = ((seed < 0 ? 16776960 : 0) + floor((seed >>> 0) / 16777216)) ^ 1502;
        var bits = function(count) {
            var product = low * 15525485 + 11;
            high = (high * 15525485 + low * 1502 + floor(product / 16777216)) % 16777216;
            low = product % 16777216;
            return floor((high * 16777216 + low) / pow(2, 48 - count));
        };
        var next = function(bound) {
            if ((bound & (bound - 1)) === 0) {
                return floor(bound * bits(31) / 2147483648);
            }
            var value;
            var result;
            do {
                value = bits(31);
                result = value % bound;
            } while (value - result + bound - 1 >= 2147483648);
            return result;
        };
        next.fraction = function() {
            return bits(24) / 16777216;
        };
        return next;
    };
    var enchantingItemValue = function(stack) {
        var item = itemTypes[stack.id];
        if (stack.id === "mace") {
            return 15;
        }
        var material = item.armorMaterial || stack.id.split("_")[0];
        var values = item.armorSlot ? {leather: 15, chainmail: 12, iron: 9, golden: 25, diamond: 10, netherite: 15, copper: 9} :
            {wooden: 15, stone: 5, iron: 14, golden: 22, diamond: 10, netherite: 15};
        return values[material] || 1;
    };
    var enchantingCandidates = function(stack, power) {
        var candidateStack = stack.id === "book" ? {id: "enchanted_book"} : stack;
        var result = [];
        var names = Object.keys(enchantingRules);
        for (var i = 0; i < names.length; i++) {
            var name = names[i];
            var rule = enchantingRules[name];
            if (!canEnchant(candidateStack, name, 1) || (name === "sharpness" || name === "smite" || name === "fire_aspect") && stack.id !== "book" && itemTypes[stack.id].tool !== "sword") {
                continue;
            }
            for (var level = enchantmentTypes[name].max; level > 0; level--) {
                var minimum = rule.base + (level - 1) * rule.step;
                if (power >= minimum && power <= minimum + rule.span) {
                    result.push({name: name, level: level, weight: rule.weight});
                    break;
                }
            }
        }
        return result;
    };
    var enchantingPick = function(candidates, next) {
        var total = 0;
        for (var i = 0; i < candidates.length; i++) {
            total += candidates[i].weight;
        }
        if (!total) {
            return null;
        }
        var selection = next(total);
        for (var index = 0; index < candidates.length; index++) {
            selection -= candidates[index].weight;
            if (selection < 0) {
                return candidates[index];
            }
        }
        return null;
    };
    var enchantingOffers = function(table) {
        var stack = table.slots[0];
        var shelves = enchantingPower(table);
        var key = (stack ? stack.id : "") + ":" + shelves + ":" + enchantingSeed;
        if (table.offersKey === key) {
            return table.offers;
        }
        table.offersKey = key;
        table.offers = [];
        if (!enchantingAccepts(stack)) {
            return table.offers;
        }
        var costRandom = enchantingRandom(enchantingSeed);
        var costs = [];
        for (var row = 0; row < 3; row++) {
            var base = 1 + costRandom(8) + floor(shelves / 2) + costRandom(shelves + 1);
            costs.push(row === 0 ? max(1, floor(base / 3)) : row === 1 ? floor(base * 2 / 3) + 1 : max(base, shelves * 2));
        }
        for (var offerIndex = 0; offerIndex < 3; offerIndex++) {
            var required = costs[offerIndex];
            if (required < offerIndex + 1) {
                table.offers.push(null);
                continue;
            }
            var next = enchantingRandom(enchantingSeed + offerIndex | 0);
            var value = enchantingItemValue(stack);
            var power = required + 1 + next(floor(value / 4) + 1) + next(floor(value / 4) + 1);
            power = max(1, floor(power * (1 + (next.fraction() + next.fraction() - 1) * 0.15) + 0.5));
            var candidates = enchantingCandidates(stack, power);
            var picked = [];
            var choice = enchantingPick(candidates, next);
            while (choice) {
                picked.push(choice);
                var remaining = [];
                for (var i = 0; i < candidates.length; i++) {
                    var candidate = candidates[i];
                    if (candidate.name !== choice.name && enchantmentsCompatible(candidate.name, choice.name)) {
                        remaining.push(candidate);
                    }
                }
                candidates = remaining;
                if (!candidates.length || next(50) > power) {
                    break;
                }
                power = floor(power / 2);
                choice = enchantingPick(candidates, next);
            }
            if (stack.id === "book" && picked.length > 1) {
                picked.splice(next(picked.length), 1);
            }
            table.offers.push(picked.length ? {level: required, enchantments: picked, clue: picked[next(picked.length)]} : null);
        }
        return table.offers;
    };
    var chooseEnchantingOffer = function(x, y) {
        var layout = inventoryLayout();
        var px = (x - layout.x) / layout.scale;
        var py = (y - layout.y) / layout.scale;
        if (px < 59 || px >= 168 || py < 14 || py >= 71) {
            return false;
        }
        var index = floor((py - 14) / 19);
        var offer = enchantingOffers(openEnchanting)[index];
        var item = openEnchanting.slots[0];
        var lapis = openEnchanting.slots[1];
        if (!offer || !item || !lapis || lapis.id !== "lapis_lazuli" || lapis.count < index + 1 || player.xpLevel < offer.level) {
            return true;
        }
        if (item.id === "book") {
            item.id = "enchanted_book";
        }
        var enchantments = {};
        for (var i = 0; i < offer.enchantments.length; i++) {
            var enchantment = offer.enchantments[i];
            enchantments[enchantment.name] = enchantment.level;
        }
        enchantStack(item, enchantments);
        lapis.count -= index + 1;
        if (!lapis.count) {
            openEnchanting.slots[1] = null;
        }
        var fraction = player.xpProgress / player.experienceToNextLevel();
        player.xpLevel -= index + 1;
        player.xpProgress = floor(fraction * player.experienceToNextLevel());
        enchantingSeed = floor(random(2147483647));
        openEnchanting.offersKey = null;
        return true;
    };
    var galacticWords = ["the", "elder", "scrolls", "klaatu", "berata", "niktu", "xyzzy", "bless", "curse", "light", "darkness",
        "fire", "air", "earth", "water", "hot", "dry", "cold", "wet", "ignite", "snuff", "embiggen", "twist", "shorten", "stretch",
        "fiddle", "destroy", "imbue", "galvanize", "enchant", "free", "limited", "range", "of", "towards", "inside", "sphere", "cube",
        "self", "other", "ball", "mental", "physical", "grow", "shrink", "demon", "elemental", "spirit", "animal", "creature", "beast",
        "humanoid", "undead", "fresh", "stale"];
    var galacticGlyphs = null;
    var prepareGalacticGlyphs = function() {
        var definition = textureDefinitions.font_sga;
        if (galacticGlyphs || !definition) {
            return;
        }
        galacticGlyphs = {};
        for (var code = 32; code < 127; code++) {
            var pixels = [];
            var maximum = -1;
            for (var gy = 0; gy < 8; gy++) {
                for (var gx = 0; gx < 8; gx++) {
                    var pixel = texturePixel(definition, code % 16 * 8 + gx, floor(code / 16) * 8 + gy);
                    if (pixel && pixel[3]) {
                        pixels.push([gx, gy]);
                        maximum = max(maximum, gx);
                    }
                }
            }
            galacticGlyphs[String.fromCharCode(code)] = {pixels: pixels, advance: code === 32 ? 4 : maximum + 2};
        }
    };
    var galacticWidth = function(value) {
        var total = 0;
        for (var i = 0; i < value.length; i++) {
            total += galacticGlyphs[value.charAt(i)].advance;
        }
        return total;
    };
    var drawGalacticOffer = function(row, x, y, unit, enabled, highlighted) {
        prepareGalacticGlyphs();
        if (!galacticGlyphs) {
            return;
        }
        var next = enchantingRandom(enchantingSeed + row * 997);
        var words = [];
        var count = 3 + next(3);
        for (var i = 0; i < count; i++) {
            words.push(galacticWords[next(galacticWords.length)]);
        }
        var lines = [""];
        for (var wordIndex = 0; wordIndex < words.length; wordIndex++) {
            var index = lines.length - 1;
            var candidate = lines[index] ? lines[index] + " " + words[wordIndex] : words[wordIndex];
            var maxWidth = index === 0 ? 85 : 68;
            if (galacticWidth(candidate) > maxWidth && lines[index] && lines.length < 2) {
                if (galacticWidth(words[wordIndex]) <= 68) {
                    lines.push(words[wordIndex]);
                }
            } else if (galacticWidth(candidate) <= maxWidth) {
                lines[index] = candidate;
            }
        }
        noStroke();
        var color = enabled ? (highlighted ? [255, 255, 128] : [215, 198, 162]) : [98, 88, 72];
        fill(color[0], color[1], color[2]);
        for (var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
            var cursor = x;
            var line = lines[lineIndex];
            for (var charIndex = 0; charIndex < line.length; charIndex++) {
                var glyph = galacticGlyphs[line.charAt(charIndex)];
                for (var pixelIndex = 0; pixelIndex < glyph.pixels.length; pixelIndex++) {
                    var point = glyph.pixels[pixelIndex];
                    rect(cursor + point[0] * unit, y + (lineIndex * 8 + point[1]) * unit, unit, unit);
                }
                cursor += glyph.advance * unit;
            }
        }
    };
    var enchantingOfferHovered = function(x, y, unit, row) {
        return mouseX >= x + 60 * unit && mouseX < x + 168 * unit &&
            mouseY >= y + (14 + row * 19) * unit && mouseY < y + (33 + row * 19) * unit;
    };
    var renderEnchantingPanel = function(x, y, unit) {
        var panel = textures.enchanting_panel;
        if (panel) {
            image(panel, x, y, 176 * unit, 166 * unit);
        } else {
            requestTexture("enchanting_panel");
            image(hudAssets.images.inventory_panel, x, y, 176 * unit, 166 * unit);
        }
        drawGuiText("Enchant", x + 8 * unit, y + 6 * unit, unit, "left", 64, 64, 64, false);
        drawInventoryStack(openEnchanting.slots[0], x + 15 * unit, y + 47 * unit, unit);
        drawInventoryStack(openEnchanting.slots[1], x + 35 * unit, y + 47 * unit, unit);
        var offers = enchantingOffers(openEnchanting);
        var lapis = openEnchanting.slots[1];
        for (var row = 0; row < 3; row++) {
            var offer = offers[row];
            var enabled = !!offer && !!lapis && lapis.id === "lapis_lazuli" && lapis.count >= row + 1 && player.xpLevel >= offer.level;
            var highlighted = enabled && enchantingOfferHovered(x, y, unit, row);
            var slotName = "enchant_gui_enchantment_slot" + (enabled ? highlighted ? "_highlighted" : "" : "_disabled");
            var slotSprite = textures[slotName];
            if (slotSprite) {
                image(slotSprite, x + 60 * unit, y + (14 + row * 19) * unit, 108 * unit, 19 * unit);
            }
            if (!offer) {
                continue;
            }
            var iconName = "enchant_gui_level_" + (row + 1) + (enabled ? "" : "_disabled");
            if (textures[iconName]) {
                image(textures[iconName], x + 61 * unit, y + (15 + row * 19) * unit, 16 * unit, 16 * unit);
            }
            drawGalacticOffer(row, x + 80 * unit, y + (16 + row * 19) * unit, unit, enabled, highlighted);
            drawGuiText(offer.level, x + 166 * unit, y + (24 + row * 19) * unit, unit, "right",
                enabled ? 128 : 60, enabled ? 255 : 60, enabled ? 32 : 60, true);
        }
        drawGuiText("Inventory", x + 8 * unit, y + 73 * unit, unit, "left", 64, 64, 64, false);
    };
    var renderEnchantingTooltip = function(x, y, unit) {
        for (var row = 0; row < 3; row++) {
            if (!enchantingOfferHovered(x, y, unit, row)) {
                continue;
            }
            var offer = enchantingOffers(openEnchanting)[row];
            if (!offer || !tooltipFont.glyphs) {
                return;
            }
            var lapis = openEnchanting.slots[1];
            var enoughLevel = player.xpLevel >= offer.level;
            var enoughLapis = lapis && lapis.id === "lapis_lazuli" && lapis.count >= row + 1;
            var clue = enchantmentTypes[offer.clue.name].name;
            if (enchantmentTypes[offer.clue.name].max > 1) {
                clue += " " + effectLevelText(offer.clue.level);
            }
            var lines = ['"' + clue + '" . . . ?', row + 1 + " Lapis Lazuli", row + 1 + " Enchantment Levels"];
            var widest = 0;
            for (var i = 0; i < lines.length; i++) {
                widest = max(widest, tooltipTextWidth(lines[i]));
            }
            var left = constrain(mouseX + 12 * unit, 0, width - (widest + 26) * unit);
            var top = constrain(mouseY - 12 * unit, 0, height - 58 * unit);
            var background = tooltipBackground(widest + 26, 56);
            if (!background) {
                return;
            }
            image(background, left, top, (widest + 26) * unit, 56 * unit);
            for (var line = 0; line < lines.length; line++) {
                var ok = line === 0 || line === 1 && enoughLapis || line === 2 && enoughLevel;
                var r = line === 0 ? 255 : ok ? 128 : 255;
                var g = line === 0 ? 255 : ok ? 255 : 85;
                var b = line === 0 ? 255 : ok ? 128 : 85;
                drawTooltipText(lines[line], left + 13 * unit, top + (13 + line * 10) * unit, unit, r, g, b, 255);
            }
            return;
        }
    };
    var anvilRepairMaterial = function(stack) {
        var prefix = stack.id.split("_")[0];
        var materials = {wooden: "planks", stone: "cobblestone", iron: "iron_ingot", golden: "gold_ingot",
            diamond: "diamond", netherite: "netherite_ingot", copper: "copper_ingot", leather: "leather"};
        return materials[prefix] || null;
    };
    var syncAnvilName = function() {
        if (!openAnvil) {
            return;
        }
        var stack = openAnvil.slots[0];
        if (openAnvil.nameStack !== stack) {
            openAnvil.nameStack = stack;
            openAnvil.nameText = stack ? stack.customName || itemTypes[stack.id].name : "";
            openAnvil.nameEdited = false;
            openAnvil.nameFocus = false;
        }
    };
    var anvilResult = function() {
        var empty = {stack: null, cost: 0, consumed: 0};
        if (!openAnvil || !openAnvil.slots[0]) {
            return empty;
        }
        var left = openAnvil.slots[0];
        var right = openAnvil.slots[1];
        var type = itemTypes[left.id];
        if (!type || right && left.count !== 1) {
            return empty;
        }
        syncAnvilName();
        var result = makeStack(left.id, left.count, left.damage, left.enchantments, left.repairCost, left.customName);
        var cost = (left.repairCost || 0) + (right && right.repairCost || 0);
        var work = 0;
        var consumed = right ? 1 : 0;
        var sameItem = right && left.id === right.id && type.durability;
        var enchantedBook = right && right.id === "enchanted_book" && right.enchantments;
        if (right && type.durability && !enchantedBook && !sameItem) {
            var material = anvilRepairMaterial(left);
            var materialMatches = material === "planks" ? /_planks$/.test(right.id) : material && material === right.id;
            if (!materialMatches || !result.damage) {
                return empty;
            }
            var perItem = max(1, floor(type.durability / 4));
            consumed = 0;
            while (result.damage > 0 && consumed < right.count) {
                result.damage = max(0, result.damage - perItem);
                consumed++;
                work++;
            }
        } else if (sameItem) {
            var combinedRemaining = type.durability - (left.damage || 0) + type.durability - (right.damage || 0) + floor(type.durability * 0.12);
            var combinedDamage = max(0, type.durability - combinedRemaining);
            if (combinedDamage < (left.damage || 0)) {
                result.damage = combinedDamage;
                work += 2;
            }
        } else if (right && !enchantedBook) {
            return empty;
        }
        var names = Object.keys(right && right.enchantments || {});
        var applicable = 0;
        var incompatible = 0;
        for (var i = 0; i < names.length; i++) {
            var name = names[i];
            if (!enchantmentTypes[name]) {
                continue;
            }
            var current = enchantmentLevel(result, name);
            var incoming = enchantmentLevel(right, name);
            var level = min(enchantmentTypes[name].max, current === incoming ? incoming + 1 : max(current, incoming));
            if (!canEnchant(result, name, level)) {
                incompatible++;
                work++;
                continue;
            }
            if (!result.enchantments) {
                result.enchantments = {};
            }
            result.enchantments[name] = level;
            applicable++;
            var weight = enchantmentTypes[name].anvilCost || 1;
            work += (enchantedBook ? max(1, floor(weight / 2)) : weight) * level;
        }
        if (enchantedBook && !applicable && incompatible) {
            return empty;
        }
        var changedName = openAnvil.nameEdited && openAnvil.nameText !== (left.customName || type.name);
        if (changedName) {
            result.customName = openAnvil.nameText && openAnvil.nameText !== type.name ? openAnvil.nameText : null;
            cost++;
        }
        if (!work && !changedName) {
            return empty;
        }
        cost += work;
        if (work) {
            result.repairCost = max(left.repairCost || 0, right && right.repairCost || 0) * 2 + 1;
        } else {
            cost = min(39, cost);
        }
        return {stack: result, cost: cost, consumed: consumed};
    };
    var takeAnvilResult = function(button, shift) {
        if (button !== LEFT || !openAnvil) {
            return;
        }
        var result = anvilResult();
        if (!result.stack || result.cost >= 40 || player.xpLevel < result.cost || cursorStack) {
            return;
        }
        if (shift) {
            if (result.stack.count > 1) {
                return;
            }
            if (addItem(result.stack.id, result.stack.count, result.stack.damage, false, result.stack.enchantments, result.stack.repairCost, result.stack.customName)) {
                return;
            }
        } else {
            cursorStack = result.stack;
        }
        openAnvil.slots[0] = null;
        if (openAnvil.slots[1]) {
            openAnvil.slots[1].count -= result.consumed;
            if (openAnvil.slots[1].count <= 0) {
                openAnvil.slots[1] = null;
            }
        }
        var fraction = player.xpProgress / player.experienceToNextLevel();
        player.xpLevel -= result.cost;
        player.xpProgress = floor(fraction * player.experienceToNextLevel());
        if (random(1) < 0.12) {
            var x = openAnvil.x;
            var y = openAnvil.y;
            var current = blockTypes[blockAt(x, y)];
            var next = current.anvilDamage + 1;
            if (next >= anvilIds.length) {
                setBlock(x, y, 0);
                closeInventory();
            } else {
                setBlock(x, y, anvilIds[next]);
            }
        }
    };
    var renderAnvilPanel = function(x, y, unit) {
        var panel = textures.anvil_panel;
        if (panel) {
            image(panel, x, y, 176 * unit, 166 * unit);
        } else {
            requestTexture("anvil_panel");
            image(hudAssets.images.inventory_panel, x, y, 176 * unit, 166 * unit);
        }
        syncAnvilName();
        var nameSprite = textures[openAnvil.slots[0] ? "anvil_gui_text_field" : "anvil_gui_text_field_disabled"];
        if (nameSprite) {
            image(nameSprite, x + 59 * unit, y + 20 * unit, 110 * unit, 16 * unit);
        }
        var anvilPreview = anvilResult();
        if (openAnvil.slots[0] && openAnvil.slots[1] && !anvilPreview.stack && textures.anvil_gui_error) {
            image(textures.anvil_gui_error, x + 99 * unit, y + 45 * unit, 28 * unit, 21 * unit);
        }
        if (openAnvil.slots[0]) {
            var displayName = openAnvil.nameText || "";
            if (openAnvil.nameFocus && floor(millis() / 500) % 2 === 0) {
                displayName += "_";
            }
            while (displayName.length > 1 && tooltipTextWidth(displayName) > 100) {
                displayName = displayName.slice(1);
            }
            drawGuiText(displayName, x + 64 * unit, y + 24 * unit,
                unit, "left", 230, 230, 230, false);
        }
        drawGuiText("Repair & Name", x + 60 * unit, y + 6 * unit, unit, "left", 64, 64, 64, false);
        drawInventoryStack(openAnvil.slots[0], x + 27 * unit, y + 47 * unit, unit);
        drawInventoryStack(openAnvil.slots[1], x + 76 * unit, y + 47 * unit, unit);
        var result = anvilPreview;
        drawInventoryStack(result.stack, x + 134 * unit, y + 47 * unit, unit);
        if (result.stack) {
            var affordable = result.cost < 40 && player.xpLevel >= result.cost;
            var message = result.cost >= 40 ? "Too Expensive!" : "Enchantment Cost: " + result.cost;
            drawGuiText(message, x + 166 * unit, y + 69 * unit, unit, "right",
                affordable ? 128 : 255, affordable ? 255 : 96, affordable ? 32 : 96, false);
        }
        drawGuiText("Inventory", x + 8 * unit, y + 73 * unit, unit, "left", 64, 64, 64, false);
    };
    var Recipe = function(pattern, ingredients, result, count, shapeless) {
        this.pattern = pattern;
        this.ingredients = ingredients;
        this.result = result;
        this.count = count;
        this.shapeless = !!shapeless;
        this.width = shapeless ? 0 : pattern[0].length;
        this.height = shapeless ? 0 : pattern.length;
    };

    Recipe.prototype.matches = function(grid, size) {
        var i;
        if (this.shapeless) {
            var remaining = this.pattern.slice();
            for (i = 0; i < size * size; i++) {
                if (!grid[i]) {
                    continue;
                }
                var found = -1;
                for (var j = 0; j < remaining.length; j++) {
                    if (ingredientMatches(remaining[j], grid[i])) {
                        found = j;
                        break;
                    }
                }
                if (found < 0) {
                    return false;
                }
                remaining.splice(found, 1);
            }
            return remaining.length === 0;
        }
        if (this.width > size || this.height > size) {
            return false;
        }
        for (var offsetY = 0; offsetY <= size - this.height; offsetY++) {
            for (var offsetX = 0; offsetX <= size - this.width; offsetX++) {
                for (var mirrored = 0; mirrored < 2; mirrored++) {
                    var valid = true;
                    for (var y = 0; y < size && valid; y++) {
                        for (var x = 0; x < size; x++) {
                            var px = x - offsetX;
                            var py = y - offsetY;
                            var symbol = " ";
                            if (px >= 0 && px < this.width && py >= 0 && py < this.height) {
                                symbol = this.pattern[py].charAt(mirrored ? this.width - 1 - px : px);
                            }
                            if (!ingredientMatches(this.ingredients[symbol], grid[y * size + x])) {
                                valid = false;
                                break;
                            }
                        }
                    }
                    if (valid) {
                        return true;
                    }
                }
            }
        }
        return false;
    };

    var RecipeBook = function() {
        this.recipes = [];
        this.byIngredientCount = {};
        this.cachedKey = null;
        this.cachedRecipe = null;
    };
    RecipeBook.prototype.add = function(recipe) {
        var count = 0;
        if (recipe.shapeless) {
            count = recipe.pattern.length;
        } else {
            for (var row = 0; row < recipe.height; row++) {
                for (var column = 0; column < recipe.width; column++) {
                    if (recipe.pattern[row].charAt(column) !== " ") {
                        count++;
                    }
                }
            }
        }
        var group = this.byIngredientCount[count] || (this.byIngredientCount[count] = []);
        group.push(recipe);
        this.recipes.push(recipe);
        this.cachedKey = null;
    };
    RecipeBook.prototype.find = function(grid, size) {
        var ids = [size];
        var count = 0;
        for (var slot = 0; slot < size * size; slot++) {
            var stack = grid[slot];
            ids.push(stack ? stack.id : "");
            if (stack) {
                count++;
            }
        }
        var key = ids.join("|");
        if (key === this.cachedKey) {
            return this.cachedRecipe;
        }
        this.cachedKey = key;
        this.cachedRecipe = null;
        var candidates = this.byIngredientCount[count] || [];
        for (var i = 0; i < candidates.length; i++) {
            if (candidates[i].matches(grid, size)) {
                this.cachedRecipe = candidates[i];
                break;
            }
        }
        return this.cachedRecipe;
    };

    var recipes = new RecipeBook();
    recipes.add(new Recipe(["GSG", "SGS", "GSG"], {"G": "gunpowder", "S": "sand"}, "tnt", 1));
    recipes.add(new Recipe(["iron_ingot", "flint"], {}, "flint_and_steel", 1, true));
    recipes.add(new Recipe(["GGG", "GAG", "GGG"], {"G": "gold_ingot", "A": "apple"}, "golden_apple", 1));
    recipes.add(new Recipe(["paper", "paper", "paper", "leather"], {}, "book", 1, true));
    recipes.add(new Recipe(["CCC"], {"C": "sugar_cane"}, "paper", 3));
    recipes.add(new Recipe(["BBB", " I ", "III"], {"B": "iron_block", "I": "iron_ingot"}, "anvil", 1));
    recipes.add(new Recipe([" B ", "DOD", "OOO"], {"B": "book", "D": "diamond", "O": "obsidian"}, "enchanting_table", 1));
    recipes.add(new Recipe(["S S", "SSS", "S S"], {"S": "stick"}, "ladder", 3));
    for (var fenceRecipeIndex = 0; fenceRecipeIndex < fenceWoods.length; fenceRecipeIndex++) {
        var fenceRecipeWood = fenceWoods[fenceRecipeIndex];
        recipes.add(new Recipe(["PSP", "PSP"], {"P": fenceRecipeWood + "_planks", "S": "stick"}, fenceRecipeWood + "_fence", 3));
        recipes.add(new Recipe(["SPS", "SPS"], {"P": fenceRecipeWood + "_planks", "S": "stick"}, fenceRecipeWood + "_fence_gate", 1));
    }
    var planksForBeds = ["oak_planks", "spruce_planks", "birch_planks", "jungle_planks", "acacia_planks", "dark_oak_planks", "mangrove_planks", "cherry_planks", "bamboo_planks", "pale_oak_planks", "crimson_planks", "warped_planks"];
    recipes.add(new Recipe(["PPP", "BBB", "PPP"], {"P": planksForBeds, "B": "book"}, "bookshelf", 1));
    for (var dyeRecipeIndex = 0; dyeRecipeIndex < woolColors.length; dyeRecipeIndex++) {
        var dyeColor = woolColors[dyeRecipeIndex];
        recipes.add(new Recipe(["###", "PPP"], {"#": dyeColor + "_wool", "P": planksForBeds}, dyeColor + "_bed", 1));
        recipes.add(new Recipe(["white_wool", dyeColor + "_dye"], {}, dyeColor + "_wool", 1, true));
        if (dyeColor !== "white") {
            recipes.add(new Recipe(["white_bed", dyeColor + "_dye"], {}, dyeColor + "_bed", 1, true));
        }
    }
    recipes.add(new Recipe(["##", "##"], {"#": "string"}, "white_wool", 1));
    var dyeIngredients = [["poppy", "red_dye"], ["dandelion", "yellow_dye"], ["cornflower", "blue_dye"],
        ["azure_bluet", "light_gray_dye"], ["oxeye_daisy", "light_gray_dye"], ["bone_meal", "white_dye"]];
    for (var dyeIngredientIndex = 0; dyeIngredientIndex < dyeIngredients.length; dyeIngredientIndex++) {
        var dyeIngredient = dyeIngredients[dyeIngredientIndex];
        recipes.add(new Recipe([dyeIngredient[0]], {}, dyeIngredient[1], 1, true));
    }
    var dyeMixes = [["red", "yellow", "orange"], ["red", "white", "pink"], ["blue", "white", "light_blue"],
        ["blue", "red", "purple"], ["blue", "green", "cyan"], ["green", "white", "lime"],
        ["black", "white", "gray"], ["gray", "white", "light_gray"], ["purple", "pink", "magenta"]];
    for (var dyeMixIndex = 0; dyeMixIndex < dyeMixes.length; dyeMixIndex++) {
        var mix = dyeMixes[dyeMixIndex];
        recipes.add(new Recipe([mix[0] + "_dye", mix[1] + "_dye"], {}, mix[2] + "_dye", 2, true));
    }

    recipes.add(new Recipe(["##","##","##"], {"#":"acacia_planks"}, "acacia_door", 3));
    recipes.add(new Recipe(["acacia_log"], {}, "acacia_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"acacia_planks"}, "acacia_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"acacia_planks"}, "acacia_stairs", 4));
    recipes.add(new Recipe(["diorite","cobblestone"], {}, "andesite", 2, true));
    recipes.add(new Recipe(["###"], {"#":"andesite"}, "andesite_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"andesite"}, "andesite_stairs", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"bamboo_planks"}, "bamboo_door", 3));
    recipes.add(new Recipe(["#","#"], {"#":"bamboo_slab"}, "bamboo_mosaic", 1));
    recipes.add(new Recipe(["###"], {"#":"bamboo_mosaic"}, "bamboo_mosaic_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"bamboo_mosaic"}, "bamboo_mosaic_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"bamboo_planks"}, "bamboo_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"bamboo_planks"}, "bamboo_stairs", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"birch_planks"}, "birch_door", 3));
    recipes.add(new Recipe(["birch_log"], {}, "birch_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"birch_planks"}, "birch_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"birch_planks"}, "birch_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"blackstone"}, "blackstone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"blackstone"}, "blackstone_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"wheat"}, "bread", 1));
    recipes.add(new Recipe(["###"], {"#":"bricks"}, "brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"bricks"}, "brick_stairs", 4));
    recipes.add(new Recipe(["# #"," # "], {"#":"iron_ingot"}, "bucket", 1));
    recipes.add(new Recipe(["##","##","##"], {"#":"cherry_planks"}, "cherry_door", 3));
    recipes.add(new Recipe(["cherry_log"], {}, "cherry_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"cherry_planks"}, "cherry_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"cherry_planks"}, "cherry_stairs", 4));
    recipes.add(new Recipe(["#","#"], {"#":"quartz_slab"}, "chiseled_quartz_block", 1));
    recipes.add(new Recipe(["#","#"], {"#":"red_sandstone_slab"}, "chiseled_red_sandstone", 1));
    recipes.add(new Recipe(["#","#"], {"#":"sandstone_slab"}, "chiseled_sandstone", 1));
    recipes.add(new Recipe(["coal_block"], {}, "coal", 9, true));
    recipes.add(new Recipe(["###","###","###"], {"#":"coal"}, "coal_block", 1));
    recipes.add(new Recipe(["###"], {"#":"cobbled_deepslate"}, "cobbled_deepslate_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"cobbled_deepslate"}, "cobbled_deepslate_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"cobblestone"}, "cobblestone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"cobblestone"}, "cobblestone_stairs", 4));
    recipes.add(new Recipe(["XX","X#"," #"], {"#":"stick","X":"copper_ingot"}, "copper_axe", 1));
    recipes.add(new Recipe(["###","###","###"], {"#":"copper_ingot"}, "copper_block", 1));
    recipes.add(new Recipe(["X X","X X"], {"X":"copper_ingot"}, "copper_boots", 1));
    recipes.add(new Recipe(["X X","XXX","XXX"], {"X":"copper_ingot"}, "copper_chestplate", 1));
    recipes.add(new Recipe(["##","##","##"], {"#":"copper_ingot"}, "copper_door", 3));
    recipes.add(new Recipe(["XXX","X X"], {"X":"copper_ingot"}, "copper_helmet", 1));
    recipes.add(new Recipe(["XX"," #"," #"], {"#":"stick","X":"copper_ingot"}, "copper_hoe", 1));
    recipes.add(new Recipe(["copper_block"], {}, "copper_ingot", 9, true));
    recipes.add(new Recipe(["XXX","X X","X X"], {"X":"copper_ingot"}, "copper_leggings", 1));
    recipes.add(new Recipe(["XXX"," # "," # "], {"#":"stick","X":"copper_ingot"}, "copper_pickaxe", 1));
    recipes.add(new Recipe(["X","#","#"], {"#":"stick","X":"copper_ingot"}, "copper_shovel", 1));
    recipes.add(new Recipe(["X","X","#"], {"#":"stick","X":"copper_ingot"}, "copper_sword", 1));
    recipes.add(new Recipe(["##","##"], {"#":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "crafting_table", 1));
    recipes.add(new Recipe(["##","##","##"], {"#":"crimson_planks"}, "crimson_door", 3));
    recipes.add(new Recipe(["###"], {"#":"crimson_planks"}, "crimson_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"crimson_planks"}, "crimson_stairs", 4));
    recipes.add(new Recipe(["##","##"], {"#":"copper_block"}, "cut_copper", 4));
    recipes.add(new Recipe(["###"], {"#":"cut_copper"}, "cut_copper_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"cut_copper"}, "cut_copper_stairs", 4));
    recipes.add(new Recipe(["##","##"], {"#":"red_sandstone"}, "cut_red_sandstone", 4));
    recipes.add(new Recipe(["##","##"], {"#":"sandstone"}, "cut_sandstone", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"dark_oak_planks"}, "dark_oak_door", 3));
    recipes.add(new Recipe(["dark_oak_log"], {}, "dark_oak_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"dark_oak_planks"}, "dark_oak_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"dark_oak_planks"}, "dark_oak_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"dark_prismarine"}, "dark_prismarine_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"dark_prismarine"}, "dark_prismarine_stairs", 4));
    recipes.add(new Recipe(["##","##"], {"#":"polished_deepslate"}, "deepslate_bricks", 4));
    recipes.add(new Recipe(["###"], {"#":"deepslate_bricks"}, "deepslate_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"deepslate_bricks"}, "deepslate_brick_stairs", 4));
    recipes.add(new Recipe(["##","##"], {"#":"deepslate_bricks"}, "deepslate_tiles", 4));
    recipes.add(new Recipe(["###"], {"#":"deepslate_tiles"}, "deepslate_tile_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"deepslate_tiles"}, "deepslate_tile_stairs", 4));
    recipes.add(new Recipe(["diamond_block"], {}, "diamond", 9, true));
    recipes.add(new Recipe(["XX","X#"," #"], {"#":"stick","X":"diamond"}, "diamond_axe", 1));
    recipes.add(new Recipe(["###","###","###"], {"#":"diamond"}, "diamond_block", 1));
    recipes.add(new Recipe(["X X","X X"], {"X":"diamond"}, "diamond_boots", 1));
    recipes.add(new Recipe(["X X","XXX","XXX"], {"X":"diamond"}, "diamond_chestplate", 1));
    recipes.add(new Recipe(["XXX","X X"], {"X":"diamond"}, "diamond_helmet", 1));
    recipes.add(new Recipe(["XX"," #"," #"], {"#":"stick","X":"diamond"}, "diamond_hoe", 1));
    recipes.add(new Recipe(["XXX","X X","X X"], {"X":"diamond"}, "diamond_leggings", 1));
    recipes.add(new Recipe(["XXX"," # "," # "], {"#":"stick","X":"diamond"}, "diamond_pickaxe", 1));
    recipes.add(new Recipe(["X","#","#"], {"#":"stick","X":"diamond"}, "diamond_shovel", 1));
    recipes.add(new Recipe(["X","X","#"], {"#":"stick","X":"diamond"}, "diamond_sword", 1));
    recipes.add(new Recipe(["###"], {"#":"diorite"}, "diorite_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"diorite"}, "diorite_stairs", 4));
    recipes.add(new Recipe(["emerald_block"], {}, "emerald", 9, true));
    recipes.add(new Recipe(["###","###","###"], {"#":"emerald"}, "emerald_block", 1));
    recipes.add(new Recipe(["###"], {"#":"end_stone_bricks"}, "end_stone_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"end_stone_bricks"}, "end_stone_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"exposed_cut_copper"}, "exposed_cut_copper_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"exposed_cut_copper"}, "exposed_cut_copper_stairs", 4));
    recipes.add(new Recipe(["###","# #","###"], {"#":["blackstone","cobbled_deepslate","cobblestone"]}, "furnace", 1));
    recipes.add(new Recipe(["XX","X#"," #"], {"#":"stick","X":"gold_ingot"}, "golden_axe", 1));
    recipes.add(new Recipe(["X X","X X"], {"X":"gold_ingot"}, "golden_boots", 1));
    recipes.add(new Recipe(["X X","XXX","XXX"], {"X":"gold_ingot"}, "golden_chestplate", 1));
    recipes.add(new Recipe(["XXX","X X"], {"X":"gold_ingot"}, "golden_helmet", 1));
    recipes.add(new Recipe(["XX"," #"," #"], {"#":"stick","X":"gold_ingot"}, "golden_hoe", 1));
    recipes.add(new Recipe(["XXX","X X","X X"], {"X":"gold_ingot"}, "golden_leggings", 1));
    recipes.add(new Recipe(["XXX"," # "," # "], {"#":"stick","X":"gold_ingot"}, "golden_pickaxe", 1));
    recipes.add(new Recipe(["X","#","#"], {"#":"stick","X":"gold_ingot"}, "golden_shovel", 1));
    recipes.add(new Recipe(["X","X","#"], {"#":"stick","X":"gold_ingot"}, "golden_sword", 1));
    recipes.add(new Recipe(["###","###","###"], {"#":"gold_ingot"}, "gold_block", 1));
    recipes.add(new Recipe(["gold_block"], {}, "gold_ingot", 9, true));
    recipes.add(new Recipe(["###"], {"#":"granite"}, "granite_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"granite"}, "granite_stairs", 4));
    recipes.add(new Recipe(["XX","X#"," #"], {"#":"stick","X":"iron_ingot"}, "iron_axe", 1));
    recipes.add(new Recipe(["###","###","###"], {"#":"iron_ingot"}, "iron_block", 1));
    recipes.add(new Recipe(["X X","X X"], {"X":"iron_ingot"}, "iron_boots", 1));
    recipes.add(new Recipe(["X X","XXX","XXX"], {"X":"iron_ingot"}, "iron_chestplate", 1));
    recipes.add(new Recipe(["##","##","##"], {"#":"iron_ingot"}, "iron_door", 3));
    recipes.add(new Recipe(["XXX","X X"], {"X":"iron_ingot"}, "iron_helmet", 1));
    recipes.add(new Recipe(["XX"," #"," #"], {"#":"stick","X":"iron_ingot"}, "iron_hoe", 1));
    recipes.add(new Recipe(["iron_block"], {}, "iron_ingot", 9, true));
    recipes.add(new Recipe(["XXX","X X","X X"], {"X":"iron_ingot"}, "iron_leggings", 1));
    recipes.add(new Recipe(["XXX"," # "," # "], {"#":"stick","X":"iron_ingot"}, "iron_pickaxe", 1));
    recipes.add(new Recipe(["X","#","#"], {"#":"stick","X":"iron_ingot"}, "iron_shovel", 1));
    recipes.add(new Recipe(["X","X","#"], {"#":"stick","X":"iron_ingot"}, "iron_sword", 1));
    recipes.add(new Recipe(["##","##","##"], {"#":"jungle_planks"}, "jungle_door", 3));
    recipes.add(new Recipe(["jungle_log"], {}, "jungle_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"jungle_planks"}, "jungle_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"jungle_planks"}, "jungle_stairs", 4));
    recipes.add(new Recipe(["###","###","###"], {"#":"lapis_lazuli"}, "lapis_block", 1));
    recipes.add(new Recipe(["lapis_block"], {}, "lapis_lazuli", 9, true));
    recipes.add(new Recipe(["X X","X X"], {"X":"leather"}, "leather_boots", 1));
    recipes.add(new Recipe(["X X","XXX","XXX"], {"X":"leather"}, "leather_chestplate", 1));
    recipes.add(new Recipe(["XXX","X X"], {"X":"leather"}, "leather_helmet", 1));
    recipes.add(new Recipe(["XXX","X X","X X"], {"X":"leather"}, "leather_leggings", 1));
    recipes.add(new Recipe(["#","I"], {"#":"heavy_core","I":"breeze_rod"}, "mace", 1));
    recipes.add(new Recipe(["breeze_rod"], {}, "wind_charge", 4, true));
    recipes.add(new Recipe(["bone"], {}, "bone_meal", 3, true));
    recipes.add(new Recipe([" #X", "# X", " #X"], {"#": "stick", "X": "string"}, "bow", 1));
    recipes.add(new Recipe(["F", "S", "E"], {"F": "flint", "S": "stick", "E": "feather"}, "arrow", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"mangrove_planks"}, "mangrove_door", 3));
    recipes.add(new Recipe(["mangrove_log"], {}, "mangrove_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"mangrove_planks"}, "mangrove_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"mangrove_planks"}, "mangrove_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"mossy_cobblestone"}, "mossy_cobblestone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"mossy_cobblestone"}, "mossy_cobblestone_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"mossy_stone_bricks"}, "mossy_stone_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"mossy_stone_bricks"}, "mossy_stone_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"mud_bricks"}, "mud_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"mud_bricks"}, "mud_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"nether_bricks"}, "nether_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"nether_bricks"}, "nether_brick_stairs", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"oak_planks"}, "oak_door", 3));
    recipes.add(new Recipe(["oak_log"], {}, "oak_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"oak_planks"}, "oak_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"oak_planks"}, "oak_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"oxidized_cut_copper"}, "oxidized_cut_copper_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"oxidized_cut_copper"}, "oxidized_cut_copper_stairs", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"pale_oak_planks"}, "pale_oak_door", 3));
    recipes.add(new Recipe(["pale_oak_log"], {}, "pale_oak_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"pale_oak_planks"}, "pale_oak_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"pale_oak_planks"}, "pale_oak_stairs", 4));
    recipes.add(new Recipe(["SS","SS"], {"S":"andesite"}, "polished_andesite", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_andesite"}, "polished_andesite_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_andesite"}, "polished_andesite_stairs", 4));
    recipes.add(new Recipe(["SS","SS"], {"S":"blackstone"}, "polished_blackstone", 4));
    recipes.add(new Recipe(["##","##"], {"#":"polished_blackstone"}, "polished_blackstone_bricks", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_blackstone_bricks"}, "polished_blackstone_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_blackstone_bricks"}, "polished_blackstone_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_blackstone"}, "polished_blackstone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_blackstone"}, "polished_blackstone_stairs", 4));
    recipes.add(new Recipe(["SS","SS"], {"S":"cobbled_deepslate"}, "polished_deepslate", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_deepslate"}, "polished_deepslate_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_deepslate"}, "polished_deepslate_stairs", 4));
    recipes.add(new Recipe(["SS","SS"], {"S":"diorite"}, "polished_diorite", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_diorite"}, "polished_diorite_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_diorite"}, "polished_diorite_stairs", 4));
    recipes.add(new Recipe(["SS","SS"], {"S":"granite"}, "polished_granite", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_granite"}, "polished_granite_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_granite"}, "polished_granite_stairs", 4));
    recipes.add(new Recipe(["SS","SS"], {"S":"tuff"}, "polished_tuff", 4));
    recipes.add(new Recipe(["###"], {"#":"polished_tuff"}, "polished_tuff_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"polished_tuff"}, "polished_tuff_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"prismarine_bricks"}, "prismarine_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"prismarine_bricks"}, "prismarine_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"prismarine"}, "prismarine_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"prismarine"}, "prismarine_stairs", 4));
    recipes.add(new Recipe(["#","#"], {"#":"purpur_slab"}, "purpur_pillar", 1));
    recipes.add(new Recipe(["###"], {"#":["purpur_block","purpur_pillar"]}, "purpur_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":["purpur_block","purpur_pillar"]}, "purpur_stairs", 4));
    recipes.add(new Recipe(["#","#"], {"#":"quartz_block"}, "quartz_pillar", 2));
    recipes.add(new Recipe(["###"], {"#":["chiseled_quartz_block","quartz_block","quartz_pillar"]}, "quartz_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":["chiseled_quartz_block","quartz_block","quartz_pillar"]}, "quartz_stairs", 4));
    recipes.add(new Recipe(["raw_copper_block"], {}, "raw_copper", 9, true));
    recipes.add(new Recipe(["###","###","###"], {"#":"raw_copper"}, "raw_copper_block", 1));
    recipes.add(new Recipe(["raw_gold_block"], {}, "raw_gold", 9, true));
    recipes.add(new Recipe(["###","###","###"], {"#":"raw_gold"}, "raw_gold_block", 1));
    recipes.add(new Recipe(["raw_iron_block"], {}, "raw_iron", 9, true));
    recipes.add(new Recipe(["###","###","###"], {"#":"raw_iron"}, "raw_iron_block", 1));
    recipes.add(new Recipe(["redstone_block"], {}, "redstone", 9, true));
    recipes.add(new Recipe(["###","###","###"], {"#":"redstone"}, "redstone_block", 1));
    recipes.add(new Recipe(["###"], {"#":"red_nether_bricks"}, "red_nether_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"red_nether_bricks"}, "red_nether_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":["chiseled_red_sandstone","red_sandstone"]}, "red_sandstone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":["chiseled_red_sandstone","cut_red_sandstone","red_sandstone"]}, "red_sandstone_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"resin_bricks"}, "resin_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"resin_bricks"}, "resin_brick_stairs", 4));
    recipes.add(new Recipe(["##","##"], {"#":"sand"}, "sandstone", 1));
    recipes.add(new Recipe(["###"], {"#":["chiseled_sandstone","sandstone"]}, "sandstone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":["chiseled_sandstone","cut_sandstone","sandstone"]}, "sandstone_stairs", 4));
    recipes.add(new Recipe([" #","# "], {"#":"iron_ingot"}, "shears", 1));
    recipes.add(new Recipe(["WoW","WWW"," W "], {"W":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"],"o":"iron_ingot"}, "shield", 1));
    recipes.add(new Recipe(["###"], {"#":"smooth_quartz"}, "smooth_quartz_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"smooth_quartz"}, "smooth_quartz_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"smooth_red_sandstone"}, "smooth_red_sandstone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"smooth_red_sandstone"}, "smooth_red_sandstone_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"smooth_sandstone"}, "smooth_sandstone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"smooth_sandstone"}, "smooth_sandstone_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"snow_block"}, "snow", 6));
    recipes.add(new Recipe(["##","##"], {"#":"snowball"}, "snow_block", 1));
    recipes.add(new Recipe(["##","##","##"], {"#":"spruce_planks"}, "spruce_door", 3));
    recipes.add(new Recipe(["spruce_log"], {}, "spruce_planks", 4, true));
    recipes.add(new Recipe(["###"], {"#":"spruce_planks"}, "spruce_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"spruce_planks"}, "spruce_stairs", 4));
    recipes.add(new Recipe(["#","#"], {"#":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "stick", 4));
    recipes.add(new Recipe(["XX","X#"," #"], {"#":"stick","X":["blackstone","cobbled_deepslate","cobblestone"]}, "stone_axe", 1));
    recipes.add(new Recipe(["##","##"], {"#":"stone"}, "stone_bricks", 4));
    recipes.add(new Recipe(["###"], {"#":"stone_bricks"}, "stone_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"stone_bricks"}, "stone_brick_stairs", 4));
    recipes.add(new Recipe(["XX"," #"," #"], {"#":"stick","X":["blackstone","cobbled_deepslate","cobblestone"]}, "stone_hoe", 1));
    recipes.add(new Recipe(["XXX"," # "," # "], {"#":"stick","X":["blackstone","cobbled_deepslate","cobblestone"]}, "stone_pickaxe", 1));
    recipes.add(new Recipe(["X","#","#"], {"#":"stick","X":["blackstone","cobbled_deepslate","cobblestone"]}, "stone_shovel", 1));
    recipes.add(new Recipe(["###"], {"#":"stone"}, "stone_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"stone"}, "stone_stairs", 4));
    recipes.add(new Recipe(["X","X","#"], {"#":"stick","X":["blackstone","cobbled_deepslate","cobblestone"]}, "stone_sword", 1));
    recipes.add(new Recipe(["X","#"], {"#":"stick","X":["charcoal","coal"]}, "torch", 4));
    recipes.add(new Recipe(["##","##"], {"#":"polished_tuff"}, "tuff_bricks", 4));
    recipes.add(new Recipe(["###"], {"#":"tuff_bricks"}, "tuff_brick_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"tuff_bricks"}, "tuff_brick_stairs", 4));
    recipes.add(new Recipe(["###"], {"#":"tuff"}, "tuff_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"tuff"}, "tuff_stairs", 4));
    recipes.add(new Recipe(["##","##","##"], {"#":"warped_planks"}, "warped_door", 3));
    recipes.add(new Recipe(["###"], {"#":"warped_planks"}, "warped_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"warped_planks"}, "warped_stairs", 4));
    recipes.add(new Recipe(["copper_door","honeycomb"], {}, "waxed_copper_door", 1, true));
    recipes.add(new Recipe(["cut_copper","honeycomb"], {}, "waxed_cut_copper", 1, true));
    recipes.add(new Recipe(["###"], {"#":"waxed_cut_copper"}, "waxed_cut_copper_slab", 6));
    recipes.add(new Recipe(["cut_copper_slab","honeycomb"], {}, "waxed_cut_copper_slab", 1, true));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"waxed_cut_copper"}, "waxed_cut_copper_stairs", 4));
    recipes.add(new Recipe(["cut_copper_stairs","honeycomb"], {}, "waxed_cut_copper_stairs", 1, true));
    recipes.add(new Recipe(["exposed_copper_door","honeycomb"], {}, "waxed_exposed_copper_door", 1, true));
    recipes.add(new Recipe(["exposed_cut_copper","honeycomb"], {}, "waxed_exposed_cut_copper", 1, true));
    recipes.add(new Recipe(["###"], {"#":"waxed_exposed_cut_copper"}, "waxed_exposed_cut_copper_slab", 6));
    recipes.add(new Recipe(["exposed_cut_copper_slab","honeycomb"], {}, "waxed_exposed_cut_copper_slab", 1, true));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"waxed_exposed_cut_copper"}, "waxed_exposed_cut_copper_stairs", 4));
    recipes.add(new Recipe(["exposed_cut_copper_stairs","honeycomb"], {}, "waxed_exposed_cut_copper_stairs", 1, true));
    recipes.add(new Recipe(["oxidized_copper_door","honeycomb"], {}, "waxed_oxidized_copper_door", 1, true));
    recipes.add(new Recipe(["oxidized_cut_copper","honeycomb"], {}, "waxed_oxidized_cut_copper", 1, true));
    recipes.add(new Recipe(["###"], {"#":"waxed_oxidized_cut_copper"}, "waxed_oxidized_cut_copper_slab", 6));
    recipes.add(new Recipe(["oxidized_cut_copper_slab","honeycomb"], {}, "waxed_oxidized_cut_copper_slab", 1, true));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"waxed_oxidized_cut_copper"}, "waxed_oxidized_cut_copper_stairs", 4));
    recipes.add(new Recipe(["oxidized_cut_copper_stairs","honeycomb"], {}, "waxed_oxidized_cut_copper_stairs", 1, true));
    recipes.add(new Recipe(["weathered_copper_door","honeycomb"], {}, "waxed_weathered_copper_door", 1, true));
    recipes.add(new Recipe(["weathered_cut_copper","honeycomb"], {}, "waxed_weathered_cut_copper", 1, true));
    recipes.add(new Recipe(["###"], {"#":"waxed_weathered_cut_copper"}, "waxed_weathered_cut_copper_slab", 6));
    recipes.add(new Recipe(["weathered_cut_copper_slab","honeycomb"], {}, "waxed_weathered_cut_copper_slab", 1, true));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"waxed_weathered_cut_copper"}, "waxed_weathered_cut_copper_stairs", 4));
    recipes.add(new Recipe(["weathered_cut_copper_stairs","honeycomb"], {}, "waxed_weathered_cut_copper_stairs", 1, true));
    recipes.add(new Recipe(["###"], {"#":"weathered_cut_copper"}, "weathered_cut_copper_slab", 6));
    recipes.add(new Recipe(["#  ","## ","###"], {"#":"weathered_cut_copper"}, "weathered_cut_copper_stairs", 4));
    recipes.add(new Recipe(["XX","X#"," #"], {"#":"stick","X":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "wooden_axe", 1));
    recipes.add(new Recipe(["XX"," #"," #"], {"#":"stick","X":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "wooden_hoe", 1));
    recipes.add(new Recipe(["XXX"," # "," # "], {"#":"stick","X":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "wooden_pickaxe", 1));
    recipes.add(new Recipe(["X","#","#"], {"#":"stick","X":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "wooden_shovel", 1));
    recipes.add(new Recipe(["X","X","#"], {"#":"stick","X":["acacia_planks","bamboo_planks","birch_planks","cherry_planks","crimson_planks","dark_oak_planks","jungle_planks","mangrove_planks","oak_planks","pale_oak_planks","spruce_planks","warped_planks"]}, "wooden_sword", 1));

    recipes.add(new Recipe(["###", "# #", "###"], {"#": ["acacia_planks", "bamboo_planks", "birch_planks", "cherry_planks", "crimson_planks", "dark_oak_planks", "jungle_planks", "mangrove_planks", "oak_planks", "pale_oak_planks", "spruce_planks", "warped_planks"]}, "chest", 1));

    var craftingResult = function() {
        var first = null;
        var second = null;
        var repairCount = 0;
        for (var slot = 0; slot < craftingSize * craftingSize; slot++) {
            if (crafting[slot]) {
                repairCount++;
                if (repairCount === 1) {
                    first = crafting[slot];
                } else if (repairCount === 2) {
                    second = crafting[slot];
                }
            }
        }
        if (repairCount === 2 && first.id === second.id && first.count === 1 && second.count === 1 &&
                itemTypes[first.id] && itemTypes[first.id].durability) {
            var durability = itemTypes[first.id].durability;
            var restored = durability - (first.damage || 0) + durability - (second.damage || 0) + floor(durability * 0.05);
            return {id: first.id, count: 1, damage: max(0, durability - restored)};
        }
        var recipe = recipes.find(crafting, craftingSize);
        return recipe ? {
            id: recipe.result,
            count: recipe.count
        } : null;
    };

    var craftingPreview = function() {
        var result = craftingResult();
        if (!result) {
            return null;
        }
        return makeStack(result.id, result.count, result.damage);
    };

    var takeCraftingResult = function(shift) {
        var result = craftingResult();
        if (!result) {
            return;
        }
        if (shift) {
            var capacity = 0;
            var groups = [hotbar, inventory];
            for (var g = 0; g < groups.length; g++) {
                for (var j = 0; j < groups[g].length; j++) {
                    var stack = groups[g][j];
                    if (!stack) {
                        capacity += itemTypes[result.id].maxStack;
                    } else if (stack.id === result.id) {
                        capacity += itemTypes[result.id].maxStack - stack.count;
                    }
                }
            }
            if (capacity < result.count) {
                return;
            }
            addItem(result.id, result.count, result.damage);
        } else {
            if (cursorStack && (cursorStack.id !== result.id || cursorStack.count + result.count > itemTypes[result.id].maxStack)) {
                return;
            }
            if (!cursorStack) {
                cursorStack = makeStack(result.id, 0, result.damage);
            }
            cursorStack.count += result.count;
        }
        for (var i = 0; i < craftingSize * craftingSize; i++) {
            if (crafting[i]) {
                crafting[i].count--;
                if (crafting[i].count === 0) {
                    crafting[i] = null;
                }
            }
        }
        if (shift && craftingResult()) {
            takeCraftingResult(true);
        }
    };

    var transferInventoryStack = function(source, index) {
        var stack = source[index];
        if (!stack) {
            return;
        }
        var item = itemTypes[stack.id];
        if (source !== armor && item.armorSlot && !armor[item.armorIndex]) {
            armor[item.armorIndex] = stack;
            source[index] = null;
            return;
        }
        var destination = source === hotbar ? inventory : hotbar;
        var maximum = item.maxStack;
        for (var pass = 0; pass < 2; pass++) {
            for (var i = 0; i < destination.length && stack.count > 0; i++) {
                var target = destination[i];
                if (pass === 0 && target && stacksCompatible(target, stack) && target.count < maximum) {
                    var moved = min(stack.count, maximum - target.count);
                    target.count += moved;
                    stack.count -= moved;
                } else if (pass === 1 && !target) {
                    var amount = min(stack.count, maximum);
                    destination[i] = makeStack(stack.id, amount, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
                    stack.count -= amount;
                }
            }
        }
        if (stack.count === 0) {
            source[index] = null;
        }
    };

    var dropInventoryStack = function(stack, amount) {
        if (!stack || amount <= 0) {
            return;
        }
        if (dropItem(stack.id, amount, player.x + player.w / 2, player.y + player.h * 0.35, player.facing * 0.2 * tileSize, -0.18 * tileSize, 40, stack.damage, stack.enchantments, stack.repairCost, stack.customName)) {
            player.swingTicks = swingDuration;
            player.previousSwingTicks = swingDuration;
            stack.count -= amount;
        }
    };

    var collectMatchingStacks = function() {
        if (!cursorStack) {
            return;
        }
        var groups = [inventory, hotbar];
        if (openChest) {
            var halves = chestHalves(openChest.x, openChest.y);
            for (var half = 0; half < halves.length; half++) {
                groups.push(halves[half].slots);
            }
        }
        var maximum = itemTypes[cursorStack.id].maxStack;
        for (var group = 0; group < groups.length; group++) {
            for (var i = 0; i < groups[group].length && cursorStack.count < maximum; i++) {
                var stack = groups[group][i];
                if (stack && stacksCompatible(stack, cursorStack)) {
                    var amount = min(stack.count, maximum - cursorStack.count);
                    cursorStack.count += amount;
                    stack.count -= amount;
                    if (stack.count === 0) {
                        groups[group][i] = null;
                    }
                }
            }
        }
    };

    var inventoryPageButton = function(x, y) {
        var layout = inventoryLayout();
        var px = (x - layout.x) / layout.scale;
        var py = (y - layout.y) / layout.scale;
        var pageTop = openAnvil ? max(-layout.y / layout.scale, -14) : openEnchanting ? 1 : 70;
        if (inventoryPages <= 1 || py < pageTop || py >= pageTop + 13) {
            return 0;
        }
        if (px >= 96 && px < 119) {
            return -1;
        }
        return px >= 150 && px < 173 ? 1 : 0;
    };

    var inventoryClick = function(button) {
        if (openAnvil && button === LEFT) {
            var anvilLayout = inventoryLayout();
            var nameX = (inputX() - anvilLayout.x) / anvilLayout.scale;
            var nameY = (inputY() - anvilLayout.y) / anvilLayout.scale;
            syncAnvilName();
            openAnvil.nameFocus = !!openAnvil.slots[0] && nameX >= 60 && nameX < 162 && nameY >= 20 && nameY < 36;
            if (openAnvil.nameFocus) {
                return;
            }
        }
        if (openEnchanting && button === LEFT && chooseEnchantingOffer(inputX(), inputY())) {
            return;
        }
        var pageStep = openChest ? 0 : inventoryPageButton(inputX(), inputY());
        if (pageStep) {
            lastInventorySlots = null;
            if (button === LEFT) {
                inventoryPage = constrain(inventoryPage + pageStep, 0, inventoryPages - 1);
            }
            return;
        }
        var slot = inventorySlotAt(inputX(), inputY());
        if (button !== LEFT || !slot || slot.slots !== lastInventorySlots || slot.index !== lastInventorySlotIndex) {
            lastInventorySlots = null;
        }
        if (!slot) {
            var layout = inventoryLayout();
            var inside = inputX() >= layout.x && inputX() < layout.x + 176 * layout.scale && inputY() >= layout.y && inputY() < layout.y + layout.height * layout.scale;
            if (!inside && cursorStack) {
                dropInventoryStack(cursorStack, button === RIGHT ? 1 : cursorStack.count);
                if (cursorStack.count === 0) {
                    cursorStack = null;
                }
            }
            return;
        }
        if (slot.anvilOutput) {
            takeAnvilResult(button, !!keys[SHIFT]);
            return;
        }
        if (slot.output) {
            takeCraftingResult(!!keys[SHIFT]);
            return;
        }
        var furnace = openedFurnaceData();
        var furnaceSlot = furnace && furnace.slots === slot.slots;
        if (furnaceSlot && slot.index === 2) {
            takeFurnaceOutput(furnace, button, !!keys[SHIFT]);
            return;
        }
        if (furnaceSlot && !furnaceAccepts(slot.index, cursorStack)) {
            return;
        }
        var stack = slot.slots[slot.index];
        if (openEnchanting && slot.slots === openEnchanting.slots && cursorStack) {
            if (slot.index === 0 && (!enchantingAccepts(cursorStack) || button === LEFT && cursorStack.count > 1) ||
                    slot.index === 1 && cursorStack.id !== "lapis_lazuli") {
                return;
            }
        }
        if (slot.slots === armor && cursorStack) {
            var armorNames = ["head", "chest", "legs", "feet"];
            if (itemTypes[cursorStack.id].armorSlot !== armorNames[slot.index] || cursorStack.count !== 1) {
                return;
            }
        }
        if (keys[SHIFT] && stack && !cursorStack) {
            if (openChest) {
                var halves = chestHalves(openChest.x, openChest.y);
                var fromChest = false;
                for (var h = 0; h < halves.length; h++) {
                    fromChest = fromChest || slot.slots === halves[h].slots;
                }
                if (fromChest) {
                    stack.count = addItem(stack.id, stack.count, stack.damage, false, stack.enchantments, stack.repairCost, stack.customName);
                } else {
                    for (var pass = 0; pass < 2; pass++) {
                        for (var half = 0; half < halves.length; half++) {
                            for (var ci = 0; ci < 27 && stack.count > 0; ci++) {
                                var destination = halves[half].slots[ci];
                                var maxCount = itemTypes[stack.id].maxStack;
                                if (pass === 0 && destination && stacksCompatible(destination, stack) && maxCount > 1 && destination.count < maxCount) {
                                    var amount = min(stack.count, maxCount - destination.count);
                                    destination.count += amount;
                                    stack.count -= amount;
                                } else if (pass === 1 && !destination) {
                                    var placedAmount = min(stack.count, maxCount);
                                    halves[half].slots[ci] = makeStack(stack.id, placedAmount, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
                                    stack.count -= placedAmount;
                                }
                            }
                        }
                    }
                }
                if (stack.count === 0) {
                    slot.slots[slot.index] = null;
                }
            } else if (openAnvil && slot.slots === openAnvil.slots) {
                stack.count = addItem(stack.id, stack.count, stack.damage, false, stack.enchantments, stack.repairCost, stack.customName);
                if (stack.count === 0) {
                    slot.slots[slot.index] = null;
                }
            } else if (openEnchanting && slot.slots === openEnchanting.slots) {
                stack.count = addItem(stack.id, stack.count, stack.damage, false, stack.enchantments, stack.repairCost, stack.customName);
                if (stack.count === 0) {
                    slot.slots[slot.index] = null;
                }
            } else if (furnace) {
                shiftFurnaceStack(furnace, slot);
            } else {
                transferInventoryStack(slot.slots, slot.index);
            }
            return;
        }
        var now = millis();
        if (button === LEFT && cursorStack && slot.slots === lastInventorySlots &&
                slot.index === lastInventorySlotIndex && lastInventoryItem === cursorStack.id &&
                now - lastInventoryClick < 300) {
            collectMatchingStacks();
            lastInventoryClick = 0;
            lastInventorySlots = null;
            return;
        }
        if (button === LEFT) {
            if (!cursorStack) {
                cursorStack = stack;
                slot.slots[slot.index] = null;
            } else if (!stack) {
                slot.slots[slot.index] = cursorStack;
                cursorStack = null;
            } else if (stacksCompatible(stack, cursorStack) && itemTypes[stack.id].maxStack > 1) {
                var moved = min(cursorStack.count, itemTypes[stack.id].maxStack - stack.count);
                stack.count += moved;
                cursorStack.count -= moved;
                if (cursorStack.count === 0) {
                    cursorStack = null;
                }
            } else {
                slot.slots[slot.index] = cursorStack;
                cursorStack = stack;
            }
        } else if (button === RIGHT) {
            if (!cursorStack && stack) {
                var amount = ceil(stack.count / 2);
                cursorStack = makeStack(stack.id, amount, stack.damage, stack.enchantments, stack.repairCost, stack.customName);
                stack.count -= amount;
                if (stack.count === 0) {
                    slot.slots[slot.index] = null;
                }
            } else if (cursorStack && !stack) {
                slot.slots[slot.index] = makeStack(cursorStack.id, 1, cursorStack.damage, cursorStack.enchantments, cursorStack.repairCost, cursorStack.customName);
                cursorStack.count--;
            } else if (cursorStack && stack && stacksCompatible(stack, cursorStack) && stack.count < itemTypes[stack.id].maxStack) {
                stack.count++;
                cursorStack.count--;
            } else if (cursorStack && stack && !stacksCompatible(stack, cursorStack)) {
                slot.slots[slot.index] = cursorStack;
                cursorStack = stack;
            }
            if (cursorStack && cursorStack.count === 0) {
                cursorStack = null;
            }
        }
        if (furnaceSlot) {
            syncFurnaceInput(furnace);
        }
        lastInventoryClick = now;
        lastInventoryItem = cursorStack ? cursorStack.id : (stack ? stack.id : null);
        lastInventorySlots = button === LEFT ? slot.slots : null;
        lastInventorySlotIndex = button === LEFT ? slot.index : -1;
    };

    var closeInventory = function() {
        lastInventorySlots = null;
        if (openAnvil) {
            for (var anvilReturnIndex = 0; anvilReturnIndex < openAnvil.slots.length; anvilReturnIndex++) {
                var anvilReturn = openAnvil.slots[anvilReturnIndex];
                if (anvilReturn) {
                    var anvilRemaining = addItem(anvilReturn.id, anvilReturn.count, anvilReturn.damage, false, anvilReturn.enchantments, anvilReturn.repairCost, anvilReturn.customName);
                    if (anvilRemaining > 0) {
                        dropInventoryStack(anvilReturn, anvilRemaining);
                    }
                }
            }
            openAnvil = null;
        }
        if (openEnchanting) {
            for (var enchantingSlotIndex = 0; enchantingSlotIndex < openEnchanting.slots.length; enchantingSlotIndex++) {
                var enchantingStack = openEnchanting.slots[enchantingSlotIndex];
                if (enchantingStack) {
                    var enchantingRemaining = addItem(enchantingStack.id, enchantingStack.count, enchantingStack.damage, false, enchantingStack.enchantments, enchantingStack.repairCost, enchantingStack.customName);
                    if (enchantingRemaining > 0) {
                        dropInventoryStack(enchantingStack, enchantingRemaining);
                    }
                }
            }
            openEnchanting = null;
        }
        for (var i = 0; i < crafting.length; i++) {
            if (crafting[i]) {
                var left = addItem(crafting[i].id, crafting[i].count, crafting[i].damage, false, crafting[i].enchantments, crafting[i].repairCost, crafting[i].customName);
                if (left > 0) {
                    crafting[i].count = left;
                    dropInventoryStack(crafting[i], left);
                }
                crafting[i] = null;
            }
        }
        if (cursorStack) {
            var remaining = addItem(cursorStack.id, cursorStack.count, cursorStack.damage, false, cursorStack.enchantments, cursorStack.repairCost, cursorStack.customName);
            if (remaining > 0) {
                cursorStack.count = remaining;
                dropInventoryStack(cursorStack, remaining);
            }
            cursorStack = null;
        }
        inventoryOpen = false;
        openFurnace = null;
        openChest = null;
        craftingSize = 2;
        keys = {};
    };

    var tooltipFont = {glyphs: null};
    var prepareTooltipFont = function() {
        if (tooltipFont.glyphs || !textureDefinitions.font_ascii) {
            return;
        }
        var definition = textureDefinitions.font_ascii;
        var glyphs = {};
        for (var code = 32; code < 127; code++) {
            var runs = [];
            var maxX = -1;
            var sx = code % 16 * 8;
            var sy = floor(code / 16) * 8;
            for (var y = 0; y < 8; y++) {
                for (var x = 0; x < 8; x++) {
                    var pixel = texturePixel(definition, sx + x, sy + y);
                    if (pixel && pixel[3] > 0) {
                        runs.push([x, y]);
                        maxX = max(maxX, x);
                    }
                }
            }
            glyphs[String.fromCharCode(code)] = {pixels: runs, advance: code === 32 ? 4 : maxX + 2};
        }
        tooltipFont.glyphs = glyphs;
    };
    var tooltipTextWidth = function(value) {
        var str = String(value);
        var length = 0;
        for (var i = 0; i < str.length; i++) {
            var glyph = tooltipFont.glyphs[str.charAt(i)] || tooltipFont.glyphs["?"];
            length += glyph.advance;
        }
        return length;
    };
    var drawTooltipText = function(value, x, y, unit, r, g, b, alpha, shadow) {
        var str = String(value);
        x = floor(x);
        y = floor(y);
        noStroke();
        for (var pass = shadow === false ? 1 : 0; pass < 2; pass++) {
            var offset = pass === 0 ? unit : 0;
            fill(pass === 0 ? floor(r / 4) : r, pass === 0 ? floor(g / 4) : g,
                pass === 0 ? floor(b / 4) : b, alpha);
            var cursor = x;
            for (var i = 0; i < str.length; i++) {
                var glyph = tooltipFont.glyphs[str.charAt(i)] || tooltipFont.glyphs["?"];
                for (var j = 0; j < glyph.pixels.length; j++) {
                    var point = glyph.pixels[j];
                    rect(cursor + point[0] * unit + offset, y + point[1] * unit + offset, unit, unit);
                }
                cursor += glyph.advance * unit;
            }
        }
    };
    var tooltipBackgrounds = {};
    var tooltipSourceCoordinate = function(value, sourceSize, targetSize, border) {
        if (value < border) {
            return value;
        }
        if (value >= targetSize - border) {
            return sourceSize - (targetSize - value);
        }
        return border + floor((value - border) * (sourceSize - 2 * border) / (targetSize - 2 * border));
    };
    var tooltipBackground = function(w, h) {
        var key = w + ":" + h;
        if (tooltipBackgrounds[key]) {
            return tooltipBackgrounds[key];
        }
        var layers = [textureDefinitions.tooltip_background, textureDefinitions.tooltip_frame];
        if (!layers[0] || !layers[1]) {
            return null;
        }
        var graphic = createGraphics(w, h, P2D);
        graphic.noSmooth();
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var layer = 0; layer < layers.length; layer++) {
            var definition = layers[layer];
            var border = definition.gui.scaling.border;
            for (var y = 0; y < h; y++) {
                var sourceY = tooltipSourceCoordinate(y, definition.height, h, border);
                for (var x = 0; x < w; x++) {
                    var sourceX = tooltipSourceCoordinate(x, definition.width, w, border);
                    var pixel = texturePixel(definition, sourceX, sourceY);
                    if (pixel && pixel[3] > 0) {
                        graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                        graphic.rect(x, y, 1, 1);
                    }
                }
            }
        }
        var result = graphic.get();
        if (Object.keys(tooltipBackgrounds).length >= 48) {
            tooltipBackgrounds = {};
        }
        tooltipBackgrounds[key] = result;
        return result;
    };
    var selectedItemName = null;
    var selectedItemTicks = 0;
    var updateSelectedItemName = function() {
        var stack = selectedStack();
        var name = stack && itemTypes[stack.id] ? stack.id : null;
        if (name !== selectedItemName) {
            selectedItemName = name;
            selectedItemTicks = name ? 40 : 0;
        } else if (selectedItemTicks > 0) {
            selectedItemTicks--;
        }
    };
    var rarityColors = {
        common: [255, 255, 255],
        uncommon: [255, 255, 85],
        rare: [85, 255, 255],
        epic: [255, 85, 255]
    };
    var itemNameColor = function(type) {
        return rarityColors[type.rarity] || rarityColors.common;
    };
    var itemTooltipLines = function(stack) {
        var type = stack && itemTypes[stack.id];
        if (!type) {
            return [];
        }
        var lines = [{text: stack.customName || type.name, color: itemNameColor(type)}];
        var enchantmentNames = stack.enchantments ? Object.keys(stack.enchantments) : [];
        var numerals = ["", "I", "II", "III", "IV", "V"];
        for (var enchantmentIndex = 0; enchantmentIndex < enchantmentNames.length; enchantmentIndex++) {
            var enchantmentId = enchantmentNames[enchantmentIndex];
            var enchantment = enchantmentTypes[enchantmentId];
            if (enchantment) {
                var level = enchantmentLevel(stack, enchantmentId);
                lines.push({text: enchantment.name + " " + (numerals[level] || level), color: [170, 170, 170]});
            }
        }
        if (type.tool && type.tool !== "shears") {
            lines.push({text: "", color: [255, 255, 255]});
            lines.push({text: "When in Main Hand:", color: [170, 170, 170]});
            lines.push({text: " " + itemAttackDamage(stack) + " Attack Damage", color: [0, 170, 0]});
            lines.push({text: " " + player.attackSpeed(stack) + " Attack Speed", color: [0, 170, 0]});
        } else if (type.armorSlot) {
            var names = {head: "Head", chest: "Body", legs: "Legs", feet: "Feet"};
            lines.push({text: "", color: [255, 255, 255]});
            lines.push({text: "When on " + names[type.armorSlot] + ":", color: [170, 170, 170]});
            lines.push({text: " +" + type.defense + " Armor", color: [85, 85, 255]});
            if (type.toughness) {
                lines.push({text: " +" + type.toughness + " Armor Toughness", color: [85, 85, 255]});
            }
            if (type.armorMaterial === "netherite") {
                lines.push({text: " +0.1 Knockback Resistance", color: [85, 85, 255]});
            }
        }
        return lines;
    };
    var renderItemTooltip = function(stack, mouseX, mouseY, unit) {
        if (!tooltipFont.glyphs || !stack) {
            return;
        }
        unit = max(1, floor(unit));
        var lines = itemTooltipLines(stack);
        if (!lines.length) {
            return;
        }
        var textWidth = 0;
        for (var i = 0; i < lines.length; i++) {
            textWidth = max(textWidth, tooltipTextWidth(lines[i].text));
        }
        var boxWidth = max(20, textWidth + 26);
        var boxHeight = max(20, lines.length * 10 + 26);
        var left = mouseX + 12 * unit;
        var top = mouseY - 12 * unit;
        if (left + boxWidth * unit > width - 2) {
            left = mouseX - (boxWidth + 12) * unit;
        }
        left = floor(max(2, left));
        top = floor(constrain(top, 2, max(2, height - boxHeight * unit - 2)));
        var background = tooltipBackground(boxWidth, boxHeight);
        if (!background) {
            return;
        }
        noSmooth();
        image(background, left, top, boxWidth * unit, boxHeight * unit);
        for (var line = 0; line < lines.length; line++) {
            var color = lines[line].color;
            drawTooltipText(lines[line].text, left + 13 * unit, top + (13 + line * 10) * unit,
                unit, color[0], color[1], color[2], 255);
        }
    };
    var renderSelectedItemName = function(startY, unit) {
        var stack = selectedStack();
        if (!tooltipFont.glyphs || !stack || !itemTypes[stack.id] || selectedItemTicks <= 0 || inventoryOpen) {
            return;
        }
        var name = stack.customName || itemTypes[stack.id].name;
        var alpha = min(255, selectedItemTicks * 255 / 10);
        var color = itemNameColor(itemTypes[stack.id]);
        drawTooltipText(name, floor(width / 2 - tooltipTextWidth(name) * unit / 2),
            startY - 40 * unit, unit, color[0], color[1], color[2], alpha);
    };

    var drawShieldCooldown = function(stack, x, y, scale) {
        if (!stack || !player) {
            return;
        }
        var fraction = 0;
        if (stack.id === "shield") {
            fraction = constrain(player.shieldDisabledTicks / 100, 0, 1);
        } else if (stack.id === "wind_charge") {
            fraction = constrain((windChargeCooldownUntil - simulationTicks) / 10, 0, 1);
        }
        if (fraction <= 0) {
            return;
        }
        noStroke();
        fill(255, 255, 255, 130);
        rect(x, y + 16 * (1 - fraction) * scale, 16 * scale, 16 * fraction * scale);
    };

    var drawDurability = function(stack, x, y, scale) {
        var type = itemTypes[stack.id];
        if (!type.durability || !stack.damage) {
            return;
        }
        var remaining = max(0, (type.durability - stack.damage) / type.durability);
        var bar = round(13 * remaining);
        noStroke();
        fill(0);
        rect(x + 2 * scale, y + 13 * scale, 13 * scale, 2 * scale);
        fill(round(255 * (1 - remaining)), round(255 * remaining), 0);
        rect(x + 2 * scale, y + 13 * scale, bar * scale, scale);
    };

    var drawGuiText = function(value, x, y, unit, alignment, r, g, b, shadow) {
        if (!tooltipFont.glyphs) {
            pixelFont.draw(value, x, y, unit, alignment, r, g, b, shadow);
            return;
        }
        var text = String(value);
        var length = tooltipTextWidth(text) * unit;
        var left = alignment === "center" ? x - length / 2 : alignment === "right" ? x - length : x;
        drawTooltipText(text, floor(left), floor(y), unit, r, g, b, 255, !!shadow);
    };

    var drawInventoryStack = function(stack, x, y, scale) {
        if (!stack) {
            return;
        }
        var type = itemTypes[stack.id];
        var texture = stack.id === "heavy_core" ? textures.heavy_core_gui : itemTexture(type);
        texture = enchantedTexture(texture, stack);
        if (!texture) {
            requestTexture(stack.id === "heavy_core" ? "heavy_core_gui" : type.texture);
        } else {
            image(texture, x, y, 16 * scale, 16 * scale);
        }
        drawDurability(stack, x, y, scale);
        drawShieldCooldown(stack, x, y, scale);
        if (stack.count > 1) {
            drawGuiText(stack.count, x + 16 * scale, y + 9 * scale, scale, "right", 255, 255, 255, true);
        }
    };

    var drawInventorySlot = function(x, y, unit, stack) {
        if (hudAssets.images.inventory_slot) {
            image(hudAssets.images.inventory_slot, x, y, 18 * unit, 18 * unit);
            drawInventoryStack(stack, x + unit, y + unit, unit);
            return;
        }
        fill(55);
        rect(x, y, 18 * unit, 18 * unit);
        fill(255);
        rect(x + unit, y + 17 * unit, 17 * unit, unit);
        rect(x + 17 * unit, y + unit, unit, 17 * unit);
        fill(139);
        rect(x + unit, y + unit, 16 * unit, 16 * unit);
        drawInventoryStack(stack, x + unit, y + unit, unit);
    };

    var renderInventoryPlayer = function(x, y, unit) {
        var side = 50 * unit;
        var height = 72 * unit;
        var centerX = x + side / 2;
        var centerY = y + height / 2;
        var standingHeight = tileSize * 1.8;
        var modelScale = unit * 0.9;
        var feetY = centerY + standingHeight * modelScale / 2;
        var eyeY = feetY - standingHeight * modelScale * 0.875;
        var dx = (mouseX - centerX) / unit;
        var dy = (mouseY - eyeY) / unit;
        var headYaw = constrain(atan2(dx, 36), -58, 58);
        var preview = {
            bodyYaw: headYaw * 0.53,
            headYaw: headYaw,
            headPitch: constrain(atan2(dy, 42), -36, 36)
        };

        inventoryPlayerRenderer.open(side, height);
        inventoryPlayerRenderer.renderInventoryPlayer(preview, modelScale, feetY - y);
        noTint();
        image(inventoryPlayerRenderer.frame, x, y, side, height);
    };

    var drawHudSpritePart = function(name, x, y, unit, left, top, right, bottom) {
        var definition = hudAssets.definitions && hudAssets.definitions[name];
        if (!definition) {
            return;
        }
        noStroke();
        for (var py = top; py < bottom; py++) {
            for (var px = left; px < right; px++) {
                var rgba = texturePixel(definition, px, py);
                if (rgba && rgba[3]) {
                    fill(rgba[0], rgba[1], rgba[2], rgba[3]);
                    rect(x + px * unit, y + py * unit, unit, unit);
                }
            }
        }
    };

    var renderFurnacePanel = function(x, y, unit, furnace) {
        drawGuiText("Furnace", x + 88 * unit, y + 6 * unit, unit, "center", 55, 58, 59, false);
        for (var i = 0; i < 2; i++) {
            var position = furnaceSlots[i];
            drawInventorySlot(x + position.x * unit, y + position.y * unit, unit, furnace.slots[i]);
        }

        var output = furnaceSlots[2];
        var outX = x + output.x * unit;
        var outY = y + output.y * unit;
        image(hudAssets.images.furnace_output, outX, outY, 26 * unit, 26 * unit);
        drawInventoryStack(furnace.slots[2], outX + 5 * unit, outY + 5 * unit, unit);
        drawGuiText("Inventory", x + 8 * unit, y + 74 * unit, unit, "left", 64, 64, 64, false);
        image(hudAssets.images.furnace_idle_flame, x + 56 * unit, y + 36 * unit, 14 * unit, 14 * unit);
        image(hudAssets.images.furnace_idle_progress, x + 79 * unit, y + 34 * unit, 24 * unit, 17 * unit);
        var fuelFraction = constrain(furnace.burn / (furnace.fuelTime || furnaceCookTime), 0, 1);
        if (fuelFraction > 0) {
            var flameHeight = min(14, ceil(14 * fuelFraction));
            drawHudSpritePart("furnace_flame", x + 56 * unit, y + 36 * unit, unit, 0, 14 - flameHeight, 14, 14);
        }
        var progressWidth = floor(24 * constrain(furnace.cook / furnaceCookTime, 0, 1));
        if (progressWidth > 0) {
            drawHudSpritePart("furnace_progress", x + 79 * unit, y + 34 * unit, unit, 0, 0, progressWidth, 16);
        }
    };

    var sharpHudRuns = {};
    var drawSharpHudSprite = function(name, x, y, unit, brightness) {
        var definition = hudAssets.definitions && hudAssets.definitions[name];
        if (!definition) {
            return;
        }
        var runs = sharpHudRuns[name];
        if (!runs) {
            runs = prepareExperienceBar(definition);
            sharpHudRuns[name] = runs;
        }
        var shade = brightness === undefined ? 1 : brightness;
        noStroke();
        for (var i = 0; i < runs.length; i++) {
            var run = runs[i];
            fill(run.color[0] * shade, run.color[1] * shade, run.color[2] * shade, run.color[3]);
            rect(x + run.x * unit, y + run.y * unit, (run.end - run.x) * unit, unit);
        }
    };

    var renderInventoryPages = function(x, y, unit) {
        if (inventoryPages <= 1) {
            return;
        }
        for (var step = -1; step <= 1; step += 2) {
            var bx = x + (step < 0 ? 96 : 150) * unit;
            var pageTop = openAnvil ? max(-y / unit, -14) : openEnchanting ? 1 : 70;
            var by = y + pageTop * unit;
            var enabled = inventoryPage + step >= 0 && inventoryPage + step < inventoryPages;
            var sprite = step < 0 ? "page_backward" : "page_forward";
            if (enabled && mouseX >= bx && mouseX < bx + 23 * unit && mouseY >= by && mouseY < by + 13 * unit) {
                sprite += "_highlighted";
            }
            drawSharpHudSprite(sprite, bx, by, unit, enabled ? 1 : 140 / 255);
        }
        drawGuiText((inventoryPage + 1) + "/" + inventoryPages, x + 135 * unit, y + (openAnvil ? max(-y / unit, -14) + 4 : openEnchanting ? 5 : 74) * unit,
            unit, "center", 54, 58, 55, false);
    };

    var renderFurnaceFrame = function(x, y, unit) {
        if (hudAssets.images.inventory_panel) {
            image(hudAssets.images.inventory_panel, x, y, 176 * unit, 166 * unit);
            return;
        }
        fill(41, 43, 41);
        rect(x + 2 * unit, y + unit, 174 * unit, 163 * unit);
        rect(x, y + 3 * unit, 174 * unit, 163 * unit);
        fill(202, 204, 198);
        rect(x + unit, y + 3 * unit, 173 * unit, 160 * unit);
        rect(x + 3 * unit, y + unit, 169 * unit, 164 * unit);
        fill(239, 241, 235);
        rect(x + 3 * unit, y + 2 * unit, 169 * unit, unit);
        rect(x + 2 * unit, y + 4 * unit, unit, 158 * unit);
        fill(105, 108, 102);
        rect(x + 173 * unit, y + 4 * unit, unit, 159 * unit);
        rect(x + 3 * unit, y + 163 * unit, 170 * unit, unit);
    };

    var effectLevelText = function(level) {
        var values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
        var numerals = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
        var result = "";
        for (var i = 0; i < values.length; i++) {
            while (level >= values[i]) {
                result += numerals[i];
                level -= values[i];
            }
        }
        return result;
    };

    var renderInventoryEffects = function(x, y, unit) {
        var names = Object.keys(player.statusEffects);
        if (!names.length || !tooltipFont.glyphs || !hudAssets.images.effect_background) {
            return;
        }
        pushStyle();
        noSmooth();
        noStroke();
        var panelRight = x + 176 * unit;
        var rightSpace = width - panelRight;
        var leftSpace = x;
        var compact = max(rightSpace, leftSpace) < 128;
        var onRight = rightSpace >= leftSpace;
        var panelX = onRight ? panelRight + 4 : x - 124;
        if (compact) {
            panelX = onRight ? width - 24 : 0;
        }
        var spacing = compact ? 25 : 33;
        var panelTop = constrain(y, 0, max(0, height - names.length * spacing));
        for (var i = 0; i < names.length; i++) {
            var effect = player.statusEffects[names[i]];
            var panelY = panelTop + i * spacing;
            var definition = statusEffectTypes[effect.type];
            var icon = hudAssets.images["effect_icon_" + effect.type];
            var label = definition.name;
            if (effect.amplifier > 0) {
                label += " " + effectLevelText(effect.amplifier + 1);
            }
            var seconds = ceil(effect.duration / 20);
            var remaining = floor(seconds / 60) + ":" + (seconds % 60 < 10 ? "0" : "") + seconds % 60;
            if (compact) {
                image(hudAssets.images.effect_background, panelX, panelY, 24, 24);
                if (icon) {
                    image(icon, panelX + 3, panelY + 3, 18, 18);
                }
            } else {
                image(hudAssets.images.inventory_effect, panelX, panelY, 120, 32);
                if (icon) {
                    image(icon, panelX + 6, panelY + 7, 18, 18);
                }
                drawTooltipText(label, panelX + 28, panelY + 7, 1, 255, 255, 255, 255);
                drawTooltipText(remaining, panelX + 28, panelY + 18, 1, 127, 127, 127, 255);
            }
        }
        if (compact && mouseX >= panelX && mouseX < panelX + 24 && mouseY >= panelTop && mouseY < panelTop + names.length * spacing) {
            var hoveredIndex = floor((mouseY - panelTop) / spacing);
            var hoveredEffect = player.statusEffects[names[hoveredIndex]];
            if (hoveredEffect) {
                var hoveredDefinition = statusEffectTypes[hoveredEffect.type];
                var hoveredLabel = hoveredDefinition.name;
                if (hoveredEffect.amplifier > 0) {
                    hoveredLabel += " " + effectLevelText(hoveredEffect.amplifier + 1);
                }
                var hoveredSeconds = ceil(hoveredEffect.duration / 20);
                var hoveredTime = floor(hoveredSeconds / 60) + ":" + (hoveredSeconds % 60 < 10 ? "0" : "") + hoveredSeconds % 60;
                var detailX = constrain(onRight ? panelX - 122 : panelX + 26, 0, width - 120);
                var detailY = constrain(panelTop + hoveredIndex * spacing, 0, height - 32);
                image(hudAssets.images.inventory_effect, detailX, detailY, 120, 32);
                var hoveredIcon = hudAssets.images["effect_icon_" + hoveredEffect.type];
                if (hoveredIcon) {
                    image(hoveredIcon, detailX + 6, detailY + 7, 18, 18);
                }
                drawTooltipText(hoveredLabel, detailX + 28, detailY + 7, 1, 255, 255, 255, 255);
                drawTooltipText(hoveredTime, detailX + 28, detailY + 18, 1, 127, 127, 127, 255);
            }
        }
        popStyle();
    };

    var renderInventory = function() {
        noStroke();
        fill(0, 0, 0, 130);
        rect(0, 0, width, height);
        var layout = inventoryLayout();
        var unit = layout.scale;
        var x = layout.x;
        var y = layout.y;
        var furnace = openedFurnaceData();
        noSmooth();
        var halves = openChest ? chestHalves(openChest.x, openChest.y) : [];
        var chestOffset = halves.length === 2 ? 54 : 0;
        if (halves.length) {
            image(hudAssets.images[halves.length === 2 ? "chest_panel_large" : "chest_panel"],
                x, y, 176 * unit, layout.height * unit);
            drawGuiText(halves.length === 2 ? "Large Chest" : "Chest", x + 8 * unit, y + 6 * unit, unit, "left", 64, 64, 64, false);
            for (var h = 0; h < halves.length; h++) {
                for (var slot = 0; slot < 27; slot++) {
                    drawInventoryStack(halves[h].slots[slot], x + (8 + slot % 9 * 18) * unit,
                        y + (18 + h * 54 + floor(slot / 9) * 18) * unit, unit);
                }
            }
            drawGuiText("Inventory", x + 8 * unit, y + (74 + chestOffset) * unit, unit, "left", 64, 64, 64, false);
        } else if (openAnvil) {
            renderAnvilPanel(x, y, unit);
        } else if (openEnchanting) {
            renderEnchantingPanel(x, y, unit);
        } else if (furnace) {
            renderFurnaceFrame(x, y, unit);
            renderFurnacePanel(x, y, unit, furnace);
        } else {
            image(hudAssets.images.inventory_panel, x, y, 176 * unit, 166 * unit);
            if (craftingSize === 2) {
                image(hudAssets.images.inventory_preview, x + 26 * unit, y + 8 * unit, 50 * unit, 72 * unit);
                renderInventoryPlayer(x + 26 * unit, y + 8 * unit, unit);
                for (var a = 0; a < 4; a++) {
                    drawInventorySlot(x + 8 * unit, y + (8 + a * 18) * unit, unit, armor[a]);
                    if (!armor[a]) {
                        var emptyArmor = ["empty_helmet", "empty_chestplate", "empty_leggings", "empty_boots"];
                        image(hudAssets.images[emptyArmor[a]], x + 9 * unit, y + (9 + a * 18) * unit, 16 * unit, 16 * unit);
                    }
                }
                drawInventorySlot(x + 77 * unit, y + 62 * unit, unit, offhand[0]);
                if (!offhand[0]) {
                    image(hudAssets.images.empty_shield, x + 78 * unit, y + 63 * unit, 16 * unit, 16 * unit);
                }
            }
            var craftX = craftingSize === 2 ? 98 : 30;
            var craftY = craftingSize === 2 ? 18 : 17;
            var outputX = craftingSize === 2 ? 154 : 124;
            var outputY = craftingSize === 2 ? 28 : 35;
            drawGuiText("Crafting", x + (craftingSize === 2 ? 97 : 28) * unit, y + 6 * unit, unit, "left", 64, 64, 64, false);
            for (var c = 0; c < craftingSize * craftingSize; c++) {
                drawInventorySlot(x + (craftX + c % craftingSize * 18) * unit, y + (craftY + floor(c / craftingSize) * 18) * unit, unit, crafting[c]);
            }
            drawInventorySlot(x + outputX * unit, y + outputY * unit, unit, craftingPreview());
            var arrowX = craftingSize === 2 ? 138 : 91;
            var arrowY = craftingSize === 2 ? 33 : 35;
            var arrowScale = craftingSize === 2 ? 0.5 : 1;
            drawSharpHudSprite("craft_arrow", x + arrowX * unit, y + arrowY * unit, unit * arrowScale);
        }
        if (!halves.length) {
            renderInventoryPages(x, y, unit);
        }
        for (var i = 0; i < 36; i++) {
            var column = i % 9;
            var row = floor(i / 9);
            var slotX = x + ((halves.length ? 7 : 8) + column * 18) * unit;
            var slotY = y + (chestOffset + (row < 3 ? (halves.length ? 85 : 84) + row * 18 : (halves.length ? 143 : 142))) * unit;
            var stack = row < 3 ? inventory[inventoryPage * inventoryPageSize + i] : hotbar[i - inventoryPageSize];
            if (halves.length) {
                drawInventoryStack(stack, slotX + unit, slotY + unit, unit);
            } else {
                drawInventorySlot(slotX, slotY, unit, stack);
            }
        }
        var hovered = inventorySlotAt(mouseX, mouseY);
        if (hovered) {
            fill(255, 255, 255, 90);
            var hoverSize = (hovered.size || 18) - 2;
            rect(x + (hovered.x + 1) * unit, y + (hovered.y + 1) * unit, hoverSize * unit, hoverSize * unit);
        }
        renderInventoryEffects(x, y, unit);
        drawInventoryStack(cursorStack, mouseX - 8 * unit, mouseY - 8 * unit, unit);
        if (openEnchanting && !cursorStack) {
            renderEnchantingTooltip(x, y, unit);
        }
        if (hovered && !cursorStack) {
            var tooltipStack = hovered.output ? craftingPreview() : hovered.anvilOutput ? anvilResult().stack : hovered.slots[hovered.index];
            renderItemTooltip(tooltipStack, mouseX, mouseY, unit);
        }
    };

    var projectWorldDepth = function(view, x, y, z) {
        if (worldRenderer.fixture) {
            return [x, y, z];
        }
        var scale = view.focal / (view.focal + z);
        return [view.x + (x - view.x) * scale, view.y + (y - view.y) * scale, scale];
    };

    var torchSupportAt = function(x, y) {
        var state = blockStates[blockKey(x, y)];
        return state && state.support ? state.support : "floor";
    };

    var torchModelRows = null;
    var getTorchModelRows = function() {
        if (torchModelRows) {
            return torchModelRows;
        }
        var definition = textureDefinitions.torch;
        if (!definition) {
            requestTexture("torch");
            return null;
        }
        var rows = [];
        for (var y = 15; y >= 0; y--) {
            var left = texturePixel(definition, 7, y);
            var right = texturePixel(definition, 8, y);
            if (left && right && left[3] && right[3]) {
                rows.push([left, right]);
            }
        }
        torchModelRows = rows;
        return rows;
    };

    var torchFaceImages = null;
    var prepareTorchFaces = function(rows) {
        var resolution = 4;
        var front = createGraphics(2 * resolution, rows.length * resolution, P2D);
        var side = createGraphics(2 * resolution, rows.length * resolution, P2D);
        front.noSmooth();
        front.background(0, 0, 0, 0);
        front.noStroke();
        side.noSmooth();
        side.background(0, 0, 0, 0);
        side.noStroke();
        for (var y = 0; y < rows.length; y++) {
            var row = rows[rows.length - 1 - y];
            for (var x = 0; x < 2; x++) {
                var pixel = row[x];
                front.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                front.rect(x * resolution, y * resolution, resolution, resolution);
                side.fill(pixel[0] * 0.8, pixel[1] * 0.8, pixel[2] * 0.8, pixel[3]);
                side.rect(x * resolution, y * resolution, resolution, resolution);
            }
        }
        torchFaceImages = {front: front.get(), side: side.get()};
    };
    var drawTorchFace = function(texture, topLeft, topRight, bottomLeft, rows) {
        if (worldRenderer.fixture) {
            var bottomRight = [topRight[0] + bottomLeft[0] - topLeft[0],
                topRight[1] + bottomLeft[1] - topLeft[1], topRight[2] + bottomLeft[2] - topLeft[2]];
            worldRenderer.addClearFace(texture, [topLeft, topRight, bottomRight, bottomLeft], 255);
            return;
        }
        drawSkinFace(texture, topLeft,
            [(topRight[0] - topLeft[0]) / 2, (topRight[1] - topLeft[1]) / 2],
            [(bottomLeft[0] - topLeft[0]) / rows, (bottomLeft[1] - topLeft[1]) / rows],
            2, rows, 1);
    };
    var renderTorchModel = function(blockX, blockY, view) {
        var rows = getTorchModelRows();
        if (!rows || !rows.length) {
            return;
        }
        if (!torchFaceImages) {
            prepareTorchFaces(rows);
        }
        var support = torchSupportAt(blockX, blockY);
        var floorTorch = support === "floor";
        var left = support === "left";
        var x = (blockX + (floorTorch ? 0.5 : (left ? -0.025 : 1.025))) * tileSize - camera.x;
        var y = (blockY + (floorTorch ? 1 : 0.81)) * tileSize - camera.y;
        var modelHeight = tileSize * (floorTorch ? 1 : 0.88) * 0.625;
        var halfWidth = tileSize / 16;
        var z = tileSize * 0.5;
        var tilt = floorTorch ? 0 : (left ? 25 : -25);
        var leanX = sin(tilt);
        var leanY = cos(tilt);
        var topX = x + modelHeight * leanX;
        var topY = y - modelHeight * leanY;
        var frontTopLeft = projectWorldDepth(view, topX - halfWidth * leanY, topY - halfWidth * leanX, z - halfWidth);
        var frontTopRight = projectWorldDepth(view, topX + halfWidth * leanY, topY + halfWidth * leanX, z - halfWidth);
        var frontBottomLeft = projectWorldDepth(view, x - halfWidth * leanY, y - halfWidth * leanX, z - halfWidth);
        if (worldRenderer.fixture) {
            var backTopLeft = projectWorldDepth(view, topX - halfWidth * leanY, topY - halfWidth * leanX, z + halfWidth);
            var backTopRight = projectWorldDepth(view, topX + halfWidth * leanY, topY + halfWidth * leanX, z + halfWidth);
            var backBottomLeft = projectWorldDepth(view, x - halfWidth * leanY, y - halfWidth * leanX, z + halfWidth);
            drawTorchFace(torchFaceImages.side, backTopLeft, backTopRight, backBottomLeft, rows.length);
            worldRenderer.addClearFace(torchFaceImages.front, [frontTopLeft, frontTopRight, backTopRight, backTopLeft], 255,
                [0, 0, 1, 1 / rows.length]);
        }
        drawTorchFace(torchFaceImages.front, frontTopLeft, frontTopRight, frontBottomLeft, rows.length);
        var sideSign = x < view.x ? 1 : -1;
        var edgeTop = sideSign > 0 ? frontTopRight : frontTopLeft;
        var backTop = projectWorldDepth(view, topX + sideSign * halfWidth * leanY,
            topY + sideSign * halfWidth * leanX, z + halfWidth);
        var edgeBottom = projectWorldDepth(view, x + sideSign * halfWidth * leanY,
            y + sideSign * halfWidth * leanX, z - halfWidth);
        drawTorchFace(torchFaceImages.side, edgeTop, backTop, edgeBottom, rows.length);
    };
    blockTypes[29].depthModel = renderTorchModel;

    var renderHeavyCore = function(blockX, blockY, view) {
        var texture = textures.heavy_core;
        if (!texture) {
            requestTexture("heavy_core");
            return;
        }
        var x0 = (blockX + 0.25) * tileSize - camera.x;
        var x1 = (blockX + 0.75) * tileSize - camera.x;
        var y0 = (blockY + 0.5) * tileSize - camera.y;
        var y1 = (blockY + 1) * tileSize - camera.y;
        var z0 = tileSize * 0.25;
        var z1 = tileSize * 0.75;
        var sideUv = [0, 0.5, 0.5, 1];
        var shade = lightStyleAt(blockX, blockY);
        worldRenderer.drawQuad(texture, [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],
            faceLightShade(shade, 255), sideUv);
        if (x1 < view.x) {
            worldRenderer.drawQuad(texture, [[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],
                faceLightShade(shade, 185), sideUv);
        } else if (x0 > view.x) {
            worldRenderer.drawQuad(texture, [[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]],
                faceLightShade(shade, 185), sideUv);
        }
        if (y0 > view.y) {
            worldRenderer.drawQuad(texture, [[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0]],
                faceLightShade(shade, 230), [0, 0, 0.5, 0.5]);
        } else if (y1 < view.y) {
            worldRenderer.drawQuad(texture, [[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],
                faceLightShade(shade, 160), [0.5, 0, 1, 0.5]);
        }
    };
    blockTypes[heavyCoreId].depthModel = renderHeavyCore;



    var renderHangingPropagule = function(blockX, blockY) {
        var texture = textures.mangrove_propagule_hanging;
        if (!texture) {
            requestTexture("mangrove_propagule_hanging");
            return;
        }
        var left = blockX * tileSize - camera.x;
        var top = blockY * tileSize - camera.y;
        var modelPoint = function(x, y, z) {
            return [left + x * tileSize / 16, top + (16 - y) * tileSize / 16, z * tileSize / 16];
        };
        var face = function(points, uv, shade) {
            worldRenderer.addClearFace(texture, points, shade, [uv[0] / 16, uv[1] / 16, uv[2] / 16, uv[3] / 16]);
        };
        var modelBox = function(low, high, sideUv, capUv) {
            face([modelPoint(7, high, 7), modelPoint(9, high, 7), modelPoint(9, low, 7), modelPoint(7, low, 7)], sideUv, 255);
            face([modelPoint(9, high, 9), modelPoint(7, high, 9), modelPoint(7, low, 9), modelPoint(9, low, 9)], sideUv, 255);
            face([modelPoint(7, high, 9), modelPoint(7, high, 7), modelPoint(7, low, 7), modelPoint(7, low, 9)], sideUv, 205);
            face([modelPoint(9, high, 7), modelPoint(9, high, 9), modelPoint(9, low, 9), modelPoint(9, low, 7)], sideUv, 205);
            face([modelPoint(7, high, 9), modelPoint(9, high, 9), modelPoint(9, high, 7), modelPoint(7, high, 7)], capUv, 255);
            face([modelPoint(7, low, 7), modelPoint(9, low, 7), modelPoint(9, low, 9), modelPoint(7, low, 9)], capUv, 160);
        };
        var crossed = function(bottom, upper, uv) {
            var offset = 0.70710678;
            for (var direction = -1; direction <= 1; direction += 2) {
                face([modelPoint(8 - offset, upper, 8 - direction * offset),
                    modelPoint(8 + offset, upper, 8 + direction * offset),
                    modelPoint(8 + offset, bottom, 8 + direction * offset),
                    modelPoint(8 - offset, bottom, 8 - direction * offset)], uv, 255);
            }
        };
        modelBox(10, 13, [0, 7, 2, 10], [0, 5, 2, 7]);
        modelBox(13, 14, [0, 2, 2, 3], [0, 0, 2, 2]);
        crossed(14, 16, [0, 0, 2, 2]);
        crossed(0, 10, [3, 0, 5, 10]);
        var inner = 2.82842712;
        var outer = 4.67618618;
        var innerY = 14.58578644;
        var outerY = 13.82041958;
        for (var side = 0; side < 4; side++) {
            var dx = side === 0 ? 1 : side === 2 ? -1 : 0;
            var dz = side === 1 ? 1 : side === 3 ? -1 : 0;
            var px = -dz;
            var pz = dx;
            face([modelPoint(8 + dx * inner + px, innerY, 8 + dz * inner + pz),
                modelPoint(8 + dx * inner - px, innerY, 8 + dz * inner - pz),
                modelPoint(8 + dx * outer - px, outerY, 8 + dz * outer - pz),
                modelPoint(8 + dx * outer + px, outerY, 8 + dz * outer + pz)], [6, 3, 8, 5], 230);
        }
    };
    blockTypes[trees.mangrove.hanging].depthModel = renderHangingPropagule;

    var torchAmbientCount = function(radius, dx, dy) {
        var weight = max(0, radius - abs(dx)) * max(0, radius - abs(dy));
        var mean = 667 * weight / (radius * radius * radius * radius * radius);
        if (!mean) {
            return 0;
        }
        var odds = exp(-mean);
        var draw = random(1);
        var count = 0;
        while (draw >= odds && count < 5) {
            draw -= odds;
            count++;
            odds *= mean / count;
        }
        return count;
    };

    var torchParticles = [];
    var torchParticleLimit = 256;
    var TorchParticle = function(origin, smoke) {
        var jitter = function() {
            return (random(1) - random(1)) * tileSize * 0.05;
        };
        this.smoke = smoke;
        this.x = origin[0] + (smoke ? 0 : jitter());
        this.y = origin[1] + (smoke ? 0 : jitter());
        this.z = origin[2] + (smoke ? 0 : jitter());
        this.previousX = this.x;
        this.previousY = this.y;
        this.previousZ = this.z;
        this.vx = random(-0.1, 0.1) * tileSize * (smoke ? 0.1 : 0.01);
        this.vy = random(-0.1, 0.1) * tileSize * (smoke ? 0.1 : 0.01);
        this.vz = random(-0.1, 0.1) * tileSize * (smoke ? 0.1 : 0.01);
        this.lifetime = floor(8 / (0.2 + random(0.8))) + (smoke ? 0 : 4);
        this.age = 0;
        this.size = tileSize * (smoke ? random(0.10, 0.18) : random(0.10, 0.15));
        this.shade = 55 + floor(random(30));
    };

    var updateLavaParticles = function() {
        if (!player || random(1) >= 0.2 || torchParticles.length >= torchParticleLimit) {
            return;
        }
        var x = floor((player.x + player.w / 2) / tileSize) + floor(random(-12, 13));
        var y = floor((player.y + player.h / 2) / tileSize) + floor(random(-8, 9));
        var id = blockAt(x, y);
        if (isLava(id) && !isLava(blockAt(x, y - 1)) && blockAt(x, y - 1) === 0) {
            if (random(1) < 0.12) {
                var fireX = x + floor(random(-1, 2));
                var fireY = y - 1 - floor(random(2));
                if (fireHasFuel(fireX, fireY)) {
                    placeFire(fireX, fireY);
                }
            }
            var origin = [(x + random(1)) * tileSize, (y + 1 - lavaHeight(id, x, y)) * tileSize, tileSize * random(1)];
            var ember = new TorchParticle(origin, false);
            ember.vy = -tileSize * random(0.03, 0.09);
            ember.lifetime = floor(random(12, 25));
            torchParticles.push(ember);
            if (torchParticles.length < torchParticleLimit) {
                torchParticles.push(new TorchParticle(origin, true));
            }
        }
    };

    var updateTorchParticles = function() {
        if (player && torchParticles.length < torchParticleLimit && random(1) < 0.3) {
            var fireX = floor((player.x + player.w / 2) / tileSize) + floor(random(-12, 13));
            var fireY = floor((player.y + player.h / 2) / tileSize) + floor(random(-8, 9));
            if (blockAt(fireX, fireY) === fireId) {
                var smoke = new TorchParticle([(fireX + random(1)) * tileSize,
                    (fireY + random(0.1, 0.7)) * tileSize, random(1) * tileSize], true);
                smoke.vy = -tileSize * random(0.01, 0.04);
                torchParticles.push(smoke);
            }
        }
        for (var i = torchParticles.length - 1; i >= 0; i--) {
            var particle = torchParticles[i];
            if (++particle.age >= particle.lifetime) {
                torchParticles.splice(i, 1);
                continue;
            }
            particle.previousX = particle.x;
            particle.previousY = particle.y;
            particle.previousZ = particle.z;
            if (particle.smoke) {
                particle.vy -= tileSize * 0.004;
                var nextX = particle.x + particle.vx;
                var nextY = particle.y + particle.vy;
                if (!entityBlockIsSolid(floor(nextX / tileSize), floor(particle.y / tileSize), particle.collidesWithNaturalTrees)) {
                    particle.x = nextX;
                }
                if (!entityBlockIsSolid(floor(particle.x / tileSize), floor(nextY / tileSize), particle.collidesWithNaturalTrees)) {
                    particle.y = nextY;
                } else {
                    particle.vy = 0;
                }
            } else {
                particle.x += particle.vx;
                particle.y += particle.vy;
            }
            particle.z += particle.vz;
            particle.vx *= 0.96;
            particle.vy *= 0.96;
            particle.vz *= 0.96;
        }
        var playerX = floor((player.x + player.w / 2) / tileSize);
        var playerY = floor((player.y + player.h * 0.12) / tileSize);
        var firstChunk = floor(max(worldMinX, playerX - 31) / chunkSize);
        var lastChunk = floor(min(worldMaxX, playerX + 31) / chunkSize);
        for (var chunk = firstChunk; chunk <= lastChunk; chunk++) {
            var positions = torchesByChunk[chunk];
            if (!positions) {
                continue;
            }
            var keys = Object.keys(positions);
            for (var j = 0; j < keys.length; j++) {
                var position = positions[keys[j]];
                var dx = position.x - playerX;
                var dy = position.y - playerY;
                var count = torchAmbientCount(16, dx, dy) + torchAmbientCount(32, dx, dy);
                if (count) {
                    var support = torchSupportAt(position.x, position.y);
                    var offset = support === "left" ? 0.23 : (support === "right" ? 0.77 : 0.5);
                    var origin = [
                        (position.x + offset) * tileSize,
                        (position.y + (support === "floor" ? 0.30 : 0.08)) * tileSize,
                        tileSize / 2
                    ];
                    while (count-- > 0) {
                        if (torchParticles.length >= torchParticleLimit) {
                            torchParticles.splice(0, 2);
                        }
                        torchParticles.push(new TorchParticle(origin, true));
                        torchParticles.push(new TorchParticle(origin, false));
                    }
                }
            }
        }
    };

    var waterAnimation = function(sheet, data) {
        var defaults = min(sheet.width, sheet.height);
        var w = data.width || (data.height ? sheet.width : defaults);
        var h = data.height || (data.width ? sheet.height : defaults);
        var columns = sheet.width / w;
        var count = columns * sheet.height / h;
        if (!w || !h || columns % 1 || sheet.height % h || count > 1024) {
            throw new Error("Invalid water frame size");
        }
        var frames = data.frames || [];
        var length = frames.length || count;
        var sequence = [];
        var duration = 0;
        for (var i = 0; i < length; i++) {
            var entry = frames.length ? frames[i] : i;
            var index = typeof entry === "number" ? entry : entry.index;
            var ticks = (typeof entry === "object" && entry.time) || data.frametime || 1;
            if (!(index >= 0 && index < count && index % 1 === 0 && ticks > 0 && ticks % 1 === 0)) {
                throw new Error("Invalid water frame metadata");
            }
            duration += ticks;
            sequence.push({x: index % columns * w, y: floor(index / columns) * h, time: ticks, end: duration});
        }
        return {w: w, h: h, frames: sequence, duration: duration, interpolate: !!data.interpolate};
    };

    var prepareWaterArtwork = function(definition, flowing) {
        var animation = waterAnimation(definition, definition.animation);
        var reduceSize = flowing && animation.w === 32 && animation.h === 32;
        if (reduceSize) {
            animation.w = 16;
            animation.h = 16;
        }
        for (var i = 0; i < animation.frames.length; i++) {
            var frame = animation.frames[i];
            frame.runs = [];
            frame.images = {};
            frame.imageKeys = [];
            frame.strips = {};
            for (var row = 0; row < animation.h; row++) {
                var previous = null;
                for (var col = 0; col < animation.w; col++) {
                    var rgba;
                    if (reduceSize) {
                        rgba = texturePixel(definition, frame.x + 8 + col, frame.y + 8 + row);
                    } else {
                        rgba = texturePixel(definition, frame.x + col, frame.y + row);
                    }
                    if (!rgba || !rgba[3]) {
                        previous = null;
                        continue;
                    }
                    var key = rgba.join(",");
                    if (previous && previous.key === key) {
                        previous.end = col + 1;
                    } else {
                        previous = {start: col, end: col + 1, row: row, rgba: rgba, key: key};
                        frame.runs.push(previous);
                    }
                }
            }
        }
        return animation;
    };

    var waterFrameGraphics = {};
    var waterFrameImage = function(animation, frame, leftHeight, rightHeight, waterColor, direction, opaque) {
        var flat = leftHeight === rightHeight;
        var key = flat ? "flat" : leftHeight + "," + rightHeight;
        key += ":" + waterColor.join(",") + ":" + (direction || 0);
        if (frame.images[key]) {
            return frame.images[key];
        }
        var w = flat ? animation.w : animation.w * 2;
        var h = flat ? animation.h : animation.h * 2;
        var dimensions = w + "x" + h;
        var graphic = waterFrameGraphics[dimensions];
        if (graphic === undefined) {
            graphic = createGraphics(w, h, P2D);
            graphic.noSmooth();
            var canClear = typeof graphic.clear === "function";
            if (!canClear && typeof graphic.alpha === "function") {
                graphic.background(255, 255, 255, 255);
                graphic.background(0, 0, 0, 0);
                canClear = graphic.alpha(graphic.get(0, 0)) === 0;
                if (!canClear) {
                    graphic = createGraphics(w, h, P2D);
                    graphic.noSmooth();
                }
            }
            waterFrameGraphics[dimensions] = canClear ? graphic : null;
        } else if (graphic === null) {
            graphic = createGraphics(w, h, P2D);
            graphic.noSmooth();
        }
        if (typeof graphic.clear === "function") {
            graphic.clear();
        }
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var i = 0; i < frame.runs.length; i++) {
            var run = frame.runs[i];
            var rgba = run.rgba;
            var gray = rgba[0] === rgba[1] && rgba[1] === rgba[2];
            graphic.fill(gray ? rgba[0] * waterColor[0] / 255 : rgba[0],
                gray ? rgba[1] * waterColor[1] / 255 : rgba[1],
                gray ? rgba[2] * waterColor[2] / 255 : rgba[2], rgba[3] * (opaque ? 1 : 0.88));
            var u0 = run.start / animation.w;
            var u1 = run.end / animation.w;
            var v0 = run.row / animation.h;
            var v1 = (run.row + 1) / animation.h;
            if (direction) {
                var oldU0 = u0;
                var oldU1 = u1;
                if (direction < 0) {
                    u0 = 1 - v1;
                    u1 = 1 - v0;
                    v0 = oldU0;
                    v1 = oldU1;
                } else {
                    u0 = v0;
                    u1 = v1;
                    v0 = 1 - oldU1;
                    v1 = 1 - oldU0;
                }
            }
            if (flat) {
                graphic.rect(w * u0, h * v0, w * (u1 - u0), h * (v1 - v0));
            } else {
                var height0 = leftHeight + (rightHeight - leftHeight) * u0;
                var height1 = leftHeight + (rightHeight - leftHeight) * u1;
                graphic.quad(w * u0, h * (1 - height0 * (1 - v0)),
                    w * u1, h * (1 - height1 * (1 - v0)),
                    w * u1, h * (1 - height1 * (1 - v1)),
                    w * u0, h * (1 - height0 * (1 - v1)));
            }
        }
        var imageKeys = frame.imageKeys;
        if (imageKeys.length >= 32) {
            delete frame.images[imageKeys.shift()];
        }
        imageKeys.push(key);
        frame.images[key] = graphic.get();
        return frame.images[key];
    };

    var waterTint = {
        desert: [48, 135, 197],
        snowy_plains: [43, 91, 188],
        normal: [41, 114, 204]
    };

    var waterRenderDirection = function(id, x, y) {
        if (id === fallingWater) {
            return 0;
        }
        var motion = horizontalWaterMotion(x, y, id);
        return motion === 0 ? 0 : (motion > 0 ? 1 : -1);
    };

    var occludesBlockFace = function(x, y) {
        var id = blockAt(x, y);
        var type = blockTypes[id];
        if (!type || !type.solid || type.glass || type.leaves || type.stair || type.farmland || type.door ||
                type.snowLayers && type.snowLayers < 8 ||
                type.slab && !(blockStates[blockKey(x, y)] && blockStates[blockKey(x, y)].double)) {
            return false;
        }
        if (type.slab) {
            return !!(blockStates[blockKey(x, y)] && blockStates[blockKey(x, y)].double);
        }
        if (!type.shapes) {
            return true;
        }
        for (var i = 0; i < type.shapes.length; i++) {
            var shape = type.shapes[i];
            if (shape[0] <= 0 && shape[1] <= 0 && shape[2] >= 1 && shape[3] >= 1) {
                return true;
            }
        }
        return false;
    };

    var renderSurvivalHud = function(startX, startY, unit) {
        if (!hudAssets.ready || !player) {
            return;
        }
        var sprites = hudAssets.images;
        var xpY = startY - 7 * unit;
        image(sprites.experience_bar_background, startX, xpY, 182 * unit, 5 * unit);
        var progressWidth = floor(182 * player.xpProgress / player.experienceToNextLevel());
        if (progressWidth > 0) {
            noStroke();
            var runs = hudAssets.progressRuns;
            if (runs && runs.length) {
                for (var r = 0; r < runs.length; r++) {
                    var run = runs[r];
                    if (run.x < progressWidth) {
                        fill(run.color[0], run.color[1], run.color[2], run.color[3]);
                        rect(startX + run.x * unit, xpY + run.y * unit,
                            (min(run.end, progressWidth) - run.x) * unit, unit);
                    }
                }
            } else {
                fill(100, 220, 40);
                rect(startX, xpY, progressWidth * unit, 5 * unit);
            }
        }
        if (player.xpLevel > 0) {
            drawGuiText(player.xpLevel, width / 2, xpY - 8 * unit, unit, "center", 128, 255, 32, true);
        }
        var heartY = startY - 19 * unit;
        var totalArmor = armorStats().defense;
        if (totalArmor > 0) {
            var armorY = heartY - (player.absorptionHealth > 0 ? 20 : 10) * unit;
            for (var armorIcon = 0; armorIcon < 10; armorIcon++) {
                var armorSprite = totalArmor >= armorIcon * 2 + 2 ? "armor_full" :
                    totalArmor > armorIcon * 2 ? "armor_half" : "armor_empty";
                if (!textures[armorSprite]) {
                    requestTexture(armorSprite);
                } else {
                    image(textures[armorSprite], startX + armorIcon * 8 * unit, armorY, 9 * unit, 9 * unit);
                }
            }
        }
        var foodY = heartY;
        var poisoned = !!player.statusEffects.poison;
        var hungry = !!player.statusEffects.hunger;
        var flashRemaining = player.healthFlashUntil - millis();
        var heartFlash = flashRemaining > 0 && floor(flashRemaining / 150) % 2 === 1;
        for (var i = 0; i < 10; i++) {
            var heartOffset = 0;
            if (player.health <= 4) {
                heartOffset = floor(generationRandom(i, player.survivalTicks, 81) * 3) - 1;
            }
            var heartX = startX + i * 8 * unit;
            var hy = heartY + heartOffset * unit;
            image(sprites.heart_container, heartX, hy, 9 * unit, 9 * unit);
            var whiteHealth = max(player.flashHealth, player.health);
            var redHealth = heartFlash ? min(player.flashHealth, player.health) : player.health;
            if (heartFlash) {
                if (whiteHealth >= i * 2 + 2) {
                    image(poisoned ? sprites.heart_poisoned_full_blinking : sprites.heart_full_white, heartX, hy, 9 * unit, 9 * unit);
                } else if (whiteHealth > i * 2) {
                    image(poisoned ? sprites.heart_poisoned_half_blinking : sprites.heart_half_white, heartX, hy, 9 * unit, 9 * unit);
                }
            }
            if (redHealth >= i * 2 + 2) {
                image(poisoned ? sprites.heart_poisoned_full : sprites.heart_full, heartX, hy, 9 * unit, 9 * unit);
            } else if (redHealth > i * 2) {
                image(poisoned ? sprites.heart_poisoned_half : sprites.heart_half, heartX, hy, 9 * unit, 9 * unit);
            }
            var foodOffset = 0;
            if (player.saturation <= 0 && player.survivalTicks % (player.food * 3 + 1) === 0) {
                foodOffset = floor(generationRandom(i, player.survivalTicks, 82) * 3) - 1;
            }
            var foodX = startX + (182 - 9 - i * 8) * unit;
            var fy = foodY + foodOffset * unit;
            image(hungry ? sprites.food_empty_hunger : sprites.food_empty, foodX, fy, 9 * unit, 9 * unit);
            if (player.food >= i * 2 + 2) {
                image(hungry ? sprites.food_full_hunger : sprites.food_full, foodX, fy, 9 * unit, 9 * unit);
            } else if (player.food > i * 2) {
                image(hungry ? sprites.food_half_hunger : sprites.food_half, foodX, fy, 9 * unit, 9 * unit);
            }
        }
        if (player.absorptionHealth > 0 && sprites.heart_absorption_full && sprites.heart_absorption_half) {
            var absorptionHearts = ceil(player.absorptionHealth / 2);
            for (var absorptionIndex = 0; absorptionIndex < absorptionHearts; absorptionIndex++) {
                var absorptionSprite = player.absorptionHealth >= absorptionIndex * 2 + 2 ? sprites.heart_absorption_full : sprites.heart_absorption_half;
                var absorptionX = startX + absorptionIndex % 10 * 8 * unit;
                var absorptionY = heartY - (10 + floor(absorptionIndex / 10) * 10) * unit;
                image(sprites.heart_container, absorptionX, absorptionY, 9 * unit, 9 * unit);
                image(absorptionSprite, absorptionX, absorptionY, 9 * unit, 9 * unit);
            }
        }
        var activeEffects = inventoryOpen ? [] : Object.keys(player.statusEffects);
        pushStyle();
        noSmooth();
        for (var effectIndex = 0; effectIndex < activeEffects.length; effectIndex++) {
            var effectName = activeEffects[effectIndex];
            var effectX = width - (effectIndex + 1) * 25 * unit;
            var effectY = 2 * unit;
            image(sprites.effect_background, effectX, effectY, 24 * unit, 24 * unit);
            if (sprites["effect_icon_" + effectName]) {
                image(sprites["effect_icon_" + effectName], effectX + 3 * unit, effectY + 3 * unit, 18 * unit, 18 * unit);
            }
        }
        popStyle();
        if (player.air < 300 || eyesInWater(player)) {
            var fullBubbles = ceil(max(0, player.air - 2) / 30);
            var visibleBubbles = ceil(max(0, player.air) / 30);
            for (var bubble = 0; bubble < 10; bubble++) {
                var bx = startX + (173 - bubble * 8) * unit;
                var by = foodY - 10 * unit;
                var airSprite = bubble < fullBubbles ? sprites.air :
                    bubble < visibleBubbles ? sprites.air_bursting : sprites.air_empty;
                image(airSprite, bx, by, 9 * unit, 9 * unit);
            }
        }
    };

    var renderAttackCooldown = function(alpha) {
        if (!player || player.health <= 0 || inventoryOpen || mouseX < 0 || mouseY < 0 || mouseX >= width || mouseY >= height) {
            return;
        }
        var ticks = player.previousAttackTicks + (player.attackTicks - player.previousAttackTicks) * alpha;
        var progress = constrain(ticks * player.attackSpeed() / tickRate, 0, 1);
        if (progress >= 1) {
            return;
        }
        if (!hudAssets.ready) {
            return;
        }
        var unit = min(2, width / 186);
        var barX = floor(mouseX - 8 * unit);
        var barY = min(height - 4 * unit, floor(mouseY + 14 * unit));
        image(hudAssets.images.crosshair_attack_indicator_background, barX, barY, 16 * unit, 4 * unit);
        var filled = floor(16 * progress);
        if (filled > 0) {
            drawHudSpritePart("crosshair_attack_indicator_progress", barX, barY, unit, 0, 0, filled, 4);
        }
    };

    var renderHotbar = function() {
        var unit = min(settings.guiScale || 2, width / (offhand[0] ? 242 : 186));
        if (unit >= 1) {
            unit = floor(unit);
        }
        noSmooth();
        var startX = floor((width - 182 * unit) / 2);
        var startY = floor(height - 22 * unit - 12);
        renderSurvivalHud(startX, startY, unit);
        renderSelectedItemName(startY, unit);
        if (!hudAssets.ready) {
            return;
        }
        noStroke();
        image(hudAssets.images.hotbar, startX, startY, 182 * unit, 22 * unit);
        var selectedX = startX + (selectedSlot * 20 - 1) * unit;
        var selectedY = startY - unit;
        image(hudAssets.images.hotbar_selection, selectedX, selectedY, 24 * unit, 23 * unit);
        if (offhand[0]) {
            var offhandX = startX - 29 * unit;
            image(hudAssets.images.hotbar_offhand_left, offhandX, startY - unit, 29 * unit, 24 * unit);
            var offhandType = itemTypes[offhand[0].id];
            var offhandTexture = enchantedTexture(itemTexture(offhandType), offhand[0]);
            if (!offhandTexture) {
                requestTexture(offhandType.texture);
            } else {
                image(offhandTexture, offhandX + 3 * unit, startY + 3 * unit, 16 * unit, 16 * unit);
            }
            drawDurability(offhand[0], offhandX + 3 * unit, startY + 3 * unit, unit);
            drawShieldCooldown(offhand[0], offhandX + 3 * unit, startY + 3 * unit, unit);
            if (offhand[0].count > 1) {
                drawGuiText(offhand[0].count, offhandX + 19 * unit, startY + 12 * unit, unit, "right", 255, 255, 255, true);
            }
        }
        textAlign(RIGHT, BOTTOM);
        textSize(8 * unit);
        for (var j = 0; j < hotbar.length; j++) {
            var stack = hotbar[j];
            if (stack) {
                var x = startX + (3 + j * 20) * unit;
                var type = itemTypes[stack.id];
                var texture = enchantedTexture(itemTexture(type), stack);
                if (!texture) {
                    requestTexture(type.texture);
                } else {
                    image(texture, x, startY + 3 * unit, 16 * unit, 16 * unit);
                }
                drawDurability(stack, x, startY + 3 * unit, unit);
                drawShieldCooldown(stack, x, startY + 3 * unit, unit);
                if (stack.count > 1) {
                    drawGuiText(stack.count, x + 16 * unit, startY + 12 * unit, unit, "right", 255, 255, 255, true);
                }
            }
        }
    };

    var renderDebugGeometry = function(startX, endX, startY, endY, alpha) {
        pushMatrix();
        scale(camera.zoom);
        strokeWeight(1 / camera.zoom);
        var firstChunk = floor(startX / chunkSize);
        var lastChunk = floor(endX / chunkSize) + 1;
        var firstSection = floor(startY / subchunkSize);
        var lastSection = floor(endY / subchunkSize) + 1;
        for (var cx = firstChunk; cx <= lastChunk; cx++) {
            var lineX = cx * chunkSize * tileSize - camera.x;
            stroke(255, 215, 0, 200);
            line(lineX, startY * tileSize - camera.y, lineX, (endY + 1) * tileSize - camera.y);
        }
        for (var sy = firstSection; sy <= lastSection; sy++) {
            var lineY = sy * subchunkSize * tileSize - camera.y;
            stroke(80, 220, 255, 200);
            line(startX * tileSize - camera.x, lineY, (endX + 1) * tileSize - camera.x, lineY);
        }
        noFill();
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            if (entity.remove) {
                continue;
            }
            var ex = entity.previousX + (entity.x - entity.previousX) * alpha;
            var ey = entity.previousY + (entity.y - entity.previousY) * alpha;
            var eh = entity.previousH + (entity.h - entity.previousH) * alpha;
            if (entity === player) {
                stroke(255, 255, 255);
            } else if (entity instanceof ExperienceOrb) {
                stroke(128, 255, 80);
            } else {
                stroke(255, 80, 80);
            }
            rect(ex - camera.x, ey - camera.y, entity.w, eh);
        }
        var px = player.previousX + (player.x - player.previousX) * alpha;
        var py = player.previousY + (player.y - player.previousY) * alpha;
        var ph = player.previousH + (player.h - player.previousH) * alpha;
        var eyeX = px + player.w / 2;
        var eyeY = py + ph - (player.sneaking ? 1.27 : 1.62) * tileSize;
        stroke(70, 150, 255);
        line(eyeX - camera.x, eyeY - camera.y, eyeX + player.facing * tileSize * 1.25 - camera.x, eyeY - camera.y);
        var actualEyeX = player.x + player.w / 2;
        var actualEyeY = player.y + player.h - (player.sneaking ? 1.27 : 1.62) * tileSize;
        var aimX = mouseX / camera.zoom + camera.x;
        var aimY = mouseY / camera.zoom + camera.y;
        var dx = aimX - actualEyeX;
        var dy = aimY - actualEyeY;
        var distance = sqrt(dx * dx + dy * dy);
        if (distance > 0) {
            var hit = targetedBlock();
            var limit = min(distance, blockReach);
            if (hit) {
                limit = min(limit, hit.distance);
            }
            stroke(255, 80, 80);
            line(actualEyeX - camera.x, actualEyeY - camera.y, actualEyeX + dx / distance * limit - camera.x, actualEyeY + dy / distance * limit - camera.y);
        }
        noStroke();
        popMatrix();
    };

    var renderDebugInfo = function() {
        var worldX = (player.x + player.w / 2) / tileSize;
        var worldY = 320 - (player.y + player.h) / tileSize;
        var bx = floor(worldX);
        var by = floor((player.y + player.h - 0.01) / tileSize);
        var javaBlockY = worldTopY - by;
        var chunkX = floor(bx / chunkSize);
        var chunkY = floor(javaBlockY / subchunkSize);
        var light = lightAt(bx, by);
        var hit = targetedBlock();
        var target = hit ? blockTypes[blockAt(hit.x, hit.y)].name + " " + hit.x + " " + (worldTopY - hit.y) : "none";
        var lines = [
            "Minecraft 2 Debug | " + fpsValue + " FPS",
            "XYZ: " + (round(worldX * 100) / 100) + " / " + (round(worldY * 100) / 100) + " / 0",
            "Block: " + bx + " " + javaBlockY + " 0",
            "Chunk: " + chunkX + " " + chunkY + " 0",
            "In chunk: " + (((bx % 16) + 16) % 16) + " " + (((javaBlockY % 16) + 16) % 16),
            "Facing: " + (player.facing < 0 ? "west (-X)" : "east (+X)"),
            "Biome: " + (getBiomeId(bx, by) || "unknown") + " | Temp: " + round(temperatureAt(bx, by) * 100) / 100,
            "Light: " + light + " | Time: " + (worldClock.ticks % 24000) + " | Tick rate: " + tickRate,
            "Speed: " + (round(player.vx / tileSize * 1000) / 1000) + " " + (round(-player.vy / tileSize * 1000) / 1000),
            "Target: " + target,
            "Chunks: " + Object.keys(chunks).length + " | Seed: " + worldSeed,
            "F3: close | Yellow: chunk | Blue: section"
        ];
        noStroke();
        for (var i = 0; i < lines.length; i++) {
            var y = 6 + i * 10;
            fill(0, 0, 0, 140);
            rect(4, y - 1, min(width - 8, lines[i].length * 6 + 4), 9);
            pixelFont.draw(lines[i], 6, y, 1, "left", 255, 255, 255, true);
        }
    };

    var skyColorForBiome = function(biome) {
        var temperature = constrain(biome.temperature / 3, -1, 1);
        var hue = (0.62222224 - temperature * 0.05) * 6;
        var saturation = 0.5 + temperature * 0.1;
        var section = floor(hue);
        var fraction = hue - section;
        var p = 1 - saturation;
        var q = 1 - fraction * saturation;
        var t = 1 - (1 - fraction) * saturation;
        var colors = [[1, t, p], [q, 1, p], [p, 1, t], [p, q, 1], [t, p, 1], [1, p, q]];
        var rgb = colors[section % 6];
        var shade = 1 - weather.intensity * 0.28;
        return [round(rgb[0] * 255 * shade), round(rgb[1] * 255 * shade), round(rgb[2] * 255 * shade)];
    };

    var sharpSkyImages = {};
    var sharpSkyImage = function(name, size) {
        var key = name + ":" + size;
        if (sharpSkyImages[key]) {
            return sharpSkyImages[key];
        }
        var source = skyAssets.images[name];
        if (!source || !source.sourceImg) {
            return source;
        }
        var graphic = createGraphics(size, size, P2D);
        graphic.noSmooth();
        var context = graphic.externals.context;
        context.clearRect(0, 0, size, size);
        context.imageSmoothingEnabled = false;
        graphic.image(source, 0, 0, size, size);
        sharpSkyImages[key] = graphic.get();
        return sharpSkyImages[key];
    };

    var renderSky = function(biome, alpha) {
        var ticks = worldClock.ticks + alpha;
        var daylight = daylightFactor(ticks);
        var base = skyColorForBiome(biome);
        var clear = 1 - weather.intensity;
        var red = round(8 + (base[0] - 8) * daylight);
        var green = round(11 + (base[1] - 11) * daylight);
        var blue = round(24 + (base[2] - 24) * daylight);
        background(red, green, blue);
        var stars = (1 - daylight) * clear;
        if (stars > 0.02) {
            noStroke();
            fill(255, 255, 255, round(stars * 190));
            for (var i = 0; i < 65; i++) {
                var starX = generationRandom(i, 81, 117) * width;
                var starY = generationRandom(i, 82, 118) * height * 0.66;
                rect(starX, starY, 1.5, 1.5);
            }
        }
        if (skyAssets.status !== "ready" || clear <= 0.01) {
            return;
        }
        var angle = (ticks % 24000) / 24000 * 360;
        var horizon = height * 0.68;
        var sunSize = max(1, round(min(width, height) * 0.28));
        var moonSize = sunSize;
        var sunX = width / 2 - cos(angle) * width * 0.48;
        var sunY = horizon - sin(angle) * height * 0.58;
        var moonX = width / 2 + cos(angle) * width * 0.48;
        var moonY = horizon + sin(angle) * height * 0.58;
        tint(255, 255, 255, round(clear * 255));
        if (sunY < horizon) {
            image(sharpSkyImage("sun", sunSize), round(sunX - sunSize / 2), round(sunY - sunSize / 2));
        }
        if (moonY < horizon) {
            var moonPhase = floor(ticks / 24000) % 8;
            image(sharpSkyImage("moon_" + moonPhase, moonSize), round(moonX - moonSize / 2), round(moonY - moonSize / 2));
        }
        noTint();
    };

    var worldMeshBlock = function(id) {
        var type = blockTypes[id];
        return type && type.solid && !type.glass && !type.shapes && !type.stair && !type.slab &&
            !type.farmland && !type.leaves && !type.door && !type.fence && !type.fenceGate && id !== furnaceBlockId;
    };

    var worldMeshAt = function(id, x, y) {
        return worldMeshBlock(id) && !naturalTreeAt(x, y);
    };

    var updateTreeFades = function() {
        var occupied = {};
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            if (!entity.living || entity.health <= 0 || entity.remove) {
                continue;
            }
            var left = floor(entity.x / tileSize);
            var right = floor((entity.x + entity.w - 0.0001) / tileSize);
            var top = floor(entity.y / tileSize);
            var bottom = floor((entity.y + entity.h - 0.0001) / tileSize);
            for (var y = top; y <= bottom; y++) {
                for (var x = left; x <= right; x++) {
                    var tree = naturalTreeAt(x, y);
                    if (tree) {
                        occupied[tree] = true;
                        if (treeFadeLevels[tree] === undefined) {
                            treeFadeLevels[tree] = 1;
                        }
                    }
                }
            }
        }
        var names = Object.keys(treeFadeLevels);
        for (var n = 0; n < names.length; n++) {
            var name = names[n];
            var target = occupied[name] ? 0.55 : 1;
            treeFadeLevels[name] += (target - treeFadeLevels[name]) * 0.22;
            if (!occupied[name] && treeFadeLevels[name] > 0.995) {
                delete treeFadeLevels[name];
            }
        }
    };
    var treeFaceOccluded = function(x, y, tree) {
        if (!occludesBlockFace(x, y)) {
            return false;
        }
        var neighborTree = naturalTreeAt(x, y);
        if (neighborTree && treeFadeLevels[neighborTree] !== undefined && treeFadeLevels[neighborTree] < 0.995) {
            return !!tree && tree === neighborTree;
        }
        return true;
    };
    var fadedTreeTexture = function(texture, opacity) {
        if (!texture || opacity >= 0.995 || !texture.sourceImg) {
            return texture;
        }
        var step = constrain(round(opacity * 15), 1, 15);
        var fades = texture.treeFades || (texture.treeFades = {});
        if (!fades[step]) {
            var graphic = createGraphics(texture.width, texture.height, P2D);
            graphic.background(0, 0, 0, 0);
            var context = graphic.externals.context;
            context.globalAlpha = step / 15;
            context.drawImage(texture.sourceImg, 0, 0, texture.width, texture.height);
            context.globalAlpha = 1;
            fades[step] = graphic.get();
        }
        return fades[step];
    };

    var worldMeshUsesBlock = function(id) {
        var type = blockTypes[id];
        return id !== 0 && (worldMeshBlock(id) || isWater(id) || isLava(id) || type.glass || type.leaves ||
            type.slab || type.stair || type.snowLayers || type.depthModel || type.plant || type.door || type.bed || type.fence || type.fenceGate ||
            type.farmland || type.ladder || type.chest || type.fire || type.enchantingTable || type.anvil || id === furnaceBlockId);
    };

    var faceLightShade = function(style, faceShade) {
        var level = style % 16;
        var warm = style >= 16;
        var brightness = lightBrightness(level, warm);
        var red = brightness;
        var green = brightness;
        var blue = brightness;
        if (warm) {
            var glow = 0.086 * (level / 14) * brightness;
            red = min(1, red + glow);
            green = min(1, green + glow * 0.62);
            blue = min(1, blue + glow * 0.25);
        }
        return [round(faceShade * red), round(faceShade * green), round(faceShade * blue)];
    };

    var WorldRenderer = function() {
        this.surface = null;
        this.gl = null;
        this.frame = null;
        this.sections = [];
        this.actor = null;
        this.fixture = false;
        this.clearFaces = [];
        this.cutoutFaces = [];
        this.crackFaces = [];
        this.cutoutPass = false;
    };

    WorldRenderer.prototype.open = function(surfaceWidth, surfaceHeight) {
        surfaceWidth = surfaceWidth || width;
        surfaceHeight = surfaceHeight || height;
        if (this.surface && this.frame.width === surfaceWidth && this.frame.height === surfaceHeight) {
            return;
        }
        for (var i = 0; i < this.sections.length; i++) {
            this.releaseSection(this.sections[i]);
        }
        this.sections.length = 0;
        var host = (function() {
            return this;
        }());
        var prototype = host.WebGLRenderingContext && host.WebGLRenderingContext.prototype;
        if (!prototype) {
            throw new Error("WebGL is unavailable.");
        }
        var originalShaderSource = prototype.shaderSource;
        var patched = false;
        prototype.shaderSource = function(shader, source) {
            if (source.indexOf("gl_FragColor = vec4(texture2D(sampler, vTexture.xy)) * frontColor;") >= 0) {
                source = source.replace("gl_FragColor = vec4(texture2D(sampler, vTexture.xy)) * frontColor;",
                    "if (texture2D(sampler, vTexture.xy).a < 0.01) discard; " +
                    "gl_FragColor = vec4(texture2D(sampler, vTexture.xy)) * frontColor;");
                patched = true;
            }
            return originalShaderSource.call(this, shader, source);
        };
        var surface;
        try {
            surface = createGraphics(surfaceWidth, surfaceHeight, P3D);
        } finally {
            prototype.shaderSource = originalShaderSource;
        }
        if (!patched) {
            throw new Error("The 3D cutout shader could not be initialized.");
        }
        var gl = surface.externals && surface.externals.context;
        if (!gl || !gl.blendFuncSeparate || !surface.externals.canvas) {
            throw new Error("The 3D canvas is unavailable.");
        }
        this.surface = surface;
        this.gl = gl;
        this.frame = {width: surfaceWidth, height: surfaceHeight, sourceImg: surface.externals.canvas};
    };

    WorldRenderer.prototype.bindTexture = function(image) {
        var bindings = image.worldTextures || (image.worldTextures = []);
        var bound = null;
        for (var bindingIndex = 0; bindingIndex < bindings.length; bindingIndex++) {
            if (bindings[bindingIndex].context === this.gl) {
                bound = bindings[bindingIndex];
                break;
            }
        }
        if (!bound) {
            bound = {width: image.width, height: image.height, sourceImg: image.sourceImg, context: this.gl};
            bindings.push(bound);
        }
        image.worldTexture = bound;
        this.surface.texture(bound);
        if (!bound.nearest) {
            var gl = this.gl;
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            bound.nearest = true;
        }
    };

    WorldRenderer.prototype.drawQuad = function(texture, points, shade, uv) {
        if (!texture || !texture.sourceImg) {
            return;
        }
        if (this.captureCrack) {
            this.captureCrackFace(points, shade);
        }
        var g = this.surface;
        if (typeof shade === "number") {
            g.fill(shade, shade, shade, 0);
        } else {
            g.fill(shade[0], shade[1], shade[2], 0);
        }
        g.beginShape(QUADS);
        this.bindTexture(texture);
        for (var i = 0; i < 4; i++) {
            var point = points[i];
            var d = point[2];
            var u = i === 1 || i === 2;
            var v = i > 1;
            g.vertex(point[0] * this.zoom + d * this.shiftX, point[1] * this.zoom + d * this.shiftY,
                -d * this.zoom, uv ? uv.length === 8 ? uv[i * 2] : uv[u ? 2 : 0] : u ? 1 : 0,
                uv ? uv.length === 8 ? uv[i * 2 + 1] : uv[v ? 3 : 1] : v ? 1 : 0);
        }
        g.endShape();
    };

    WorldRenderer.prototype.addClearFace = function(texture, points, shade, uv) {
        var style = this.actor ? this.actor.lightStyle : this.cutoutPass ? this.itemLightStyle : this.modelLightStyle;
        if (style !== undefined && style !== null && typeof shade === "number") {
            shade = faceLightShade(style, shade);
        }
        if (this.captureCrack) {
            this.captureCrackFace(points, shade);
        }
        var depth = (points[0][2] + points[1][2] + points[2][2] + points[3][2]) * 0.25;
        var faces = this.actor || this.cutoutPass ? this.cutoutFaces : this.clearFaces;
        faces.push({texture: texture, points: points, shade: shade, depth: depth, uv: uv});
    };

    var horizontalLogTextures = {};
    var horizontalLogTexture = function(name) {
        if (horizontalLogTextures[name]) {
            return horizontalLogTextures[name];
        }
        var definition = textureDefinitions[name];
        if (!definition) {
            requestTexture(name);
            return null;
        }
        var graphic = createGraphics(16, 16, P2D);
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < 16; y++) {
            for (var x = 0; x < 16; x++) {
                var pixel = texturePixel(definition, y, 15 - x);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x, y, 1, 1);
                }
            }
        }
        horizontalLogTextures[name] = graphic.get();
        return horizontalLogTextures[name];
    };

    WorldRenderer.prototype.buildSection = function(section, chunkX, sectionY) {
        var size = 16;
        var cols = chunkSize;
        var rows = subchunkSize;
        var atlas = null;
        var runs = [];
        var previous = {};
        var incomplete = false;
        for (var row = 0; row < rows; row++) {
            var current = {};
            var column = 0;
            while (column < cols) {
                var first = column;
                var id = section.blocks[row * cols + column] || 0;
                if (!worldMeshAt(id, chunkX * cols + column, sectionY * rows + row)) {
                    column++;
                    continue;
                }
                if (!atlas) {
                    atlas = createGraphics(cols * size, rows * size, P2D);
                    atlas.noSmooth();
                    atlas.background(80);
                }
                while (column < cols && worldMeshAt(id, chunkX * cols + column, sectionY * rows + row)) {
                    var bx = chunkX * cols + column;
                    var by = sectionY * rows + row;
                    var name = blockTypes[id].texture;
                    var logState = blockTypes[id].log && blockStates[blockKey(bx, by)];
                    var face = logState && logState.axis === "x" ? horizontalLogTexture(name) : textures[name];
                    if (face) {
                        atlas.image(face, column * size, row * size, size, size);
                    } else {
                        requestTexture(name);
                        incomplete = true;
                    }
                    if (id === 1) {
                        var overlay = tintedTexture("grass_block_side_overlay", biomeTint(bx, by, false));
                        if (overlay) {
                            atlas.image(overlay, column * size, row * size, size, size);
                        } else {
                            requestTexture("grass_block_side_overlay");
                            incomplete = true;
                        }
                    }
                    column++;
                    id = section.blocks[row * cols + column] || 0;
                }
                var key = first + "," + column;
                var rect = previous[key];
                if (rect) {
                    rect.bottom = row + 1;
                } else {
                    rect = {left: first, right: column, top: row, bottom: row + 1};
                    runs.push(rect);
                }
                current[key] = rect;
            }
            previous = current;
        }
        return {atlas: atlas ? {width: atlas.width, height: atlas.height, sourceImg: atlas.externals.canvas} : null,
            runs: runs, revision: section.meshRevision, retry: incomplete ? millis() + 500 : 0};
    };

    WorldRenderer.prototype.releaseSection = function(section) {
        var cached = section.mesh;
        if (cached && cached.atlas && cached.atlas.worldTextures) {
            var bindings = cached.atlas.worldTextures;
            for (var i = bindings.length - 1; i >= 0; i--) {
                if (bindings[i].context === this.gl) {
                    this.gl.deleteTexture(bindings[i].__texture);
                    bindings.splice(i, 1);
                }
            }
        }
        section.mesh = null;
    };

    WorldRenderer.prototype.warmSection = function() {
        if (!player) {
            return;
        }
        var centerX = player.x + player.w / 2;
        var centerY = player.y + player.h / 2;
        var pad = 3 * tileSize;
        var left = floor((centerX - width / 2.8 - pad) / (chunkSize * tileSize));
        var right = floor((centerX + width / 2.8 + pad) / (chunkSize * tileSize));
        var top = floor((centerY - height / 2.8 - pad) / (subchunkSize * tileSize));
        var bottom = floor((centerY + height / 2.8 + pad) / (subchunkSize * tileSize));
        for (var x = left; x <= right; x++) {
            var chunk = chunks[x];
            if (!chunk) {
                continue;
            }
            for (var y = top; y <= bottom; y++) {
                var section = chunk.subchunks[y];
                if (section && section.blockCount && !section.mesh) {
                    section.mesh = this.buildSection(section, x, y);
                    this.sections.push(section);
                    return;
                }
            }
        }
    };

    WorldRenderer.prototype.drawSection = function(section, chunkX, sectionY, bounds) {
        var cached = section.mesh;
        if (!cached || cached.revision !== section.meshRevision || (cached.retry && millis() >= cached.retry)) {
            if (!cached) {
                this.sections.push(section);
            }
            this.releaseSection(section);
            cached = this.buildSection(section, chunkX, sectionY);
            section.mesh = cached;
        }
        var x = chunkX * chunkSize;
        var y = sectionY * subchunkSize;
        for (var i = 0; i < cached.runs.length; i++) {
            var rect = cached.runs[i];
            var left = max(rect.left, bounds.left - x);
            var top = max(rect.top, bounds.top - y);
            var right = min(rect.right, bounds.right + 1 - x);
            var bottom = min(rect.bottom, bounds.bottom + 1 - y);
            for (var row = top; row < bottom; row++) {
                var column = left;
                while (column < right) {
                    var style = lightStyleAt(x + column, y + row);
                    var end = column + 1;
                    while (end < right && lightStyleAt(x + end, y + row) === style) {
                        end++;
                    }
                    var x0 = (x + column) * tileSize - camera.x;
                    var x1 = (x + end) * tileSize - camera.x;
                    var y0 = (y + row) * tileSize - camera.y;
                    var y1 = y0 + tileSize;
                    this.drawQuad(cached.atlas, [[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],
                        faceLightShade(style, 255),
                        [column / chunkSize, row / subchunkSize, end / chunkSize, (row + 1) / subchunkSize]);
                    column = end;
                }
            }
        }
    };

    WorldRenderer.prototype.blockFaces = function(id, x, y, view) {
        var bx = x * tileSize - camera.x;
        var by = y * tileSize - camera.y;
        var right = bx + tileSize;
        var bottom = by + tileSize;
        var depth = tileSize;
        var type = blockTypes[id];
        var left = blockAt(x - 1, y);
        var rightId = blockAt(x + 1, y);
        var above = blockAt(x, y - 1);
        var below = blockAt(x, y + 1);
        var sideTexture;
        var glass = type.glass;
        var liquid = isWater(id) || isLava(id);
        var molten = isLava(id);
        var leaves = type.leaves;
        var tree = naturalTreeAt(x, y);
        var opacity = tree && treeFadeLevels[tree] !== undefined ? treeFadeLevels[tree] : 1;
        var fading = opacity < 0.995;
        var logState = type.log && blockStates[blockKey(x, y)];
        var horizontalLog = logState && logState.axis === "x";
        if (liquid) {
            var direction = molten ? 0 : waterRenderDirection(id, x, y);
            var name = molten ? (id === fallingLava || id !== lavaSource ? "lava_flow" : "lava_still") :
                id === fallingWater || direction ? "water_flow" : "water_still";
            var animation = textures[name];
            if (animation) {
                var tick = simulationTicks % animation.duration;
                var index = 0;
                while (tick >= animation.frames[index].end) {
                    index++;
                }
                var tintColor = molten ? [255, 255, 255] : waterTint[getBiomeId(x, y)] || waterTint.normal;
                sideTexture = waterFrameImage(animation, animation.frames[index], 1, 1, tintColor, direction, molten);
            } else {
                requestTexture(name);
                sideTexture = this.waterFallback;
            }
            var topLeft = bottom - tileSize * (molten ? lavaCornerHeight(id, x, y, -1) : waterCornerHeight(id, x, y, -1));
            var topRight = bottom - tileSize * (molten ? lavaCornerHeight(id, x, y, 1) : waterCornerHeight(id, x, y, 1));
            var drawLiquidFace = molten ? this.drawQuad : this.addClearFace;
            drawLiquidFace.call(this, sideTexture, [[bx,topLeft,0],[right,topRight,0],[right,bottom,0],[bx,bottom,0]], faceLightShade(lightStyleAt(x, y), 255));
            var surfaceTouchesCeiling = max(topLeft, topRight) <= by + tileSize * 0.0001;
            if (!(molten ? isLava(above) : isWater(above)) &&
                    (!surfaceTouchesCeiling || !occludesBlockFace(x, y - 1)) && min(topLeft, topRight) > view.y) {
                drawLiquidFace.call(this, sideTexture, [[bx,topLeft,depth],[right,topRight,depth],[right,topRight,0],[bx,topLeft,0]], faceLightShade(exposedFaceLight(x, y - 1), 230));
            }
            if (bottom < view.y && !(molten ? isLava(below) : isWater(below)) && !occludesBlockFace(x, y + 1)) {
                drawLiquidFace.call(this, sideTexture, [[bx,bottom,0],[right,bottom,0],[right,bottom,depth],[bx,bottom,depth]],
                    faceLightShade(exposedFaceLight(x, y + 1), 151));
            }
            if (right < view.x && !(molten ? isLava(rightId) : isWater(rightId)) && !occludesBlockFace(x + 1, y)) {
                drawLiquidFace.call(this, sideTexture, [[right,topRight,0],[right,topRight,depth],[right,bottom,depth],[right,bottom,0]], faceLightShade(exposedFaceLight(x + 1, y), 209));
            } else if (bx > view.x && !(molten ? isLava(left) : isWater(left)) && !occludesBlockFace(x - 1, y)) {
                drawLiquidFace.call(this, sideTexture, [[bx,topLeft,depth],[bx,topLeft,0],[bx,bottom,0],[bx,bottom,depth]], faceLightShade(exposedFaceLight(x - 1, y), 209));
            }
            return;
        }
        if (glass || leaves) {
            var leafTint = leaves && leaves.foliage;
            sideTexture = leafTint ?
                tintedTexture(type.texture, leafTint === true ? biomeTint(x, y, true) : leafTint) : textures[type.texture];
            if (!sideTexture) {
                requestTexture(type.texture);
                return;
            }
            if (fading) {
                sideTexture = fadedTreeTexture(sideTexture, opacity);
            }
            if (leaves) {
                this.addClearFace(sideTexture, [[bx,by,depth],[right,by,depth],[right,bottom,depth],[bx,bottom,depth]], faceLightShade(lightStyleAt(x, y), 255));
            }
            this.addClearFace(sideTexture, [[bx,by,0],[right,by,0],[right,bottom,0],[bx,bottom,0]], faceLightShade(lightStyleAt(x, y), 255));
        } else {
            sideTexture = textures[horizontalLog ? type.topTexture : type.sideTexture || type.texture];
            if (!worldMeshAt(id, x, y)) {
                var furnace = id === furnaceBlockId ? furnaceData(x, y) : null;
                var frontName = furnace && furnace.burn > 0 ? "furnace_front_on" : type.texture;
                var frontTexture = horizontalLog ? horizontalLogTexture(type.texture) : textures[frontName];
                if (frontTexture) {
                    var drawFront = fading ? this.addClearFace : this.drawQuad;
                    if (fading && tree) {
                        this.addClearFace(fadedTreeTexture(frontTexture, opacity),
                            [[right,by,depth],[bx,by,depth],[bx,bottom,depth],[right,bottom,depth]],
                            faceLightShade(lightStyleAt(x, y), 255));
                    }
                    drawFront.call(this, fading ? fadedTreeTexture(frontTexture, opacity) : frontTexture,
                        [[bx,by,0],[right,by,0],[right,bottom,0],[bx,bottom,0]], faceLightShade(lightStyleAt(x, y), 255));
                } else {
                    requestTexture(frontName);
                }
            }
        }
        var transparent = glass || leaves || fading;
        if (fading && !leaves) {
            sideTexture = fadedTreeTexture(sideTexture, opacity);
        }
        var draw = transparent ? this.addClearFace : this.drawQuad;
        if (right < view.x && !treeFaceOccluded(x + 1, y, tree) && (!glass || rightId !== id)) {
            draw.call(this, sideTexture, [[right,by,0],[right,by,depth],[right,bottom,depth],[right,bottom,0]], faceLightShade(exposedFaceLight(x + 1, y), 184));
        } else if (bx > view.x && !treeFaceOccluded(x - 1, y, tree) && (!glass || left !== id)) {
            draw.call(this, sideTexture, [[bx,by,depth],[bx,by,0],[bx,bottom,0],[bx,bottom,depth]], faceLightShade(exposedFaceLight(x - 1, y), 184));
        }
        if (by > view.y && !treeFaceOccluded(x, y - 1, tree) && (!glass || above !== id)) {
            var topTexture = glass || leaves ? sideTexture : horizontalLog ? horizontalLogTexture(type.texture) :
                textures[type.topTexture || type.texture];
            if (fading && !leaves) {
                topTexture = fadedTreeTexture(topTexture, opacity);
            }
            if (id === 1) {
                topTexture = tintedTexture("grass_block_top", biomeTint(x, y, false)) || sideTexture;
            }
            draw.call(this, topTexture || sideTexture, [[bx,by,depth],[right,by,depth],[right,by,0],[bx,by,0]], faceLightShade(exposedFaceLight(x, y - 1), 231));
        } else if (bottom < view.y && !treeFaceOccluded(x, y + 1, tree) && (!glass || below !== id)) {
            var bottomTexture = glass || leaves ? sideTexture : horizontalLog ? horizontalLogTexture(type.texture) :
                textures[type.bottomTexture || type.texture];
            if (fading && !leaves) {
                bottomTexture = fadedTreeTexture(bottomTexture, opacity);
            }
            draw.call(this, bottomTexture || sideTexture, [[bx,bottom,0],[right,bottom,0],[right,bottom,depth],[bx,bottom,depth]], faceLightShade(exposedFaceLight(x, y + 1), 151));
        }
    };

    WorldRenderer.prototype.drawLadder = function(x, y) {
        var texture = textures.ladder;
        if (!texture) {
            requestTexture("ladder");
            return;
        }
        var state = getBlockState(x, y);
        var rightWall = !state || state.support === "right";
        var wallX = (x + (rightWall ? 1 - 1 / 32 : 1 / 32)) * tileSize - camera.x;
        var top = y * tileSize - camera.y;
        var previousStyle = this.modelLightStyle;
        this.modelLightStyle = lightStyleAt(x, y);
        this.itemModel(itemTypes.ladder, texture, function(u, v, depth) {
            return [wallX + depth * tileSize * (rightWall ? -1 : 1),
                top + v * tileSize, (rightWall ? u : 1 - u) * tileSize];
        });
        this.modelLightStyle = previousStyle;
    };

    WorldRenderer.prototype.drawDoor = function(id, x, y, view) {
        var state = blockStates[blockKey(x, y)];
        var name = blockTypes[id].doorTexture + (state && state.upper ? "_top" : "_bottom");
        var texture = textures[name];
        if (!texture) {
            requestTexture(name);
            return;
        }
        var left = x * tileSize - camera.x;
        var right = left + tileSize;
        var top = y * tileSize - camera.y;
        var bottom = top + tileSize;
        var thick = tileSize * 3 / 16;
        if (state && state.open) {
            var uv = state.hingeLeft ? null : [1, 0, 0, 1];
            this.addClearFace(texture, [[left,top,0],[right,top,0],[right,bottom,0],[left,bottom,0]], 255, uv);
            var edge = view.x > right ? right : left;
            this.addClearFace(texture, [[edge,top,0],[edge,top,thick],[edge,bottom,thick],[edge,bottom,0]],
                194, [0, 0, 3 / 16, 1]);
            return;
        }
        var leftEdge = !state || state.edgeLeft !== false;
        var stripLeft = leftEdge ? left : right - thick;
        var stripRight = stripLeft + thick;
        var side = leftEdge ? stripRight : stripLeft;
        this.addClearFace(texture, [[side,top,0],[side,top,tileSize],[side,bottom,tileSize],[side,bottom,0]],
            217, leftEdge ? null : [1, 0, 0, 1]);
        this.addClearFace(texture, [[stripLeft,top,0],[stripRight,top,0],[stripRight,bottom,0],[stripLeft,bottom,0]],
            255, leftEdge ? [0, 0, 3 / 16, 1] : [13 / 16, 0, 1, 1]);
    };

    WorldRenderer.prototype.drawPlant = function(id, x, y) {
        var type = blockTypes[id];
        var name = type.texture;
        var texture = id === 22 ? tintedTexture(name, biomeTint(x, y, false)) : textures[name];
        if (!texture) {
            requestTexture(name);
            return;
        }
        var bx = x * tileSize - camera.x;
        var by = y * tileSize - camera.y + (type.cropAge !== undefined ? tileSize / 16 : 0);
        var right = bx + tileSize;
        var bottom = by + tileSize;
        this.addClearFace(texture, [[bx,by,0],[right,by,tileSize],[right,bottom,tileSize],[bx,bottom,0]], 255);
        this.addClearFace(texture, [[bx,by,tileSize],[right,by,0],[right,bottom,0],[bx,bottom,tileSize]], 226);
    };

    var enchantingBookAnimations = {};
    WorldRenderer.prototype.drawEnchantingBook = function(x, y) {
        var texture = textures.enchanting_book_sheet;
        if (!texture) {
            requestTexture("enchanting_book_sheet");
            return;
        }
        var key = blockKey(x, y);
        if (!enchantingBookAnimations[key] && Object.keys(enchantingBookAnimations).length >= 256) {
            enchantingBookAnimations = {};
        }
        var state = enchantingBookAnimations[key] || (enchantingBookAnimations[key] = {openness: 0, tick: -1, yaw: 0});
        var dx = player.x + player.w / 2 - (x + 0.5) * tileSize;
        var dy = player.y + player.h / 2 - (y + 0.5) * tileSize;
        var near = dx * dx + dy * dy < 9 * tileSize * tileSize && player.health > 0;
        if (state.tick !== simulationTicks) {
            state.tick = simulationTicks;
            state.openness = constrain(state.openness + (near ? 0.1 : -0.1), 0, 1);
            var targetYaw = near ? (dx < 0 ? -65 : 65) : state.yaw + 2;
            state.yaw += (targetYaw - state.yaw) * 0.12;
        }
        var centerX = (x + 0.5) * tileSize - camera.x;
        var centerY = (y + 0.05 + sin(simulationTicks * 5) * 0.015) * tileSize - camera.y;
        var centerZ = tileSize * 0.5;
        var cosine = cos(state.yaw);
        var sine = sin(state.yaw);
        var spread = 12 + 65 * state.openness;
        var point = function(across, height, depth) {
            return [centerX + across * cosine - depth * sine, centerY + height,
                centerZ + across * sine + depth * cosine];
        };
        var halfDepth = tileSize * 0.27;
        var pageWidth = tileSize * 0.33;
        var outerX = pageWidth * sin(spread);
        var outerY = -pageWidth * cos(spread);
        this.modelLightStyle = lightStyleAt(x, y);
        for (var side = -1; side <= 1; side += 2) {
            this.addClearFace(texture, [point(0, 0, -halfDepth), point(side * outerX, outerY, -halfDepth),
                point(side * outerX, outerY, halfDepth), point(0, 0, halfDepth)], 255, [0, 0, 10 / 64, 10 / 32]);
            this.addClearFace(texture, [point(0, -0.005 * tileSize, -halfDepth * 0.9),
                point(side * outerX * 0.9, outerY - 0.005 * tileSize, -halfDepth * 0.9),
                point(side * outerX * 0.9, outerY - 0.005 * tileSize, halfDepth * 0.9),
                point(0, -0.005 * tileSize, halfDepth * 0.9)], 255, [1 / 64, 10 / 32, 6 / 64, 19 / 32]);
        }
        if (state.openness > 0.1) {
            var turn = sin(simulationTicks * 4) * 45;
            var pageX = pageWidth * sin(turn);
            var pageY = -pageWidth * cos(turn);
            this.addClearFace(texture, [point(0, -0.005 * tileSize, -halfDepth * 0.9),
                point(pageX, pageY, -halfDepth * 0.9), point(pageX, pageY, halfDepth * 0.9),
                point(0, -0.005 * tileSize, halfDepth * 0.9)], 255, [1 / 64, 10 / 32, 6 / 64, 19 / 32]);
        }
        this.modelLightStyle = null;
    };

    WorldRenderer.prototype.drawAnvilModel = function(id, gx, gy, style, view) {
        var side = textures.anvil;
        var top = textures[blockTypes[id].topTexture];
        if (!side || !top) {
            requestTexture("anvil");
            requestTexture(blockTypes[id].topTexture);
            return;
        }
        var parts = [[2 / 16, 12 / 16, 14 / 16, 1, 2 / 16, 14 / 16],
            [3 / 16, 11 / 16, 13 / 16, 12 / 16, 4 / 16, 12 / 16],
            [4 / 16, 6 / 16, 12 / 16, 11 / 16, 6 / 16, 10 / 16],
            [0, 0, 1, 6 / 16, 3 / 16, 13 / 16]];
        for (var i = 0; i < parts.length; i++) {
            var part = parts[i];
            var left = gx + part[0] * tileSize;
            var right = gx + part[2] * tileSize;
            var upper = gy + part[1] * tileSize;
            var lower = gy + part[3] * tileSize;
            var front = part[4] * tileSize;
            var back = part[5] * tileSize;
            this.drawQuad(side, [[left,upper,front],[right,upper,front],[right,lower,front],[left,lower,front]],
                faceLightShade(style, 255), [part[0], part[1], part[2], part[3]]);
            if (right < view.x) {
                this.drawQuad(side, [[right,upper,front],[right,upper,back],[right,lower,back],[right,lower,front]],
                    faceLightShade(style, 184), [part[4], part[1], part[5], part[3]]);
            } else if (left > view.x) {
                this.drawQuad(side, [[left,upper,back],[left,upper,front],[left,lower,front],[left,lower,back]],
                    faceLightShade(style, 184), [part[4], part[1], part[5], part[3]]);
            }
            if (upper > view.y) {
                this.drawQuad(i === parts.length - 1 ? top : side,
                    [[left,upper,back],[right,upper,back],[right,upper,front],[left,upper,front]], faceLightShade(style, 231));
            }
        }
    };

    WorldRenderer.prototype.drawChest = function(x, y, view) {
        var chest = chestAt(x, y);
        if (!chest) {
            return;
        }
        var textureName = chest.partner ? (chest.partner > 0 ? "chest_right" : "chest_left") : "chest_normal";
        var texture = textures[textureName];
        if (!texture) {
            requestTexture(textureName);
            return;
        }
        var renderer = this;
        var left = (x + (chest.partner < 0 ? 0 : 1 / 16)) * tileSize - camera.x;
        var right = (x + (chest.partner > 0 ? 1 : 15 / 16)) * tileSize - camera.x;
        var baseTop = (y + 7 / 16) * tileSize - camera.y;
        var bottom = (y + 1) * tileSize - camera.y;
        var front = tileSize / 16;
        var back = tileSize * 15 / 16;
        var faceWidth = chest.partner ? 15 : 14;
        var light = lightStyleAt(x, y);
        var hingeY = baseTop;
        var hingeZ = back;
        var progress = chest.lid || 0;
        var angle = 90 * (1 - (1 - progress) * (1 - progress) * (1 - progress));
        var rotatePoint = function(point) {
            var dy = point[1] - hingeY;
            var dz = point[2] - hingeZ;
            return [point[0], hingeY + dy * cos(angle) + dz * sin(angle),
                hingeZ - dy * sin(angle) + dz * cos(angle)];
        };
        var face = function(points, u, v, w, h, shade, moving) {
            if (moving) {
                for (var i = 0; i < points.length; i++) {
                    points[i] = rotatePoint(points[i]);
                }
            }
            renderer.drawQuad(texture, points, faceLightShade(light, shade), [u / 64, v / 64, (u + w) / 64, (v + h) / 64]);
        };
        var cube = function(y0, y1, atlasY, moving) {
            var height = moving ? 5 : 10;
            face([[left,y0,front],[right,y0,front],[right,y1,front],[left,y1,front]], 14, atlasY + 14, faceWidth, height, 255, moving);
            if (right < view.x && chest.partner <= 0) {
                face([[right,y0,front],[right,y0,back],[right,y1,back],[right,y1,front]], 14 + faceWidth, atlasY + 14, 14, height, 185, moving);
            } else if (left > view.x && chest.partner >= 0) {
                face([[left,y0,back],[left,y0,front],[left,y1,front],[left,y1,back]], 0, atlasY + 14, 14, height, 185, moving);
            }
            face([[left,y0,back],[right,y0,back],[right,y0,front],[left,y0,front]], 14 + faceWidth, atlasY, faceWidth, 14, 231, moving);
            if (moving && progress > 0) {
                face([[left,y1,front],[right,y1,front],[right,y1,back],[left,y1,back]], 14, atlasY, faceWidth, 14, 170, true);
            }
        };
        cube(baseTop, bottom, 19, false);
        if (progress > 0) {
            var inside = bottom - tileSize / 16;
            face([[left,inside,back],[right,inside,back],[right,inside,front],[left,inside,front]],
                14, 0, faceWidth, 14, 150, false);
        }
        cube((y + 2 / 16) * tileSize - camera.y, baseTop, 0, true);
        var latchLeft = chest.partner > 0 ? right - tileSize / 16 : chest.partner < 0 ? left : (left + right) / 2 - tileSize / 16;
        var latchRight = chest.partner ? latchLeft + tileSize / 16 : latchLeft + tileSize * 2 / 16;
        var latchTop = (y + 5 / 16) * tileSize - camera.y;
        var latchBottom = (y + 9 / 16) * tileSize - camera.y;
        face([[latchLeft,latchTop,0],[latchRight,latchTop,0],[latchRight,latchBottom,0],[latchLeft,latchBottom,0]],
            chest.partner < 0 ? 2 : 1, 1, chest.partner ? 1 : 2, 4, 255, true);
        if (!chest.partner || chest.partner > 0) {
            face([[latchLeft,latchTop,front],[latchLeft,latchTop,0],[latchLeft,latchBottom,0],[latchLeft,latchBottom,front]],
                0, 1, 1, 4, 185, true);
        }
        if (!chest.partner || chest.partner < 0) {
            face([[latchRight,latchTop,0],[latchRight,latchTop,front],[latchRight,latchBottom,front],[latchRight,latchBottom,0]],
                3, 1, 1, 4, 185, true);
        }
        face([[latchLeft,latchTop,front],[latchRight,latchTop,front],[latchRight,latchTop,0],[latchLeft,latchTop,0]],
            chest.partner < 0 ? 2 : 1, 0, chest.partner ? 1 : 2, 1, 230, true);
    };

    WorldRenderer.prototype.drawBed = function(id, x, y, view) {
        var type = blockTypes[id];
        var topTexture = textures[type.topTexture];
        var sideTexture = textures[type.texture];
        var legTexture = textures.oak_planks;
        if (!topTexture || !sideTexture || !legTexture) {
            requestTexture(type.topTexture);
            requestTexture(type.texture);
            requestTexture("oak_planks");
            return;
        }
        var left = x * tileSize - camera.x;
        var right = left + tileSize;
        var top = (y + 7 / 16) * tileSize - camera.y;
        var underside = (y + 13 / 16) * tileSize - camera.y;
        var bottom = (y + 1) * tileSize - camera.y;
        var z = tileSize;
        var light = lightStyleAt(x, y);
        var state = blockStates[blockKey(x, y)];
        var direction = state && state.bedOffset || 1;
        var headOnRight = type.bedHead ? direction > 0 : direction < 0;
        var topUv = headOnRight ? [1, 1, 1, 0, 0, 0, 0, 1] : [0, 0, 0, 1, 1, 1, 1, 0];
        var sideUv = headOnRight ? [1, 0, 0, 1] : [0, 0, 1, 1];
        this.drawQuad(sideTexture, [[left,top,0], [right,top,0], [right,underside,0], [left,underside,0]],
            faceLightShade(light, 255), sideUv);
        if (top > view.y) {
            this.drawQuad(topTexture, [[left,top,z], [right,top,z], [right,top,0], [left,top,0]],
                faceLightShade(light, 231), topUv);
        }
        var outerRight = direction < 0;
        var outerX = outerRight ? right : left;
        if (outerRight && right < view.x || !outerRight && left > view.x) {
            this.drawQuad(sideTexture, [[outerX,top,0], [outerX,top,z], [outerX,underside,z], [outerX,underside,0]],
                faceLightShade(light, 185), sideUv);
        }
        var legLeft = outerRight ? right - 3 / 16 * tileSize : left;
        var legRight = outerRight ? right : left + 3 / 16 * tileSize;
        for (var legIndex = 0; legIndex < 2; legIndex++) {
            var front = legIndex === 0 ? 0 : 13 / 16 * z;
            var back = front + 3 / 16 * z;
            this.drawQuad(legTexture, [[legLeft,underside,front], [legRight,underside,front],
                [legRight,bottom,front], [legLeft,bottom,front]], faceLightShade(light, 210), [0, 0, 3 / 16, 3 / 16]);
            if (legRight < view.x) {
                this.drawQuad(legTexture, [[legRight,underside,front], [legRight,underside,back],
                    [legRight,bottom,back], [legRight,bottom,front]], faceLightShade(light, 180), [0, 0, 3 / 16, 3 / 16]);
            } else if (legLeft > view.x) {
                this.drawQuad(legTexture, [[legLeft,underside,back], [legLeft,underside,front],
                    [legLeft,bottom,front], [legLeft,bottom,back]], faceLightShade(light, 180), [0, 0, 3 / 16, 3 / 16]);
            }
        }
    };

    WorldRenderer.prototype.drawShapedBlock = function(id, x, y, view) {
        var type = blockTypes[id];
        var texture = textures[type.texture];
        if (!texture) {
            requestTexture(type.texture);
            return;
        }
        var shapes = type.farmland ? [[0, 1 / 16, 1, 1]] :
            type.snowLayers ? [[0, 1 - type.snowLayers / 8, 1, 1]] : blockShapes(x, y);
        if (type.fence) {
            shapes = [[0.375, 0, 0.625, 1]];
            for (var fenceSide = -1; fenceSide <= 1; fenceSide += 2) {
                var neighbor = blockTypes[blockAt(x + fenceSide, y)];
                if (neighbor.fence || neighbor.fenceGate || neighbor.solid && !neighbor.shapes) {
                    var start = fenceSide < 0 ? 0 : 0.625;
                    var end = fenceSide < 0 ? 0.375 : 1;
                    shapes.push([start, 0.25, end, 0.4375], [start, 0.625, end, 0.8125]);
                }
            }
        } else if (type.fenceGate) {
            var gateState = blockStates[blockKey(x, y)];
            shapes = gateState && gateState.open ? [[0, 0.125, 0.125, 1], [0.875, 0.125, 1, 1]] :
                [[0, 0.125, 0.125, 1], [0.875, 0.125, 1, 1], [0.125, 0.25, 0.875, 0.4375], [0.125, 0.625, 0.875, 0.8125]];
        }
        var gx = x * tileSize - camera.x;
        var gy = y * tileSize - camera.y;
        var frontZ = type.fence || type.fenceGate ? tileSize * 0.375 : 0;
        var z = type.fence || type.fenceGate ? tileSize * 0.625 : tileSize;
        var topName = type.topTexture || type.texture;
        var topTexture = textures[topName] || texture;
        if (!textures[topName]) {
            requestTexture(topName);
        }
        var bottomTexture = textures[type.bottomTexture || type.texture] || texture;
        var sideTexture = textures[type.sideTexture || type.texture] || texture;
        var covered = function(box, index, side) {
            var outer = side === 0 ? box[0] === 0 : side === 1 ? box[2] === 1 :
                side === 2 ? box[1] === 0 : box[3] === 1;
            var dx = side === 0 ? -1 : side === 1 ? 1 : 0;
            var dy = side === 2 ? -1 : side === 3 ? 1 : 0;
            var candidates = shapes;
            if (outer) {
                if (occludesBlockFace(x + dx, y + dy)) {
                    return true;
                }
                var neighborId = blockAt(x + dx, y + dy);
                var neighborType = blockTypes[neighborId];
                if (!neighborType || neighborType.glass || neighborType.leaves ||
                        !(neighborType.slab || neighborType.stair || neighborType.snowLayers || neighborType.farmland)) {
                    return false;
                }
                candidates = neighborType.farmland ? [[0, 1 / 16, 1, 1]] :
                    neighborType.snowLayers ? [[0, 1 - neighborType.snowLayers / 8, 1, 1]] :
                    blockShapes(x + dx, y + dy);
            }
            for (var j = 0; j < candidates.length; j++) {
                if (!outer && j === index) {
                    continue;
                }
                var other = candidates[j];
                var touching = side === 0 ? (outer ? other[2] === 1 : other[2] === box[0]) :
                    side === 1 ? (outer ? other[0] === 0 : other[0] === box[2]) :
                    side === 2 ? (outer ? other[3] === 1 : other[3] === box[1]) :
                    (outer ? other[1] === 0 : other[1] === box[3]);
                var spans = side < 2 ? other[1] <= box[1] && other[3] >= box[3] :
                    other[0] <= box[0] && other[2] >= box[2];
                if (touching && spans) {
                    return true;
                }
            }
            return false;
        };
        for (var i = 0; i < shapes.length; i++) {
            var box = shapes[i];
            var left = gx + box[0] * tileSize;
            var right = gx + box[2] * tileSize;
            var top = gy + box[1] * tileSize;
            var bottom = gy + box[3] * tileSize;
            this.drawQuad(texture, [[left,top,frontZ],[right,top,frontZ],[right,bottom,frontZ],[left,bottom,frontZ]], faceLightShade(lightStyleAt(x, y), 255), box);
            var sideUV = [0, box[1], 1, box[3]];
            if (right < view.x && !covered(box, i, 1)) {
                this.drawQuad(sideTexture, [[right,top,frontZ],[right,top,z],[right,bottom,z],[right,bottom,frontZ]], faceLightShade(box[2] === 1 ? exposedFaceLight(x + 1, y) : lightStyleAt(x, y), 184), sideUV);
            } else if (left > view.x && !covered(box, i, 0)) {
                this.drawQuad(sideTexture, [[left,top,z],[left,top,frontZ],[left,bottom,frontZ],[left,bottom,z]], faceLightShade(box[0] === 0 ? exposedFaceLight(x - 1, y) : lightStyleAt(x, y), 184), sideUV);
            }
            var capUV = [box[0], 0, box[2], 1];
            if (top > view.y && !covered(box, i, 2)) {
                this.drawQuad(topTexture, [[left,top,z],[right,top,z],[right,top,frontZ],[left,top,frontZ]], faceLightShade(box[1] === 0 ? exposedFaceLight(x, y - 1) : lightStyleAt(x, y), 231), capUV);
            } else if (bottom < view.y && !covered(box, i, 3)) {
                this.drawQuad(bottomTexture, [[left,bottom,frontZ],[right,bottom,frontZ],[right,bottom,z],[left,bottom,z]], faceLightShade(box[3] === 1 ? exposedFaceLight(x, y + 1) : lightStyleAt(x, y), 151), capUV);
            }
        }
    };

    WorldRenderer.prototype.actorQuad = function(texture, origin, across, down, w, h, scale, shade) {
        if (!texture) {
            return;
        }
        var actor = this.actor;
        var point = function(u, v) {
            var x = (origin[0] + (u * across[0] + v * down[0]) * scale) * actor.unit;
            var y = (origin[1] + (u * across[1] + v * down[1]) * scale) * actor.unit;
            return [actor.x + x * actor.cosine - y * actor.sine,
                actor.y + x * actor.sine + y * actor.cosine,
                tileSize * 0.54 - (origin[2] + (u * (across[2] || 0) + v * (down[2] || 0)) * scale) * actor.unit];
        };
        this.addClearFace(texture, [point(0,0),point(w,0),point(w,h),point(0,h)], shade === undefined ? 255 : shade);
    };

    WorldRenderer.prototype.itemModel = function(type, texture, itemPosition) {
        var block = type.block !== undefined ? blockTypes[type.block] : null;
        var cube = block && block.solid && !block.plant && !block.depthModel && !block.door &&
            !block.stair && !block.slab && !block.snowLayers && !block.bed && !block.fence && !block.fenceGate;
        var thickness = cube || block && block.heavyCore ? 1 : 1 / 16;
        var emitItemFace = function(renderer, image, coordinates, shade, uv) {
            var points = [];
            for (var i = 0; i < coordinates.length; i++) {
                points.push(itemPosition(coordinates[i][0], coordinates[i][1], coordinates[i][2] * thickness));
            }
            renderer.addClearFace(image, points, shade, uv);
        };
        if (block && block.chest) {
            var atlas = textures.chest_normal;
            if (!atlas) {
                requestTexture("chest_normal");
                return;
            }
            var chestBox = function(renderer, y0, y1, atlasY, height) {
                var x0 = 1 / 16;
                var x1 = 15 / 16;
                var z0 = -7 / 16;
                var z1 = 7 / 16;
                emitItemFace(renderer, atlas, [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]], 255, [14 / 64, (atlasY + 14) / 64, 28 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1]], 220, [42 / 64, (atlasY + 14) / 64, 56 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]], 185, [0, (atlasY + 14) / 64, 14 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]], 185, [28 / 64, (atlasY + 14) / 64, 42 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0]], 230, [28 / 64, atlasY / 64, 42 / 64, (atlasY + 14) / 64]);
                emitItemFace(renderer, atlas, [[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]], 160, [14 / 64, atlasY / 64, 28 / 64, (atlasY + 14) / 64]);
            };
            chestBox(this, 7 / 16, 1, 19, 10);
            chestBox(this, 2 / 16, 7 / 16, 0, 5);
            emitItemFace(this, atlas, [[7 / 16,5 / 16,-0.5],[9 / 16,5 / 16,-0.5],[9 / 16,9 / 16,-0.5],[7 / 16,9 / 16,-0.5]], 255, [1 / 64, 1 / 64, 3 / 64, 5 / 64]);
            return;
        }
        if (block && block.heavyCore) {
            var sideUv = [0, 0.5, 0.5, 1];
            emitItemFace(this, texture, [[0.25,0.25,-0.25],[0.75,0.25,-0.25],[0.75,0.75,-0.25],[0.25,0.75,-0.25]], 255, sideUv);
            emitItemFace(this, texture, [[0.75,0.25,0.25],[0.25,0.25,0.25],[0.25,0.75,0.25],[0.75,0.75,0.25]], 255, sideUv);
            emitItemFace(this, texture, [[0.25,0.25,0.25],[0.25,0.25,-0.25],[0.25,0.75,-0.25],[0.25,0.75,0.25]], 185, sideUv);
            emitItemFace(this, texture, [[0.75,0.25,-0.25],[0.75,0.25,0.25],[0.75,0.75,0.25],[0.75,0.75,-0.25]], 185, sideUv);
            emitItemFace(this, texture, [[0.25,0.25,0.25],[0.75,0.25,0.25],[0.75,0.25,-0.25],[0.25,0.25,-0.25]], 230, [0, 0, 0.5, 0.5]);
            emitItemFace(this, texture, [[0.25,0.75,-0.25],[0.75,0.75,-0.25],[0.75,0.75,0.25],[0.25,0.75,0.25]], 160, [0.5, 0, 1, 0.5]);
            return;
        }
        emitItemFace(this, texture, [[0,0,-0.5],[1,0,-0.5],[1,1,-0.5],[0,1,-0.5]], 255);
        emitItemFace(this, texture, [[1,0,0.5],[0,0,0.5],[0,1,0.5],[1,1,0.5]], 255, [1, 0, 0, 1]);
        if (cube) {
            var side = block.leaves ? texture : textures[block.sideTexture || block.texture] || texture;
            var top = block.leaves ? texture : textures[block.topTexture || block.texture] || side;
            var bottom = block.leaves ? texture : textures[block.bottomTexture || block.texture] || side;
            emitItemFace(this, side, [[0,0,0.5],[0,0,-0.5],[0,1,-0.5],[0,1,0.5]], 185);
            emitItemFace(this, side, [[1,0,-0.5],[1,0,0.5],[1,1,0.5],[1,1,-0.5]], 185);
            emitItemFace(this, top, [[0,0,0.5],[1,0,0.5],[1,0,-0.5],[0,0,-0.5]], 230);
            emitItemFace(this, bottom, [[0,1,-0.5],[1,1,-0.5],[1,1,0.5],[0,1,0.5]], 160);
            return;
        }
        var definition = textureDefinitions[type.texture];
        if (!definition) {
            return;
        }
        var width = definition.width || 16;
        var height = definition.height || 16;
        var opaque = function(x, y) {
            if (x < 0 || y < 0 || x >= width || y >= height) {
                return false;
            }
            var pixel = texturePixel(definition, x, y);
            return !!(pixel && pixel[3] > 0);
        };
        for (var y = 0; y < height; y++) {
            for (var x = 0; x < width; x++) {
                if (!opaque(x, y)) {
                    continue;
                }
                var x0 = x / width, x1 = (x + 1) / width;
                var y0 = y / height, y1 = (y + 1) / height;
                var u = (x + 0.5) / width, v = (y + 0.5) / height;
                var uv = [u, v, u, v];
                if (!opaque(x - 1, y)) {
                    emitItemFace(this, texture, [[x0,y0,0.5],[x0,y0,-0.5],[x0,y1,-0.5],[x0,y1,0.5]], 190, uv);
                }
                if (!opaque(x + 1, y)) {
                    emitItemFace(this, texture, [[x1,y0,-0.5],[x1,y0,0.5],[x1,y1,0.5],[x1,y1,-0.5]], 190, uv);
                }
                if (!opaque(x, y - 1)) {
                    emitItemFace(this, texture, [[x0,y0,0.5],[x1,y0,0.5],[x1,y0,-0.5],[x0,y0,-0.5]], 230, uv);
                }
                if (!opaque(x, y + 1)) {
                    emitItemFace(this, texture, [[x0,y1,-0.5],[x1,y1,-0.5],[x1,y1,0.5],[x0,y1,0.5]], 165, uv);
                }
            }
        }
    };

    WorldRenderer.prototype.heldItemModel = function(type, texture, origin, across, down, size, scale) {
        var actor = this.actor;
        var ax = across[0], ay = across[1], az = across[2] || 0;
        var dx = down[0], dy = down[1], dz = down[2] || 0;
        var nx = ay * dz - az * dy;
        var ny = az * dx - ax * dz;
        var nz = ax * dy - ay * dx;
        var itemPosition = function(u, v, depth) {
            var x = (origin[0] + size * scale * (u * ax + v * dx + depth * nx)) * actor.unit;
            var y = (origin[1] + size * scale * (u * ay + v * dy + depth * ny)) * actor.unit;
            var z = origin[2] + size * scale * (u * az + v * dz + depth * nz);
            return [actor.x + x * actor.cosine - y * actor.sine,
                actor.y + x * actor.sine + y * actor.cosine, tileSize * 0.54 - z * actor.unit];
        };
        this.itemModel(type, texture, itemPosition);
    };

    var windModelTexture = null;
    var windModelCanvas = null;
    var windModelRow = 0;
    var prepareWindModelTexture = function() {
        var definition = textureDefinitions.wind_charge_entity;
        if (windModelTexture || !definition) {
            return;
        }
        if (!windModelCanvas) {
            windModelCanvas = createGraphics(64, 32, P2D);
            windModelCanvas.noSmooth();
            windModelCanvas.background(0, 0, 0, 0);
            windModelCanvas.noStroke();
        }
        var stop = min(32, windModelRow + 4);
        while (windModelRow < stop) {
            for (var x = 0; x < 64; x++) {
                var pixel = texturePixel(definition, x, windModelRow);
                if (pixel && pixel[3] > 0) {
                    windModelCanvas.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    windModelCanvas.rect(x, windModelRow, 1, 1);
                }
            }
            windModelRow++;
        }
        if (windModelRow >= 32) {
            windModelTexture = windModelCanvas.get();
            windModelCanvas = null;
        }
    };
    WorldRenderer.prototype.windChargeModel = function(x, y, age) {
        prepareWindModelTexture();
        if (!windModelTexture) {
            this.billboard(textures.wind_charge, x, y, tileSize * 0.5,
                tileSize * 0.7, tileSize * 0.7, 255, true);
            return;
        }
        var size = tileSize * 0.65;
        var angle = age * 18;
        var c = cos(angle);
        var n = sin(angle);
        var centerZ = tileSize * 0.5;
        var windVertex = function(dx, dy, dz) {
            return [x + (dx * c - dz * n) * size,
                y + dy * size, centerZ + (dx * n + dz * c) * size];
        };
        var corners = [windVertex(-0.5,-0.5,-0.5), windVertex(0.5,-0.5,-0.5),
            windVertex(0.5,0.5,-0.5), windVertex(-0.5,0.5,-0.5),
            windVertex(-0.5,-0.5,0.5), windVertex(0.5,-0.5,0.5),
            windVertex(0.5,0.5,0.5), windVertex(-0.5,0.5,0.5)];
        this.addClearFace(windModelTexture, [corners[0], corners[1], corners[2], corners[3]], 255,
            [0, 8 / 32, 16 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[5], corners[4], corners[7], corners[6]], 255,
            [32 / 64, 8 / 32, 48 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[4], corners[0], corners[3], corners[7]], 255,
            [48 / 64, 8 / 32, 1, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[1], corners[5], corners[6], corners[2]], 255,
            [16 / 64, 8 / 32, 32 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[4], corners[5], corners[1], corners[0]], 255,
            [0, 8 / 32, 16 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[3], corners[2], corners[6], corners[7]], 255,
            [32 / 64, 8 / 32, 48 / 64, 24 / 32]);
    };

    var arrowModelTexture = null;
    var arrowModelCanvas = null;
    var arrowModelRow = 0;
    var prepareArrowModelTexture = function() {
        var definition = textureDefinitions.arrow_entity;
        if (arrowModelTexture || !definition) {
            return;
        }
        if (!arrowModelCanvas) {
            arrowModelCanvas = createGraphics(32, 32, P2D);
            arrowModelCanvas.noSmooth();
            arrowModelCanvas.background(0, 0, 0, 0);
            arrowModelCanvas.noStroke();
        }
        var stop = min(32, arrowModelRow + 4);
        while (arrowModelRow < stop) {
            for (var x = 0; x < 32; x++) {
                var pixel = texturePixel(definition, x, arrowModelRow);
                if (pixel && pixel[3] > 0) {
                    arrowModelCanvas.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    arrowModelCanvas.rect(x, arrowModelRow, 1, 1);
                }
            }
            arrowModelRow++;
        }
        if (arrowModelRow >= 32) {
            arrowModelTexture = arrowModelCanvas.get();
            arrowModelCanvas = null;
        }
    };
    WorldRenderer.prototype.arrowModel = function(x, y, z, angle, size, direction) {
        prepareArrowModelTexture();
        if (!arrowModelTexture) {
            return;
        }
        var fx = direction ? direction[0] : cos(angle);
        var fy = direction ? direction[1] : sin(angle);
        var fz = direction ? direction[2] : 0;
        var length = max(0.00001, sqrt(fx * fx + fy * fy + fz * fz));
        fx /= length;
        fy /= length;
        fz /= length;
        var planeLength = sqrt(fx * fx + fy * fy);
        var px = planeLength > 0.00001 ? -fy / planeLength : 1;
        var py = planeLength > 0.00001 ? fx / planeLength : 0;
        var qx = -fz * py;
        var qy = fz * px;
        var qz = fx * py - fy * px;
        var backX = x - fx * size * 0.5;
        var backY = y - fy * size * 0.5;
        var backZ = z - fz * size * 0.5;
        var tipX = x + fx * size * 0.5;
        var tipY = y + fy * size * 0.5;
        var tipZ = z + fz * size * 0.5;
        var half = size * 0.125;
        var uv = [0, 0, 0.5, 5 / 32];
        this.addClearFace(arrowModelTexture, [[backX - px * half, backY - py * half, backZ],
            [tipX - px * half, tipY - py * half, tipZ], [tipX + px * half, tipY + py * half, tipZ],
            [backX + px * half, backY + py * half, backZ]], 255, uv);
        this.addClearFace(arrowModelTexture, [[backX - qx * half, backY - qy * half, backZ - qz * half],
            [tipX - qx * half, tipY - qy * half, tipZ - qz * half],
            [tipX + qx * half, tipY + qy * half, tipZ + qz * half],
            [backX + qx * half, backY + qy * half, backZ + qz * half]], 230, uv);
    };
    WorldRenderer.prototype.drawEmbeddedArrows = function(entity, part) {
        var actor = this.actor;
        var arrows = entity.embeddedArrows;
        for (var i = arrows.length - 1; i >= 0; i--) {
            var arrow = arrows[i];
            if (arrow.until <= simulationTicks) {
                arrows.splice(i, 1);
                continue;
            }
            if ((arrow.part || "body") !== part.base) {
                continue;
            }
            var anchor = playerPoint(part.center, part.axes, (arrow.localX || 0) * part.w,
                (arrow.localY || 0) * part.h, part.d * 0.35);
            var localX = anchor[0] * actor.unit;
            var localY = anchor[1] * actor.unit;
            var x = actor.x + localX * actor.cosine - localY * actor.sine;
            var y = actor.y + localX * actor.sine + localY * actor.cosine;
            var z = tileSize * 0.54 - anchor[2] * actor.unit;
            var size = tileSize * 0.8;
            var localDirectionX = arrow.directionX === undefined ? cos(arrow.angle) : arrow.directionX;
            var localDirectionY = arrow.directionY === undefined ? sin(arrow.angle) : arrow.directionY;
            var localDirectionZ = arrow.directionZ || 0;
            var directionX = part.axes[0][0] * localDirectionX + part.axes[1][0] * localDirectionY +
                part.axes[2][0] * localDirectionZ;
            var directionY = part.axes[0][1] * localDirectionX + part.axes[1][1] * localDirectionY +
                part.axes[2][1] * localDirectionZ;
            var directionZ = part.axes[0][2] * localDirectionX + part.axes[1][2] * localDirectionY +
                part.axes[2][2] * localDirectionZ;
            var worldDirection = [directionX * actor.cosine - directionY * actor.sine,
                directionX * actor.sine + directionY * actor.cosine, -directionZ];
            this.arrowModel(x - worldDirection[0] * size * 0.32,
                y - worldDirection[1] * size * 0.32, z - worldDirection[2] * size * 0.32,
                arrow.angle, size, worldDirection);
        }
    };

    WorldRenderer.prototype.droppedItemModel = function(item, x, y, alpha) {
        var type = itemTypes[item.id];
        var texture = enchantedTexture(itemTexture(type), item);
        if (!texture) {
            requestTexture(type.texture);
            return;
        }
        var tick = item.age + alpha;
        var angle = tick * 6 + item.spinOffset;
        var c = cos(angle), s = sin(angle);
        var size = tileSize * 0.5;
        if (item.collecting) {
            size *= 1 - 0.3 * min(1, item.collectTicks / 3);
        }
        var centerX = x + item.w / 2;
        var centerY = y + item.h - tileSize * 0.36 + sin(tick * 9 + item.spinOffset) * tileSize * 0.07;
        var copies = item.count > 48 ? 5 : item.count > 32 ? 4 : item.count > 16 ? 3 : item.count > 1 ? 2 : 1;
        var offset = 0;
        var itemPosition = function(u, v, depth) {
            var localX = (u - 0.5) * size;
            var localZ = depth * size + offset;
            return [centerX + localX * c + localZ * s, centerY + (v - 0.5) * size,
                tileSize * 0.5 - localX * s + localZ * c];
        };
        for (var copy = 0; copy < copies; copy++) {
            offset = (copy - (copies - 1) / 2) * size * 0.17;
            this.itemModel(type, texture, itemPosition);
        }
    };

    WorldRenderer.prototype.billboard = function(texture, x, y, z, width, height, shade, lit, opacity, uv) {
        if (!texture || width <= 0 || height <= 0 || opacity !== undefined && opacity <= 0) {
            return;
        }
        var transparent = opacity !== undefined && opacity < 0.99;
        if (transparent && texture.width && texture.height && texture.sourceImg) {
            var alphaStep = constrain(round(opacity * 15), 1, 15);
            var fades = texture.worldFades || (texture.worldFades = {});
            if (!fades[alphaStep]) {
                var graphic = createGraphics(texture.width, texture.height, P2D);
                graphic.background(0, 0, 0, 0);
                var context = graphic.externals.context;
                context.globalAlpha = alphaStep / 15;
                context.drawImage(texture.sourceImg, 0, 0, texture.width, texture.height);
                context.globalAlpha = 1;
                fades[alphaStep] = graphic.get();
            }
            texture = fades[alphaStep];
        }
        var style = lit ? lightStyleAt(floor((x + camera.x) / tileSize),
            floor((y + camera.y) / tileSize)) : 15;
        if (lit && Array.isArray(shade)) {
            var colorLight = faceLightShade(style, 255);
            shade = [shade[0] * colorLight[0] / 255, shade[1] * colorLight[1] / 255,
                shade[2] * colorLight[2] / 255];
        }
        if (transparent) {
            this.modelLightStyle = style;
        } else {
            this.cutoutPass = true;
            this.itemLightStyle = style;
        }
        this.addClearFace(texture, [[x - width / 2,y - height / 2,z],[x + width / 2,y - height / 2,z],
            [x + width / 2,y + height / 2,z],[x - width / 2,y + height / 2,z]], shade, uv);
        this.cutoutPass = false;
        this.modelLightStyle = null;
    };

    WorldRenderer.prototype.captureCrackFace = function(points, shade) {
        if (!this.crackTexture) {
            return;
        }
        var ax = points[1][0] - points[0][0];
        var ay = points[1][1] - points[0][1];
        var az = points[1][2] - points[0][2];
        var bx = points[2][0] - points[0][0];
        var by = points[2][1] - points[0][1];
        var bz = points[2][2] - points[0][2];
        var nx = abs(ay * bz - az * by);
        var ny = abs(az * bx - ax * bz);
        var nz = abs(ax * by - ay * bx);
        var uv = [];
        var originX = mining.x * tileSize - camera.x;
        var originY = mining.y * tileSize - camera.y;
        for (var i = 0; i < 4; i++) {
            var vertex = points[i];
            if (ny > nx && ny > nz) {
                uv.push((vertex[0] - originX) / tileSize, vertex[2] / tileSize);
            } else if (nx > nz) {
                uv.push(vertex[2] / tileSize, (vertex[1] - originY) / tileSize);
            } else {
                uv.push((vertex[0] - originX) / tileSize, (vertex[1] - originY) / tileSize);
            }
        }
        if (typeof shade === "number" && this.modelLightStyle !== null && this.modelLightStyle !== undefined) {
            shade = faceLightShade(this.modelLightStyle, shade);
        }
        this.crackFaces.push({texture: this.crackTexture, points: points, shade: shade, uv: uv});
    };

    WorldRenderer.prototype.worldParticles = function(alpha) {
        for (var i = 0; i < particles.length; i++) {
            var particle = particles[i];
            var x = particle.previousX + (particle.x - particle.previousX) * alpha - camera.x;
            var y = particle.previousY + (particle.y - particle.previousY) * alpha - camera.y;
            var texture;
            var size;
            var z = tileSize * 0.45;
            var shade = 255;
            if (particle instanceof StatusEffectParticle) {
                z = particle.previousZ + (particle.z - particle.previousZ) * alpha;
                var effectFrame = max(0, 7 - floor((particle.age + alpha) * 8 / particle.lifetime));
                texture = hudAssets.images["effect_particle_" + effectFrame];
                size = particle.size;
                shade = particle.color;
            } else if (particle instanceof Particle) {
                x += particle.w / 2;
                y += particle.h / 2;
                z = constrain(particle.previousZ + (particle.z - particle.previousZ) * alpha, -tileSize * 0.5, tileSize * 2);
                texture = particleTexture(particle.blockId, particle.blockX, particle.blockY, particle.sample, particle.itemTexture);
                size = particle.visualSize;
            } else if (particle instanceof EnchantmentGlyphParticle) {
                z = particle.previousZ + (particle.z - particle.previousZ) * alpha;
                var glyphName = "particle_sga_" + particle.glyph;
                texture = textures[glyphName];
                if (!texture) {
                    requestTexture(glyphName);
                }
                var glyphAge = constrain((particle.age + alpha) / particle.lifetime, 0, 1);
                var glyphBrightness = particle.brightness + (1 - particle.brightness) * glyphAge * glyphAge * glyphAge * glyphAge;
                shade = [230 * glyphBrightness, 230 * glyphBrightness, 255 * glyphBrightness];
                size = particle.size;
            } else if (particle instanceof EffectParticle) {
                var name = particle.kind === "explosion" ? "particle_explosion_" + min(15, floor((particle.age + alpha) * 16 / particle.lifetime)) :
                    particle.kind === "sweep" ? "particle_sweep_" + min(7, floor((particle.age + alpha) * 8 / particle.lifetime)) :
                    particle.kind === "gust" ? "particle_gust_" + min(3, floor(particle.age * 4 / particle.lifetime)) :
                    particle.kind === "poof" || particle.kind === "steam" ?
                    "particle_poof_" + max(0, 7 - floor(particle.age * 8 / particle.lifetime)) :
                    "particle_" + particle.kind;
                if (particle.kind === "steam") {
                    shade = particle.smokeShade;
                }
                texture = textures[name];
                if (!texture) {
                    requestTexture(name);
                }
                size = particle.kind === "sweep" ? particle.size : particle.size * min(1, (particle.age + alpha + 1) / 3);
            } else if (particle instanceof WaterParticle) {
                var frame = min(3, floor((particle.age + alpha) * 4 / particle.lifetime));
                texture = weatherAssets.images[particle.bubble ? "bubble" : "splash_" + frame] || this.whiteTexture;
                size = particle.size;
            }
            if (texture && size) {
                this.billboard(texture, x, y, z, size, size, shade, true, undefined,
                    particle.kind === "sweep" && particle.facing < 0 ? [1, 0, 0, 1] : undefined);
            }
        }
        for (var j = 0; j < torchParticles.length; j++) {
            var torch = torchParticles[j];
            var tx = torch.previousX + (torch.x - torch.previousX) * alpha - camera.x;
            var ty = torch.previousY + (torch.y - torch.previousY) * alpha - camera.y;
            var tz = torch.previousZ + (torch.z - torch.previousZ) * alpha;
            var progress = (torch.age + alpha) / torch.lifetime;
            var torchSize = torch.size * (torch.smoke ? min(1, progress * 32) : 1 - progress * progress * 0.5);
            var textureName = torch.smoke ? "torch_smoke_particle" : "torch_flame_particle";
            if (!textures[textureName]) {
                requestTexture(textureName);
            }
            this.billboard(textures[textureName], tx, ty, tz, torchSize, torchSize, 255, torch.smoke,
                torch.smoke ? 0.745 * (1 - progress * progress) : 1);
        }
    };

    WorldRenderer.prototype.worldWeather = function(bounds, alpha) {
        var intensity = weather.previousIntensity + (weather.intensity - weather.previousIntensity) * alpha;
        if (intensity <= 0.01) {
            return;
        }
        var top = camera.y - tileSize;
        var bottom = camera.y + height / camera.zoom + tileSize;
        var time = simulationTicks + alpha;
        for (var x = bounds.left; x <= bounds.right; x++) {
            if (x < worldMinX || x > worldMaxX) {
                continue;
            }
            var surface = precipitationSurface(x, 0.5) * tileSize;
            var kind = precipitationAt(x, min(worldHeight - 1, max(0, floor(surface / tileSize) - 1)));
            var limit = min(bottom, surface);
            if (kind === "none" || limit <= top) {
                continue;
            }
            if (kind === "rain" && weatherAssets.status === "ready") {
                var rainHeight = tileSize * 4;
                var speed = 3 + generationRandom(x, 0, 91);
                var offset = time * speed * rainHeight / 32 + generationRandom(x, 0, 92) * rainHeight;
                var first = floor((top - offset) / rainHeight) * rainHeight + offset;
                for (var rainY = first; rainY < limit; rainY += rainHeight) {
                    var segmentTop = max(top, rainY);
                    var segmentBottom = min(limit, rainY + rainHeight);
                    var segmentHeight = segmentBottom - segmentTop;
                    if (segmentHeight > 0) {
                        this.billboard(weatherAssets.images.rain, (x + 0.5) * tileSize - camera.x,
                            (segmentTop + segmentBottom) / 2 - camera.y, tileSize * 0.12,
                            tileSize, segmentHeight, 255, false, 180 / 255 * intensity,
                            [0, constrain((segmentTop - rainY) / rainHeight, 0, 1), 1,
                                constrain((segmentBottom - rainY) / rainHeight, 0, 1)]);
                    }
                }
            } else if (kind === "snow") {
                var spacing = tileSize * 2;
                var snowOffset = time * 0.8 + generationRandom(x, 0, 93) * spacing;
                var firstSnow = floor((top - snowOffset) / spacing) * spacing + snowOffset;
                for (var snowY = firstSnow; snowY < limit; snowY += spacing) {
                    var snowX = (x + generationRandom(x, floor(snowY / spacing), 94)) * tileSize - camera.x;
                    this.billboard(this.whiteTexture, snowX, snowY - camera.y, tileSize * 0.12, 2, 2, 255, false);
                }
            }
        }
        if (weatherAssets.status === "ready") {
            for (var i = 0; i < weather.splashes.length; i++) {
                var splash = weather.splashes[i];
                var frame = min(3, floor((splash.age + alpha) / 2));
                this.billboard(weatherAssets.images["splash_" + frame], splash.x - camera.x,
                    splash.y - camera.y - 4, tileSize * 0.1, 8, 8, 255, true);
            }
        }
    };

    WorldRenderer.prototype.drawFire = function(x, y) {
        var flame = entityFireFrame("fire_sprite_0", simulationTicks);
        var alternate = entityFireFrame("fire_sprite_1", simulationTicks);
        if (!flame || !alternate) {
            requestItemBank();
            return;
        }
        var left = x * tileSize - camera.x;
        var top = y * tileSize - camera.y;
        var right = left + tileSize;
        var bottom = top + tileSize;
        var depth = tileSize * 0.12;
        this.cutoutPass = true;
        this.itemLightStyle = 15;
        if (hasFullTopSupport(x, y + 1)) {
            var sideTop = top + tileSize * 0.5;
            this.addClearFace(flame, [[left, sideTop, 0], [right, sideTop, 0],
                [right, bottom, 0], [left, bottom, 0]], 255);
            this.addClearFace(flame, [[right, sideTop, tileSize], [left, sideTop, tileSize],
                [left, bottom, tileSize], [right, bottom, tileSize]], 255);
            this.addClearFace(alternate, [[left, sideTop, tileSize], [left, sideTop, 0],
                [left, bottom, 0], [left, bottom, tileSize]], 255);
            this.addClearFace(alternate, [[right, sideTop, 0], [right, sideTop, tileSize],
                [right, bottom, tileSize], [right, bottom, 0]], 255);
            this.addClearFace(flame, [[left, top, 0], [right, top, tileSize],
                [right, bottom, tileSize], [left, bottom, 0]], 255);
            this.addClearFace(alternate, [[left, top, tileSize], [right, top, 0],
                [right, bottom, 0], [left, bottom, tileSize]], 255);
        } else {
            if (fireFuel(blockAt(x - 1, y))) {
                this.addClearFace(flame, [[left, top, depth], [left + tileSize * 0.45, top, depth],
                    [left + tileSize * 0.45, bottom, depth], [left, bottom, depth]], 255);
            }
            if (fireFuel(blockAt(x + 1, y))) {
                this.addClearFace(alternate, [[right - tileSize * 0.45, top, depth], [right, top, depth],
                    [right, bottom, depth], [right - tileSize * 0.45, bottom, depth]], 255);
            }
            if (fireFuel(blockAt(x, y - 1))) {
                this.addClearFace(flame, [[left, top, depth], [right, top, depth],
                    [right, top + tileSize * 0.55, depth], [left, top + tileSize * 0.55, depth]], 255,
                    [0, 1, 1, 0]);
            }
        }
        this.cutoutPass = false;
    };

    WorldRenderer.prototype.entityFire = function(entity, x, y, height) {
        if (!entity.burnTicks || entity.health <= 0 || waterContact(entity)) {
            return;
        }
        var first = entityFireFrame("fire_sprite_0", simulationTicks);
        var second = entityFireFrame("fire_sprite_1", simulationTicks);
        var size = entity.w * 1.4;
        var center = x + entity.w / 2;
        var layers = ceil(height / (size * 0.45));
        for (var layer = 0; layer < layers; layer++) {
            var texture = layer % 2 === 0 ? first : second;
            if (!texture) {
                continue;
            }
            var halfWidth = size * pow(0.9, layer) / 2;
            var bottom = y + height - layer * size * 0.45;
            var top = bottom - size * 1.4;
            var depth = tileSize * 0.26 - layer * size * 0.03;
            var uv = floor(layer / 2) % 2 === 0 ? [1, 0, 0, 1] : [0, 0, 1, 1];
            this.cutoutPass = true;
            this.itemLightStyle = 15;
            this.addClearFace(texture, [[center - halfWidth, top, depth], [center + halfWidth, top, depth],
                [center + halfWidth, bottom, depth], [center - halfWidth, bottom, depth]], 255, uv);
            this.cutoutPass = false;
        }
    };

    WorldRenderer.prototype.render = function(bounds, view, alpha) {
        this.open();
        diagnosticPhase = "updating tree fading";
        updateTreeFades();
        diagnosticPhase = "preparing 3D frame";
        this.zoom = camera.zoom;
        var w = this.frame.width;
        var h = this.frame.height;
        var focal = view.focal * this.zoom;
        this.shiftX = (view.x * this.zoom - w / 2) / view.focal;
        this.shiftY = (view.y * this.zoom - h / 2) / view.focal;
        var g = this.surface;
        var gl = this.gl;
        g.beginDraw();
        g.camera(w / 2, h / 2, focal, w / 2, h / 2, 0, 0, 1, 0);
        g.frustum(-w / (2 * focal), w / (2 * focal), -h / (2 * focal), h / (2 * focal), 1, focal + 10 * tileSize);
        g.noStroke();
        g.noTint();
        g.textureMode(NORMAL);
        gl.depthMask(true);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        this.clearFaces.length = 0;
        this.cutoutFaces.length = 0;
        this.crackFaces.length = 0;
        this.crackTexture = null;
        if (mining.progress > 0 && blockAt(mining.x, mining.y) === mining.id) {
            var crackName = "destroy_stage_" + min(9, floor(mining.progress * 10));
            this.crackTexture = textures[crackName];
            if (!this.crackTexture) {
                requestTexture(crackName);
            }
        }
        if (!this.waterFallback) {
            var fallback = createGraphics(16, 16, P2D);
            fallback.noStroke();
            fallback.background(0, 0, 0, 0);
            fallback.fill(45, 111, 195, 158);
            fallback.rect(0, 0, 16, 16);
            this.waterFallback = {width: 16, height: 16, sourceImg: fallback.externals.canvas};
            var white = createGraphics(4, 4, P2D);
            white.background(255);
            this.whiteTexture = {width: 4, height: 4, sourceImg: white.externals.canvas};
        }
        diagnosticPhase = "drawing terrain sections";
        for (var chunkX = floor(bounds.left / chunkSize); chunkX <= floor(bounds.right / chunkSize); chunkX++) {
            var chunk = chunks[chunkX];
            if (!chunk) {
                continue;
            }
            for (var row = floor(bounds.top / subchunkSize); row <= floor(bounds.bottom / subchunkSize); row++) {
                var section = chunk.subchunks[row];
                if (section && section.blockCount) {
                    this.drawSection(section, chunkX, row, bounds);
                }
            }
        }
        while (this.sections.length > 48) {
            this.releaseSection(this.sections.shift());
        }
        diagnosticPhase = "drawing block faces";
        for (var y = bounds.top; y <= bounds.bottom; y++) {
            for (var x = bounds.left; x <= bounds.right; x++) {
                var id = blockAt(x, y);
                if (!worldMeshUsesBlock(id)) {
                    continue;
                }
                var type = blockTypes[id];
                this.captureCrack = !!this.crackTexture && x === mining.x && y === mining.y;
                this.modelLightStyle = type.depthModel || type.door || type.plant ? lightStyleAt(x, y) : null;
                if (type.fire) {
                    this.drawFire(x, y);
                } else if (type.depthModel) {
                    this.fixture = true;
                    type.depthModel(x, y, view);
                    this.fixture = false;
                } else if (type.ladder) {
                    this.drawLadder(x, y);
                } else if (type.door) {
                    this.drawDoor(id, x, y, view);
                } else if (type.plant) {
                    this.drawPlant(id, x, y);
                } else if (type.anvil) {
                    this.drawAnvilModel(id, x * tileSize - camera.x, y * tileSize - camera.y, lightStyleAt(x, y), view);
                } else if (type.chest) {
                    this.drawChest(x, y, view);
                } else if (type.bed) {
                    this.drawBed(id, x, y, view);
                } else if (type.slab || type.stair || type.snowLayers || type.farmland || type.fence || type.fenceGate || type.enchantingTable) {
                    this.drawShapedBlock(id, x, y, view);
                    if (type.enchantingTable) {
                        this.drawEnchantingBook(x, y);
                    }
                } else {
                    this.blockFaces(id, x, y, view);
                }
                if (this.captureCrack && worldMeshBlock(id)) {
                    var crackX = x * tileSize - camera.x;
                    var crackY = y * tileSize - camera.y;
                    this.captureCrackFace([[crackX,crackY,0],[crackX + tileSize,crackY,0],
                        [crackX + tileSize,crackY + tileSize,0],[crackX,crackY + tileSize,0]],
                        faceLightShade(lightStyleAt(x, y), 255));
                }
                this.captureCrack = false;
                this.modelLightStyle = null;
            }
        }
        diagnosticPhase = "drawing entities";
        var renderedItemCells = {};
        for (var i = 0; i < entities.length; i++) {
            var mob = entities[i];
            if (mob instanceof ItemEntity) {
                var itemCell = floor((mob.x + mob.w / 2) / tileSize) + "," + floor((mob.y + mob.h / 2) / tileSize);
                var visibleInCell = renderedItemCells[itemCell] || 0;
                if (visibleInCell >= 4) {
                    continue;
                }
                var itemX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var itemY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                if (itemX > -tileSize && itemX < w / this.zoom + tileSize &&
                        itemY > -tileSize && itemY < h / this.zoom + tileSize) {
                    renderedItemCells[itemCell] = visibleInCell + 1;
                    this.cutoutPass = true;
                    this.itemLightStyle = lightStyleAt(floor((mob.x + mob.w / 2) / tileSize),
                        floor((mob.y + mob.h / 2) / tileSize));
                    this.droppedItemModel(mob, itemX, itemY, alpha);
                    this.cutoutPass = false;
                }
                continue;
            }
            if (mob instanceof FallingBlock) {
                var blockX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var blockY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                var blockType = blockTypes[mob.id];
                var blockTexture = textures[blockType.texture];
                var topTexture = mob instanceof PrimedTnt ? textures.tnt_top : blockTexture;
                var bottomTexture = mob instanceof PrimedTnt ? textures.tnt_bottom : blockTexture;
                if (mob instanceof PrimedTnt && floor(mob.fuse / 5) % 2 === 0) {
                    blockTexture = this.whiteTexture;
                    topTexture = this.whiteTexture;
                    bottomTexture = this.whiteTexture;
                }
                if (blockType.anvil) {
                    this.drawAnvilModel(mob.id, blockX, blockY,
                        lightStyleAt(floor((mob.x + mob.w / 2) / tileSize), floor((mob.y + mob.h / 2) / tileSize)), view);
                    continue;
                }
                if (!blockTexture) {
                    requestTexture(blockType.texture);
                } else {
                    var blockRight = blockX + tileSize;
                    var blockBottom = blockY + tileSize;
                    var blockLight = lightStyleAt(floor((mob.x + mob.w / 2) / tileSize),
                        floor((mob.y + mob.h / 2) / tileSize));
                    this.drawQuad(blockTexture, [[blockX,blockY,0],[blockRight,blockY,0],
                        [blockRight,blockBottom,0],[blockX,blockBottom,0]], faceLightShade(blockLight, 255));
                    if (blockRight < view.x) {
                        this.drawQuad(blockTexture, [[blockRight,blockY,0],[blockRight,blockY,tileSize],
                            [blockRight,blockBottom,tileSize],[blockRight,blockBottom,0]], faceLightShade(blockLight, 209));
                    } else if (blockX > view.x) {
                        this.drawQuad(blockTexture, [[blockX,blockY,tileSize],[blockX,blockY,0],
                            [blockX,blockBottom,0],[blockX,blockBottom,tileSize]], faceLightShade(blockLight, 209));
                    }
                    if (blockY > view.y) {
                        this.drawQuad(topTexture || blockTexture, [[blockX,blockY,tileSize],[blockRight,blockY,tileSize],
                            [blockRight,blockY,0],[blockX,blockY,0]], faceLightShade(blockLight, 230));
                    } else if (blockBottom < view.y) {
                        this.drawQuad(bottomTexture || blockTexture, [[blockX,blockBottom,0],[blockRight,blockBottom,0],
                            [blockRight,blockBottom,tileSize],[blockX,blockBottom,tileSize]], faceLightShade(blockLight, 130));
                    }
                }
                continue;
            }
            if (mob instanceof Arrow) {
                var arrowX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var arrowY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                if (arrowX < -tileSize || arrowY < -tileSize ||
                        arrowX > w / this.zoom + tileSize || arrowY > h / this.zoom + tileSize) {
                    continue;
                }
                this.arrowModel(arrowX + mob.w / 2, arrowY + mob.h / 2,
                    tileSize * 0.55, mob.angle, tileSize * 0.7);
                continue;
            }
            if (mob instanceof WindCharge) {
                var windX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var windY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                if (!textures.wind_charge) {
                    requestTexture("wind_charge");
                }
                this.windChargeModel(windX + mob.w / 2, windY + mob.h / 2, mob.age + alpha);
                continue;
            }
            if (mob instanceof Snowball || mob instanceof ExperienceOrb) {
                var entityX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var entityY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                var entityTexture;
                var entitySize;
                if (mob instanceof Snowball) {
                    entityTexture = textures.snowball;
                    entitySize = mob.w * 1.5;
                    if (!entityTexture) {
                        requestTexture("snowball");
                    }
                } else {
                    var pulse = floor((mob.ticks + alpha) / 3) % experienceFrameCount;
                    var orbName = "experience_orb_" + mob.size + "_" + pulse;
                    entityTexture = textures[orbName];
                    entitySize = tileSize * 0.5;
                    if (!entityTexture) {
                        requestTexture(orbName);
                    }
                }
                this.billboard(entityTexture, entityX + mob.w / 2, entityY + mob.h / 2,
                    tileSize * 0.45, entitySize, entitySize, 255, true);
                continue;
            }
            if (!mob.living) {
                continue;
            }
            var ex = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
            var ey = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
            if (ex + mob.w < -tileSize || ex > w / this.zoom + tileSize ||
                    ey + mob.h < -tileSize || ey > h / this.zoom + tileSize) {
                continue;
            }
            var height = mob.previousH + (mob.h - mob.previousH) * alpha;
            var roll = mob.deathTicks ? min(90, (mob.deathTicks + alpha) * 6) * mob.facing : 0;
            var actorX = ex + mob.w / 2;
            var actorY = ey + height;
            if (mob === player && sleepState) {
                var sleepDirection = sleepState.headX > sleepState.footX ? 1 : -1;
                roll = sleepDirection * 90;
                actorX = (sleepState.footX + (sleepDirection < 0 ? 1 : 0)) * tileSize - camera.x;
                actorY = (sleepState.y + 7 / 16) * tileSize - camera.y;
            }
            this.actor = {x: actorX, y: actorY, unit: tileSize * 1.8 / 32 * (mob.baby ? 0.5 : 1),
                cosine: cos(roll), sine: sin(roll), lightStyle: lightStyleAt(
                    floor((mob.x + mob.w / 2) / tileSize), floor((mob.y + mob.h / 2) / tileSize))};
            mob.render(ex, ey, height, alpha);
            this.actor = null;
            this.entityFire(mob, ex, ey, height);
        }
        diagnosticPhase = "drawing particles and weather";
        this.worldParticles(alpha);
        this.worldWeather(bounds, alpha);
        diagnosticPhase = "drawing transparent faces";

        gl.depthMask(true);
        for (var cutoutIndex = 0; cutoutIndex < this.cutoutFaces.length; cutoutIndex++) {
            var cutout = this.cutoutFaces[cutoutIndex];
            this.drawQuad(cutout.texture, cutout.points, cutout.shade, cutout.uv);
        }
        this.clearFaces.sort(function(a, b) {
            return b.depth - a.depth;
        });
        gl.depthMask(false);
        for (var f = 0; f < this.clearFaces.length; f++) {
            var face = this.clearFaces[f];
            this.drawQuad(face.texture, face.points, face.shade, face.uv);
        }
        if (this.crackFaces.length) {
            var previousDepthFunc = gl.getParameter(gl.DEPTH_FUNC);
            var previousOffset = gl.isEnabled(gl.POLYGON_OFFSET_FILL);
            var previousFactor = gl.getParameter(gl.POLYGON_OFFSET_FACTOR);
            var previousUnits = gl.getParameter(gl.POLYGON_OFFSET_UNITS);
            gl.enable(gl.POLYGON_OFFSET_FILL);
            gl.polygonOffset(-1, -2);
            gl.depthFunc(gl.LEQUAL);
            for (var crackIndex = 0; crackIndex < this.crackFaces.length; crackIndex++) {
                var crack = this.crackFaces[crackIndex];
                this.drawQuad(crack.texture, crack.points, crack.shade, crack.uv);
            }
            gl.polygonOffset(previousFactor, previousUnits);
            if (!previousOffset) {
                gl.disable(gl.POLYGON_OFFSET_FILL);
            }
            gl.depthFunc(previousDepthFunc);
        }
        gl.depthMask(true);
        g.endDraw();
        noTint();
        image(this.frame, 0, 0, w / this.zoom, h / this.zoom);
    };

    WorldRenderer.prototype.renderInventoryPlayer = function(preview, modelScale, feetY) {
        var w = this.frame.width;
        var h = this.frame.height;
        var focal = 4096;
        var near = focal - 4 * tileSize;
        var far = focal + 4 * tileSize;
        var g = this.surface;
        var gl = this.gl;
        this.zoom = 1;
        this.shiftX = 0;
        this.shiftY = 0;
        this.clearFaces.length = 0;
        this.cutoutFaces.length = 0;
        this.crackFaces.length = 0;
        this.crackTexture = null;
        this.modelLightStyle = null;
        this.captureCrack = false;
        g.beginDraw();
        g.camera(w / 2, h / 2, focal, w / 2, h / 2, 0, 0, 1, 0);
        g.frustum(-w * near / (2 * focal), w * near / (2 * focal),
            -h * near / (2 * focal), h * near / (2 * focal), near, far);
        g.noStroke();
        g.noTint();
        g.textureMode(NORMAL);
        gl.depthMask(true);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        this.actor = {x: w / 2, y: feetY, unit: tileSize * 1.8 / 32 * modelScale,
            cosine: 1, sine: 0, lightStyle: 15};
        player.render(-player.w / 2, -tileSize * 1.8, tileSize * 1.8, 1, preview, this);
        this.actor = null;
        for (var i = 0; i < this.cutoutFaces.length; i++) {
            var face = this.cutoutFaces[i];
            this.drawQuad(face.texture, face.points, face.shade, face.uv);
        }
        this.clearFaces.sort(function(a, b) {
            return b.depth - a.depth;
        });
        gl.depthMask(false);
        for (var j = 0; j < this.clearFaces.length; j++) {
            var transparent = this.clearFaces[j];
            this.drawQuad(transparent.texture, transparent.points, transparent.shade, transparent.uv);
        }
        gl.depthMask(true);
        g.endDraw();
    };

    var worldRenderer = new WorldRenderer();
    var inventoryPlayerRenderer = new WorldRenderer();

    var updateCameraPosition = function(centerX, centerY, viewportWidth, viewportHeight, mouseOffsetX, mouseOffsetY, elapsed, vx, vy) {
        var limitX = min(tileSize * 0.65, viewportWidth * 0.08);
        var limitY = min(tileSize * 0.9, viewportHeight * 0.08);
        var aimX = mouseOffsetX * tileSize * 0.75;
        var aimY = mouseOffsetY * tileSize * 0.5;
        var leadX = constrain(vx * 2, -limitX, limitX) + aimX;
        var fallingLead = player && !player.onGround && vy > 0 ? 3 : 2;
        var leadY = constrain(vy * fallingLead, -limitY * 1.5, limitY * 1.5) + aimY;
        if (!camera.initialized) {
            camera.followX = centerX;
            camera.followY = centerY;
            camera.lookX = aimX;
            camera.lookY = aimY;
            camera.initialized = true;
        } else if (player.health <= 0) {
            return;
        } else {
            var followBlend = 1 - pow(0.5, elapsed / cameraFollowHalfLife);
            var lookBlend = 1 - pow(0.5, elapsed / cameraLookHalfLife);
            camera.followX += (centerX - camera.followX) * followBlend;
            camera.followY += (centerY - camera.followY) * followBlend;
            camera.lookX += (leadX - camera.lookX) * lookBlend;
            camera.lookY += (leadY - camera.lookY) * lookBlend;
        }
        camera.x = camera.followX + camera.lookX - viewportWidth / 2;
        camera.y = camera.followY + camera.lookY - viewportHeight / 2;
    };

    var render = function(alpha, frameElapsed) {
        frameLightStyles = {};
        updateHeldTorch();
        var px = player.previousX + (player.x - player.previousX) * alpha;
        var py = player.previousY + (player.y - player.previousY) * alpha;
        var playerHeight = player.previousH + (player.h - player.previousH) * alpha;
        var renderVx = player.previousVx + (player.vx - player.previousVx) * alpha;
        var renderVy = player.previousVy + (player.vy - player.previousVy) * alpha;
        var speed = sqrt(renderVx * renderVx + renderVy * renderVy) / tileSize;
        var mouseOffsetX = constrain((mouseX - width / 2) / (width / 2), -1, 1);
        var mouseOffsetY = constrain((mouseY - height / 2) / (height / 2), -1, 1);
        var mouseDistance = min(1, sqrt(mouseOffsetX * mouseOffsetX + mouseOffsetY * mouseOffsetY));
        var targetZoom = constrain(1.5 - min(speed, 0.5) * 0.12 - mouseDistance * 0.025, 1.415, 1.5);
        var mainProjectile = selectedStack();
        var offProjectile = offhand[0];
        if ((mainProjectile && (mainProjectile.id === "bow" || mainProjectile.id === "snowball" || mainProjectile.id === "wind_charge")) ||
                (offProjectile && (offProjectile.id === "bow" || offProjectile.id === "snowball" || offProjectile.id === "wind_charge"))) {
            targetZoom /= 1 + 1.5 * mouseDistance;
        }
        var fallingView = !player.onGround ? constrain(renderVy / (tileSize * 0.4), 0, 1) : 0;
        targetZoom /= 1 + 0.5 * fallingView;
        targetZoom *= 70 / settings.fov;
        var angleBlend = 1 - pow(1 - 0.035, frameElapsed / (1000 / 60));
        var targetAngleX = -mouseOffsetX * 5 - constrain(renderVx / tileSize * 3, -1, 1);
        var targetAngleY = mouseOffsetY * 5 + constrain(renderVy / tileSize * 2, -1, 1);
        if (player.health > 0) {
            camera.angleX += (targetAngleX - camera.angleX) * angleBlend;
            camera.angleY += (targetAngleY - camera.angleY) * angleBlend;
        }
        var zoomBlend = 1 - pow(1 - zoomSmoothing, frameElapsed / (1000 / 60));
        if (!camera.initialized) {
            camera.zoom = targetZoom;
        } else if (player.health > 0) {
            camera.zoom += (targetZoom - camera.zoom) * zoomBlend;
        }
        var viewportWidth = width / camera.zoom;
        var viewportHeight = height / camera.zoom;
        updateCameraPosition(px + player.w / 2, py + playerHeight / 2, viewportWidth, viewportHeight,
            mouseOffsetX, mouseOffsetY, frameElapsed, renderVx, renderVy);
        var biomeX = constrain(floor((player.x + player.w / 2) / tileSize), worldMinX, worldMaxX);
        var biomeY = constrain(floor(player.y / tileSize), 0, worldHeight - 1);
        renderSky(biomeTypes[getBiomeId(biomeX, biomeY) || defaultBiome], alpha);

        var renderPadding = 3;
        var startX = max(worldMinX, floor(camera.x / tileSize) - renderPadding);
        var endX = min(worldMaxX, floor((camera.x + viewportWidth) / tileSize) + renderPadding);
        var startY = max(0, floor(camera.y / tileSize) - renderPadding);
        var endY = min(worldHeight - 1, floor((camera.y + viewportHeight) / tileSize) + renderPadding);
        renderLighting(startX, endX, startY, endY);
        var hurtAge = millis() - player.hurtTime;
        var hurtAngle = 0;
        if (hurtAge >= 0 && hurtAge < 500) {
            var hurtProgress = 1 - hurtAge / 500;
            hurtAngle = -3 * sin(pow(hurtProgress, 4) * 180);
        }
        pushMatrix();
        translate(width / 2, height / 2);
        rotate(hurtAngle);
        translate(-width / 2, -height / 2);
        pushMatrix();
        scale(camera.zoom);
        var focal = max(width, height) / camera.zoom;
        var depthView = {
            focal: focal,
            backScale: focal / (focal + tileSize),
            x: width / (2 * camera.zoom) - sin(camera.angleX) * focal,
            y: height / (2 * camera.zoom) + sin(camera.angleY) * focal
        };
        diagnosticPhase = "drawing the 3D world";
        worldRenderer.render({left: startX, right: endX, top: startY, bottom: endY}, depthView, alpha);
        var hit = targetedBlock();
        var targetObstructed = livingBlocksTarget(hit);
        if (targetObstructed) {
            hit = null;
        }
        var hitSnowLayers = hit ? blockTypes[blockAt(hit.x, hit.y)].snowLayers : 0;
        var placement = hit || targetObstructed ? null : airPlacementTarget();
        if (placement) {
            var mainBlock = selectedBlockId("main");
            var offBlock = selectedBlockId("off");
            var mainStack = stackForHand("main");
            var offStack = stackForHand("off");
            var mainSupport = mainBlock !== null ? placementSupport(mainBlock, placement.x, placement.y) : null;
            var offSupport = offBlock !== null ? placementSupport(offBlock, placement.x, placement.y) : null;
            var canPlace = (mainBlock !== null && canPlaceBlock(placement.x, placement.y, mainBlock, mainSupport)) ||
                (offBlock !== null && canPlaceBlock(placement.x, placement.y, offBlock, offSupport));
            if (!canPlace && ((mainStack && mainStack.id === "water_bucket") ||
                    (offStack && offStack.id === "water_bucket") ||
                    (mainStack && mainStack.id === "lava_bucket") || (offStack && offStack.id === "lava_bucket"))) {
                canPlace = canWaterEnter(placement.x, placement.y);
            }
            if (!canPlace) {
                placement = null;
            }
        }
        if (placement) {
            noFill();
            stroke(212, 175, 55);
            strokeWeight(1);
            rect(placement.x * tileSize - camera.x, placement.y * tileSize - camera.y, tileSize, tileSize);
        }
        if (hit && !hitSnowLayers) {
            noFill();
            var mouseBlockX = floor((mouseX / camera.zoom + camera.x) / tileSize);
            var mouseBlockY = floor((mouseY / camera.zoom + camera.y) / tileSize);
            if (hit.x === mouseBlockX && hit.y === mouseBlockY) {
                stroke(212, 175, 55);
            } else {
                stroke(0);
            }
            strokeWeight(1);
            if (hit.stair) {
                var points = hit.stair.corners;
                var stepUnit = tileSize / 16;
                var stairX = hit.x * tileSize - camera.x;
                var stairY = hit.y * tileSize - camera.y;
                for (var edge = 0; edge < points.length; edge++) {
                    var from = points[edge];
                    var to = points[(edge + 1) % points.length];
                    line(stairX + from[0] * stepUnit, stairY + from[1] * stepUnit,
                        stairX + to[0] * stepUnit, stairY + to[1] * stepUnit);
                }
            } else if (hit.outline) {
                var bounds = hit.outline;
                var unit = tileSize / 16;
                var blockX = hit.x * tileSize - camera.x;
                var blockY = hit.y * tileSize - camera.y;
                var mid = tileSize / 2;
                var corner = projectWorldDepth(depthView, blockX + bounds[0] * unit, blockY + bounds[1] * unit, mid);
                rect(corner[0], corner[1], (bounds[2] - bounds[0]) * unit * corner[2],
                    (bounds[3] - bounds[1]) * unit * corner[2]);
            } else {
                rect(hit.x * tileSize - camera.x, hit.y * tileSize - camera.y, tileSize, tileSize);
            }
        }
        noStroke();
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            var ex = entity.previousX + (entity.x - entity.previousX) * alpha;
            var ey = entity.previousY + (entity.y - entity.previousY) * alpha;
            var renderHeight = entity.previousH + (entity.h - entity.previousH) * alpha;
            diagnosticPhase = entity === player ? "drawing player" : "drawing entities";
            if (!entity.living && !(entity instanceof ItemEntity) &&
                    !(entity instanceof Snowball) && !(entity instanceof ExperienceOrb)) {
                entity.render(ex - camera.x, ey - camera.y, renderHeight, alpha);
            }
        }
        if (hitSnowLayers) {
            noFill();
            stroke(212, 175, 55);
            strokeWeight(1);
            var outlineHeight = tileSize * hitSnowLayers / 8;
            rect(hit.x * tileSize - camera.x, (hit.y + 1) * tileSize - camera.y - outlineHeight, tileSize, outlineHeight);
            noStroke();
        }
        diagnosticPhase = "drawing weather";
        popMatrix();
        diagnosticPhase = "drawing light overlay";
        if (debugVisible) {
            renderDebugGeometry(startX, endX, startY, endY, alpha);
        }
        popMatrix();
        if (eyesInWater(player)) {
            noStroke();
            fill(17, 64, 132, 82);
            rect(0, 0, width, height);
        }
        if (hurtAge >= 0 && hurtAge < 350) {
            var damageOverlayAlpha = 85 * (1 - hurtAge / 350);
            noStroke();
            fill(190, 0, 0, damageOverlayAlpha);
            rect(0, 0, width, height);
        }
        diagnosticPhase = "drawing survival HUD";
        renderHotbar();
        renderAttackCooldown(alpha);
        if (simulationTicks < attributeSwapNoticeUntil && !sleepState) {
            pixelFont.draw("Attribute Swap!", width / 2, 20, 1, "center", 255, 255, 85, true);
        }
        renderSleepOverlay();
        if (debugVisible && !sleepState) {
            renderDebugInfo();
        }
    };

    var logoData = null;
    var logoState = {
        index: 0,
        canvas: null,
        image: null,
        width: 0,
        height: 0,
        status: "idle",
        retryAt: 0
    };

    var requestLogo = function() {
        if (logoData || logoState.status === "loading" || millis() < logoState.retryAt) {
            return;
        }
        if (!hasBankLoader()) {
            logoState.status = "unavailable";
            logoState.retryAt = millis() + 5000;
            return;
        }
        logoState.status = "loading";
        try {
            loadBankScript(assetBase + "ui/logo.js", function(incoming) {
                var data = incoming;
                if (typeof data !== "string" || !data.length) {
                    logoState.status = "error";
                    logoState.retryAt = millis() + 5000;
                    return;
                }
                logoData = data;
                logoState.status = "building";
            }, function() {
                logoState.status = "error";
                logoState.retryAt = millis() + 5000;
            });
        } catch (error) {
            logoState.status = "error";
            logoState.retryAt = millis() + 5000;
        }
    };

    var readLogoNumber = function() {
        var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
        var value = 0;
        var multiplier = 1;
        var part;
        do {
            part = alphabet.indexOf(logoData.charAt(logoState.index++));
            value += (part % 32) * multiplier;
            multiplier *= 32;
        } while (part >= 32);
        return value % 2 === 0 ? value / 2 : -(value + 1) / 2;
    };

    var buildLogo = function() {
        if (logoState.image) {
            return;
        }
        if (!logoData) {
            requestLogo();
            return;
        }
        if (!logoState.canvas) {
            logoState.width = floor(min(width - 32, 500));
            var logoScale = logoState.width / 370;
            logoState.height = ceil(80 * logoScale);
            logoState.canvas = createGraphics(logoState.width, logoState.height, P2D);
            logoState.canvas.background(0, 0, 0, 0);
            logoState.canvas.translate(-20 * logoScale, -160 * logoScale);
            logoState.canvas.scale(0.1 * logoScale);
        }
        var g = logoState.canvas;
        var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
        var count = 0;
        while (logoState.index < logoData.length && count < 150) {
            var op = alphabet.indexOf(logoData.charAt(logoState.index++));
            if (op === 0) {
                var redValue = readLogoNumber();
                var greenValue = readLogoNumber();
                var blueValue = readLogoNumber();
                var context = g.externals && g.externals.context;
                if (context) {
                    context.globalCompositeOperation = redValue === 255 && greenValue === 255 && blueValue === 255 ? "destination-out" : "source-over";
                    g.fill(redValue, greenValue, blueValue);
                } else if (redValue === 255 && greenValue === 255 && blueValue === 255) {
                    g.fill(26, 31, 32);
                } else {
                    g.fill(redValue, greenValue, blueValue);
                }
            } else if (op === 1) {
                g.noStroke();
            } else if (op === 2) {
                g.beginShape();
            } else if (op === 3) {
                g.vertex(readLogoNumber(), readLogoNumber());
            } else if (op === 4) {
                g.endShape(CLOSE);
            } else if (op === 5) {
                g.stroke(readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 6) {
                g.strokeWeight(readLogoNumber());
            } else if (op === 7) {
                g.strokeCap(ROUND);
            } else if (op === 8) {
                g.strokeJoin(BEVEL);
            } else if (op === 9) {
                g.quad(readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 10) {
                g.line(readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 11) {
                g.noFill();
            } else if (op === 12) {
                g.triangle(readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 13) {
                g.strokeCap(SQUARE);
            } else if (op === 14) {
                g.strokeJoin(MITER);
            } else if (op === 15) {
                g.endShape();
            }
            count++;
        }
        if (logoState.index >= logoData.length) {
            if (g.externals && g.externals.context) {
                g.externals.context.globalCompositeOperation = "source-over";
            }
            logoState.image = g.get();
            logoState.canvas = null;
            logoState.status = "ready";
            logoData = null;
        }
    };

    var homeButtonBounds = function() {
        var buttonWidth = min(280, width - 40);
        return {
            x: (width - buttonWidth) / 2,
            y: height * 0.52,
            w: buttonWidth,
            h: 48
        };
    };

    var homeButtonHovered = function() {
        var button = homeButtonBounds();
        return mouseX >= button.x && mouseX < button.x + button.w && mouseY >= button.y && mouseY < button.y + button.h;
    };

    var stockStartingInventory = function() {
        var quickItems = [
            "netherite_axe", "mace", "bow", "netherite_sword", "wind_charge",
            "golden_apple", "water_bucket", "oak_planks", "mace"
        ];
        for (var i = 0; i < quickItems.length; i++) {
            var id = quickItems[i];
            hotbar[i] = makeStack(id, itemTypes[id].maxStack);
        }
        var slot = 0;
        for (var pass = 0; pass < 2; pass++) {
            for (var j = 0; j < startingItemIds.length; j++) {
                var item = startingItemIds[j];
                var count = itemTypes[item].maxStack;
                if (quickItems.indexOf(item) < 0 && (count > 1) === (pass === 0)) {
                    inventory[slot++] = makeStack(item, count);
                }
            }
        }
        var kit = {
            netherite_pickaxe: {efficiency: 5, fortune: 3, unbreaking: 3, mending: 1},
            netherite_axe: {sharpness: 5, efficiency: 5, unbreaking: 3, mending: 1},
            netherite_shovel: {efficiency: 5, unbreaking: 3, mending: 1},
            netherite_hoe: {efficiency: 5, unbreaking: 3, mending: 1},
            netherite_sword: {sharpness: 5, sweeping_edge: 3, unbreaking: 3, fire_aspect: 2, mending: 1},
            netherite_helmet: {protection: 4, unbreaking: 3, mending: 1},
            netherite_chestplate: {protection: 4, unbreaking: 3, mending: 1},
            netherite_leggings: {protection: 4, unbreaking: 3, mending: 1},
            netherite_boots: {protection: 4, feather_falling: 4, unbreaking: 3, mending: 1},
            mace: {density: 5, wind_burst: 1, unbreaking: 3, mending: 1},
            enchanted_book: {protection: 4}
        };
        var kitGroups = [hotbar, inventory];
        for (var group = 0; group < kitGroups.length; group++) {
            for (var k = 0; k < kitGroups[group].length; k++) {
                var kitStack = kitGroups[group][k];
                if (kitStack && kit[kitStack.id]) {
                    enchantStack(kitStack, kit[kitStack.id]);
                }
            }
        }
        hotbar[1] = enchantStack(makeStack("mace", 1), {breach: 4, unbreaking: 3, mending: 1});
        offhand[0] = enchantStack(makeStack("shield", 1), {unbreaking: 3, mending: 1});
        var equippedItems = ["netherite_helmet", "netherite_chestplate", "netherite_leggings", "netherite_boots"];
        for (var armorSlot = 0; armorSlot < equippedItems.length; armorSlot++) {
            for (var inventorySlot = 0; inventorySlot < inventory.length; inventorySlot++) {
                if (inventory[inventorySlot] && inventory[inventorySlot].id === equippedItems[armorSlot]) {
                    armor[armorSlot] = inventory[inventorySlot];
                    inventory[inventorySlot] = null;
                    break;
                }
            }
        }
        var extraSwordSlot = inventory.indexOf(null);
        if (extraSwordSlot >= 0) {
            inventory[extraSwordSlot] = enchantStack(makeStack("netherite_sword", 1),
                {sharpness: 5, sweeping_edge: 3, knockback: 2, unbreaking: 3, fire_aspect: 2, mending: 1});
        }
        var silkPickaxeSlot = inventory.indexOf(null);
        if (silkPickaxeSlot >= 0) {
            inventory[silkPickaxeSlot] = enchantStack(makeStack("netherite_pickaxe", 1),
                {efficiency: 5, silk_touch: 1, unbreaking: 3, mending: 1});
        }
        inventoryPage = 0;
    };

    var worldStorage = (function() {
        var database = null;
        var waiting = [];
        var opening = false;
        var failure = function(error) {
            var message = error && error.message ? error.message : String(error || "Storage is unavailable");
            return "World storage: " + message;
        };
        var open = function(callback) {
            if (database) {
                callback(null, database);
                return;
            }
            waiting.push(callback);
            if (opening) {
                return;
            }
            opening = true;
            var settled = false;
            var finish = function(error, result) {
                if (settled) {
                    return;
                }
                settled = true;
                opening = false;
                var callbacks = waiting;
                waiting = [];
                for (var i = 0; i < callbacks.length; i++) {
                    callbacks[i](error, result);
                }
            };
            try {
                if (!assetHost.indexedDB) {
                    finish("World storage is unavailable in this browser.");
                    return;
                }
                var request = assetHost.indexedDB.open("minecraft-khan-worlds", 1);
                request.onupgradeneeded = function() {
                    if (!request.result.objectStoreNames.contains("worlds")) {
                        request.result.createObjectStore("worlds", {keyPath: "id"});
                    }
                };
                request.onerror = function() {
                    finish(failure(request.error));
                };
                request.onblocked = function() {
                    finish("World storage is blocked by another open game tab.");
                };
                request.onsuccess = function() {
                    if (settled) {
                        request.result.close();
                        return;
                    }
                    database = request.result;
                    database.onversionchange = function() {
                        database.close();
                        database = null;
                    };
                    finish(null, database);
                };
            } catch (error) {
                finish(failure(error));
            }
        };
        var transact = function(mode, action, callback) {
            open(function(error, connection) {
                if (error) {
                    callback(error);
                    return;
                }
                try {
                    var transaction = connection.transaction("worlds", mode);
                    var request = action(transaction.objectStore("worlds"));
                    var result;
                    request.onsuccess = function() {
                        result = request.result;
                    };
                    transaction.oncomplete = function() {
                        callback(null, result);
                    };
                    transaction.onabort = function() {
                        callback(failure(transaction.error || request.error));
                    };
                } catch (exception) {
                    callback(failure(exception));
                }
            });
        };
        return {
            list: function(callback) {
                transact("readonly", function(store) {
                    return store.getAll();
                }, callback);
            },
            read: function(id, callback) {
                transact("readonly", function(store) {
                    return store.get(id);
                }, callback);
            },
            write: function(record, callback) {
                transact("readwrite", function(store) {
                    return store.put(record);
                }, callback);
            }
        };
    }());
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
        for (var i = 0; i < chunkKeys.length; i++) {
            var chunkKey = chunkKeys[i];
            var chunk = chunks[chunkKey];
            var savedChunk = {x: chunk.x, subchunks: {}};
            var sectionKeys = Object.keys(chunk.subchunks);
            for (var j = 0; j < sectionKeys.length; j++) {
                var sectionKey = sectionKeys[j];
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
    var defaultBindings = {
        left: 65, right: 68, jump: 32, sneak: 83, sprint: 16, inventory: 69, drop: 81, offhand: 70,
        hotbar1: 49, hotbar2: 50, hotbar3: 51, hotbar4: 52, hotbar5: 53,
        hotbar6: 54, hotbar7: 55, hotbar8: 56, hotbar9: 57, debug: 114
    };
    var bindingNames = ["left", "right", "jump", "sneak", "sprint", "inventory", "drop", "offhand",
        "hotbar1", "hotbar2", "hotbar3", "hotbar4", "hotbar5", "hotbar6", "hotbar7", "hotbar8", "hotbar9", "debug"];
    var bindingLabels = ["Move Left", "Move Right", "Jump", "Sneak", "Sprint", "Inventory", "Drop Item", "Swap Offhand",
        "Hotbar Slot 1", "Hotbar Slot 2", "Hotbar Slot 3", "Hotbar Slot 4", "Hotbar Slot 5", "Hotbar Slot 6",
        "Hotbar Slot 7", "Hotbar Slot 8", "Hotbar Slot 9", "Debug Screen"];
    var settings = {bindings: {}, biomeBlend: biomeBlendRadius, fov: 70, renderDistance: 8, particles: 0, showFps: true, guiScale: 0, brightness: 0};
    for (var bindingIndex = 0; bindingIndex < bindingNames.length; bindingIndex++) {
        var bindingName = bindingNames[bindingIndex];
        settings.bindings[bindingName] = defaultBindings[bindingName];
    }
    var menuState = {open: false, page: "pause", parent: "pause", listening: null, offset: 0, error: ""};

    var saveSettings = function() {
        try {
            if (!assetHost.localStorage) {
                throw new Error("Storage unavailable");
            }
            assetHost.localStorage.setItem("minecraft-khan-settings", JSON.stringify(settings));
            menuState.error = "";
        } catch (error) {
            menuState.error = "Could not save settings";
        }
    };
    var loadSettings = function() {
        try {
            var stored = assetHost.localStorage && assetHost.localStorage.getItem("minecraft-khan-settings");
            if (!stored) {
                return;
            }
            var data = JSON.parse(stored);
            if (data && data.bindings) {
                for (var i = 0; i < bindingNames.length; i++) {
                    var name = bindingNames[i];
                    var code = data.bindings[name];
                    if (typeof code === "number" && code > 0 && code < 256 && code !== 27) {
                        settings.bindings[name] = code;
                    }
                }
            }
            if (data && typeof data.guiScale === "number") {
                settings.guiScale = constrain(floor(data.guiScale), 0, 2);
            }
            if (data && typeof data.brightness === "number") {
                settings.brightness = constrain(floor(data.brightness), 0, 100);
            }
            if (data && typeof data.particles === "number") {
                settings.particles = constrain(floor(data.particles), 0, 2);
            }
            if (data && typeof data.showFps === "boolean") {
                settings.showFps = data.showFps;
            }
            if (data && typeof data.fov === "number") {
                settings.fov = constrain(floor(data.fov), 50, 110);
            }
            if (data && typeof data.renderDistance === "number") {
                settings.renderDistance = constrain(floor(data.renderDistance), 4, 12);
                chunkLoadRadius = settings.renderDistance;
                chunkUnloadRadius = chunkLoadRadius + 2;
            }
            if (data && typeof data.biomeBlend === "number") {
                settings.biomeBlend = constrain(floor(data.biomeBlend), 0, 5);
                biomeBlendRadius = settings.biomeBlend;
            }
        } catch (error) {
            return;
        }
    };
    loadSettings();

    var translateControl = function(code) {
        for (var i = 0; i < bindingNames.length; i++) {
            var name = bindingNames[i];
            if (settings.bindings[name] === code) {
                return defaultBindings[name];
            }
        }
        for (var j = 0; j < bindingNames.length; j++) {
            var original = bindingNames[j];
            if (defaultBindings[original] === code && settings.bindings[original] !== code) {
                return -1;
            }
        }
        return code;
    };
    var keyLabel = function(code) {
        if (code === 16) {
            return "Left Shift";
        }
        if (code === 32) {
            return "Space";
        }
        if (code >= 112 && code <= 123) {
            return "F" + (code - 111);
        }
        if (code >= 65 && code <= 90 || code >= 48 && code <= 57) {
            return String.fromCharCode(code);
        }
        return "Key " + code;
    };
    var openPause = function() {
        menuState.open = true;
        menuState.page = "pause";
        menuState.parent = "pause";
        menuState.listening = null;
        inputQueue = [];
        keys = {};
        rightUseHeld = false;
        mining.held = false;
        resetMining();
        previousTime = 0;
        accumulator = 0;
    };
    var closePause = function() {
        menuState.open = false;
        menuState.listening = null;
        keys = {};
        previousTime = 0;
        accumulator = 0;
    };
    var settingsButton = function(index, count, y) {
        var full = min(200, width - 40);
        var w = count === 2 ? (full - 4) / 2 : full;
        return {x: floor((width - full) / 2 + index * (w + 4)), y: y, w: w, h: 20};
    };
    var bindingButton = function(row, reset) {
        return {x: floor(width / 2 + (reset ? 108 : 5)), y: 65 + row * 27, w: reset ? 44 : 98, h: 20};
    };
    var sliderValue = function(button, minimum, maximum) {
        var position = constrain((inputX() - button.x - 4) / (button.w - 8), 0, 1);
        return round(minimum + position * (maximum - minimum));
    };
    var drawSettingsSlider = function(button, label, value, minimum, maximum) {
        var hovered = mouseX >= button.x && mouseX < button.x + button.w && mouseY >= button.y && mouseY < button.y + button.h;
        var track = hudAssets.images[hovered ? "slider_highlighted" : "slider"];
        var handle = hudAssets.images[hovered ? "slider_handle_highlighted" : "slider_handle"];
        image(track, button.x, button.y, button.w, button.h);
        var position = constrain((value - minimum) / (maximum - minimum), 0, 1);
        image(handle, floor(button.x + position * (button.w - 8)), button.y, 8, button.h);
        drawGuiText(label, button.x + button.w / 2, button.y + 6, 1, "center", 255, 255, 255, true);
    };
    var settingsBack = function() {
        if (menuState.page === "bindings") {
            menuState.page = "controls";
            menuState.listening = null;
        } else if (menuState.page === "controls" || menuState.page === "video") {
            menuState.page = "options";
        } else if (menuState.parent === "title") {
            menuState.open = false;
            worldMenu.screen = "title";
        } else {
            menuState.page = "pause";
        }
    };
    var settingsKey = function(code) {
        if (menuState.listening) {
            if (code === 27) {
                menuState.listening = null;
                return;
            }
            if (code > 0 && code < 256 && code !== 80) {
                var selected = menuState.listening;
                for (var i = 0; i < bindingNames.length; i++) {
                    var other = bindingNames[i];
                    if (other !== selected && settings.bindings[other] === code) {
                        settings.bindings[other] = settings.bindings[selected];
                    }
                }
                settings.bindings[selected] = code;
                menuState.listening = null;
                saveSettings();
            }
            return;
        }
        if (code === 27 || code === 80 && menuState.page === "pause") {
            if (menuState.page === "pause") {
                closePause();
            } else {
                settingsBack();
            }
        } else if (menuState.page === "bindings" && (code === 38 || code === 40)) {
            menuState.offset = constrain(menuState.offset + (code === 38 ? -1 : 1), 0, max(0, bindingNames.length - 6));
        }
    };
    var settingsClick = function() {
        if (menuState.page === "pause") {
            if (withinMenuButton(settingsButton(0, 1, 95))) {
                closePause();
            } else if (withinMenuButton(settingsButton(0, 1, 143))) {
                menuState.parent = "pause";
                menuState.page = "options";
            } else if (withinMenuButton(settingsButton(0, 1, 191))) {
                menuState.open = false;
                openHome(true);
            }
            return;
        }
        if (menuState.page === "options") {
            if (withinMenuButton(settingsButton(0, 1, 70))) {
                settings.fov = sliderValue(settingsButton(0, 1, 70), 50, 110);
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 2, 105))) {
                menuState.page = "controls";
            } else if (withinMenuButton(settingsButton(1, 2, 105))) {
                menuState.page = "video";
            } else if (withinMenuButton(settingsButton(0, 1, height - 40))) {
                settingsBack();
            }
        } else if (menuState.page === "controls") {
            if (withinMenuButton(settingsButton(0, 1, 105))) {
                menuState.page = "bindings";
            } else if (withinMenuButton(settingsButton(0, 1, height - 40))) {
                settingsBack();
            }
        } else if (menuState.page === "video") {
            if (withinMenuButton(settingsButton(0, 1, 105))) {
                settings.biomeBlend = sliderValue(settingsButton(0, 1, 105), 0, 5);
                biomeBlendRadius = settings.biomeBlend;
                biomeTintCache = {};
                biomeTintCacheSize = 0;
                for (var j = 0; j < worldRenderer.sections.length; j++) {
                    worldRenderer.sections[j].meshRevision = (worldRenderer.sections[j].meshRevision || 0) + 1;
                }
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, 132))) {
                settings.renderDistance = sliderValue(settingsButton(0, 1, 132), 4, 12);
                chunkLoadRadius = settings.renderDistance;
                chunkUnloadRadius = chunkLoadRadius + 2;
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, 159))) {
                settings.particles = (settings.particles + 1) % 3;
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, 186))) {
                settings.showFps = !settings.showFps;
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, 213))) {
                settings.guiScale = (settings.guiScale + 1) % 3;
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, 240))) {
                settings.brightness = sliderValue(settingsButton(0, 1, 240), 0, 100);
                lightingDrawRevision++;
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, height - 40))) {
                settingsBack();
            }
        } else if (menuState.page === "bindings") {
            for (var row = 0; row < 6; row++) {
                var index = row + menuState.offset;
                if (index < bindingNames.length && withinMenuButton(bindingButton(row, false))) {
                    menuState.listening = bindingNames[index];
                    return;
                }
                if (index < bindingNames.length && withinMenuButton(bindingButton(row, true))) {
                    var resetName = bindingNames[index];
                    var resetCode = defaultBindings[resetName];
                    for (var resetIndex = 0; resetIndex < bindingNames.length; resetIndex++) {
                        var otherName = bindingNames[resetIndex];
                        if (otherName !== resetName && settings.bindings[otherName] === resetCode) {
                            settings.bindings[otherName] = settings.bindings[resetName];
                        }
                    }
                    settings.bindings[resetName] = resetCode;
                    saveSettings();
                    return;
                }
            }
            if (withinMenuButton(settingsButton(0, 2, height - 67))) {
                menuState.offset = max(0, menuState.offset - 1);
            } else if (withinMenuButton(settingsButton(1, 2, height - 67))) {
                menuState.offset = min(bindingNames.length - 6, menuState.offset + 1);
            } else if (withinMenuButton(settingsButton(0, 2, height - 40))) {
                for (var k = 0; k < bindingNames.length; k++) {
                    settings.bindings[bindingNames[k]] = defaultBindings[bindingNames[k]];
                }
                saveSettings();
            } else if (withinMenuButton(settingsButton(1, 2, height - 40))) {
                settingsBack();
            }
        }
    };
    var renderSettings = function() {
        if (menuState.parent === "title") {
            background(57, 40, 29);
            if (textures.dirt) {
                for (var y = 0; y < height; y += 32) {
                    for (var x = 0; x < width; x += 32) {
                        image(textures.dirt, x, y, 32, 32);
                    }
                }
            }
        }
        noStroke();
        fill(0, 0, 0, 170);
        rect(0, 0, width, height);
        var title = menuState.page === "pause" ? "Game Menu" : menuState.page === "options" ? "Options" :
            menuState.page === "controls" ? "Controls" : menuState.page === "video" ? "Video Settings" : "Key Binds";
        drawGuiText(title, width / 2, 30, 2, "center", 255, 255, 255, true);
        if (menuState.page === "pause") {
            drawWorldButton(settingsButton(0, 1, 95), "Back to Game", true);
            drawWorldButton(settingsButton(0, 1, 143), "Options...", true);
            drawWorldButton(settingsButton(0, 1, 191), "Save and Quit to Title", !worldMenu.busy);
        } else if (menuState.page === "options") {
            drawSettingsSlider(settingsButton(0, 1, 70), "FOV: " + settings.fov, settings.fov, 50, 110);
            drawWorldButton(settingsButton(0, 2, 105), "Controls...", true);
            drawWorldButton(settingsButton(1, 2, 105), "Video Settings...", true);
            drawWorldButton(settingsButton(0, 1, height - 40), "Done", true);
        } else if (menuState.page === "controls") {
            drawWorldButton(settingsButton(0, 1, 105), "Key Binds...", true);
            drawWorldButton(settingsButton(0, 1, height - 40), "Done", true);
        } else if (menuState.page === "video") {
            drawSettingsSlider(settingsButton(0, 1, 105), "Biome Blend: " + settings.biomeBlend, settings.biomeBlend, 0, 5);
            drawSettingsSlider(settingsButton(0, 1, 132), "Render Distance: " + settings.renderDistance, settings.renderDistance, 4, 12);
            drawWorldButton(settingsButton(0, 1, 159), "Particles: " + ["All", "Decreased", "Minimal"][settings.particles], true);
            drawWorldButton(settingsButton(0, 1, 186), "Show FPS: " + (settings.showFps ? "ON" : "OFF"), true);
            drawWorldButton(settingsButton(0, 1, 213), "GUI Scale: " + (settings.guiScale || "Auto"), true);
            drawSettingsSlider(settingsButton(0, 1, 240), "Brightness: " + settings.brightness + "%", settings.brightness, 0, 100);
            drawWorldButton(settingsButton(0, 1, height - 40), "Done", true);
        } else {
            for (var i = 0; i < 6; i++) {
                var index = i + menuState.offset;
                if (index < bindingNames.length) {
                    var name = bindingNames[index];
                    var value = menuState.listening === name ? "> " + keyLabel(settings.bindings[name]) + " <" : keyLabel(settings.bindings[name]);
                    drawGuiText(bindingLabels[index], width / 2 - 140, 71 + i * 27, 1, "left", 255, 255, 255, true);
                    drawWorldButton(bindingButton(i, false), value, true);
                    drawWorldButton(bindingButton(i, true), "Reset", settings.bindings[name] !== defaultBindings[name]);
                }
            }
            drawWorldButton(settingsButton(0, 2, height - 67), "Up", menuState.offset > 0);
            drawWorldButton(settingsButton(1, 2, height - 67), "Down", menuState.offset < bindingNames.length - 6);
            drawWorldButton(settingsButton(0, 2, height - 40), "Reset Keys", true);
            drawWorldButton(settingsButton(1, 2, height - 40), "Done", true);
        }
        if (menuState.error) {
            drawGuiText(menuState.error, width / 2, height - 85, 1, "center", 255, 100, 100, true);
        }
    };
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
frameRate(60);
noSmooth();
draw = function() {
    try {
        diagnosticPhase = "updating game";
        game.frame();
        diagnosticPhase = "drawing signature";
        drawSignature();
        var now = millis();
        if (fpsStart === 0) {
            fpsStart = now;
        }
        fpsFrames++;
        if (now - fpsStart >= 500) {
            fpsValue = round(fpsFrames * 1000 / (now - fpsStart));
            fpsFrames = 0;
            fpsStart = now;
        }
        pushStyle();
        if (!game.isDebug() && game.showFps()) {
            diagnosticPhase = "drawing FPS";
            pixelFont.draw(fpsValue + " FPS", 8, 8, 1, "left", 255, 255, 255, true);
        }
        popStyle();
    } catch (error) {
        frameFailure = error && error.message ? error.message : String(error);
        noLoop();
        resetMatrix();
        background(28, 28, 28);
        fill(255, 255, 255);
        textAlign(LEFT, TOP);
        textSize(14);
        text("Game stopped during a frame.", 15, 30);
        text("Line: " + (error && typeof error.row === "number" ? error.row + 1 : "unknown"), 15, 55);
        text("Loop: " + (error && error.infiniteLoopNodeType ? error.infiniteLoopNodeType : "unknown"), 15, 80);
        text("Error: " + (error && error.infiniteLoopNodeType ? "Execution time limit" :
            error && error.message ? error.message : String(error)), 15, 105);
        text("Phase: " + diagnosticPhase, 15, 130);
    }
};
keyPressed = function() {
    if (keyCode !== 27) {
        game.keyDown(keyCode, String(key));
    }
};
keyReleased = function() {
    game.keyUp(keyCode);
};
var leftMouseHeld = false;
var rightMouseHeld = false;
var inputCanvas = processing.externals.canvas;
var inputHost = (function() {
    return this;
}());
if (inputCanvas.minecraftMouseHandlers) {
    inputCanvas.removeEventListener("mousedown", inputCanvas.minecraftMouseHandlers.press);
    inputHost.removeEventListener("mouseup", inputCanvas.minecraftMouseHandlers.release);
    inputHost.removeEventListener("blur", inputCanvas.minecraftMouseHandlers.blur);
    if (inputCanvas.minecraftMouseHandlers.escape) {
        inputHost.removeEventListener("keydown", inputCanvas.minecraftMouseHandlers.escape, true);
    }
}
var inputPress = function(event) {
    if (event.button === 0 && !leftMouseHeld) {
        leftMouseHeld = true;
        game.click(LEFT);
    } else if (event.button === 2 && !rightMouseHeld) {
        rightMouseHeld = true;
        game.click(RIGHT);
    }
};
var inputRelease = function(event) {
    if (event.button === 0 && leftMouseHeld) {
        leftMouseHeld = false;
        game.release(LEFT);
    } else if (event.button === 2 && rightMouseHeld) {
        rightMouseHeld = false;
        game.release(RIGHT);
    }
};
var inputBlur = function() {
    if (leftMouseHeld) {
        leftMouseHeld = false;
        game.release(LEFT);
    }
    if (rightMouseHeld) {
        rightMouseHeld = false;
        game.release(RIGHT);
    }
};
var inputEscape = function(event) {
    if ((event.key === "Escape" || event.keyCode === 27) && !event.repeat &&
            (event.target === inputCanvas || inputHost.document.activeElement === inputCanvas)) {
        event.preventDefault();
        game.keyDown(27, "");
    }
};
inputCanvas.minecraftMouseHandlers = {press: inputPress, release: inputRelease, blur: inputBlur, escape: inputEscape};
inputHost.addEventListener("keydown", inputEscape, true);
inputCanvas.addEventListener("mousedown", inputPress);
inputHost.addEventListener("mouseup", inputRelease);
inputHost.addEventListener("blur", inputBlur);
mousePressed = function() {
};
mouseReleased = function() {
};

hasBankLoader = function() {
    var host = (function() {
        return this;
    }());
    return !!(host.$ && typeof host.$.getScript === "function");
};
loadBankScript = function(url, onReady, onError) {
    var host = (function() {
        return this;
    }());
    var receive = function() {
        var file = url.slice(url.lastIndexOf("/") + 1);
        var incoming;
        switch (file) {
            case "skin-bank.js": incoming = host.minecraftDefaultSkin; break;
            case "weather-bank.js": incoming = host.minecraftWeatherTextures; break;
            case "sky-bank.js": incoming = host.minecraftSkyTextures; break;
            case "item-bank.js": incoming = host.minecraftItemTextures; break;
            case "cow-bank.js": incoming = host.minecraftCowTextures; break;
            case "pig-bank.js": incoming = host.minecraftPigTextures; break;
            case "sheep-bank.js": incoming = host.minecraftSheepTextures; break;
            case "chest-bank.js": incoming = host.minecraftChestTextures; break;
            case "enchant-bank.js": incoming = host.minecraftEnchantTextures; break;
            case "golden-apple-bank.js": incoming = host.minecraftGoldenAppleTextures; break;
            case "hud-bank.js": incoming = host.minecraftHudTextures; break;
            case "logo.js": incoming = host.minecraftLogoData; break;
            default:
                var libraryMarker = "/minecraft-26.4/";
                var libraryIndex = url.indexOf(libraryMarker);
                if (libraryIndex >= 0) {
                    var textureKey = url.slice(libraryIndex + libraryMarker.length, -3);
                    incoming = host.minecraftTextureLibrary && host.minecraftTextureLibrary[textureKey];
                } else {
                    incoming = host.minecraftTextureBanks && host.minecraftTextureBanks[file.slice(7, 8)];
                }
        }
        if (incoming) {
            onReady(incoming);
        } else {
            onError();
        }
    };
    var request = host.$.getScript(url);
    request.done(receive);
    request.fail(onError);
};



    }
};
