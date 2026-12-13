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

