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

