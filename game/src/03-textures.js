    var textureBankNumber = function(name) {
        var total = 0;
        for (var i = 0; i < name.length; i++) {
            total += name.charCodeAt(i);
        }
        return total % 64;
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
        var file = "bank-" + (bank < 10 ? "0" : "") + bank + ".js";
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
        for (var i = 0; i < 64; i++) {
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
        for (var bank = 0; bank < 64 && active < 4; bank++) {
            if (textureBankStatus[bank] !== "ready" && textureBankStatus[bank] !== "loading" && (!textureBankRetryAt[bank] || millis() >= textureBankRetryAt[bank])) {
                requestTextureBankNumber(bank);
                active++;
            }
        }
        if (!stairIconsQueued && ready === 64 && itemBank.status === "ready") {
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
        return ready === 64 && itemBank.status === "ready" && chestBank.status === "ready" &&
            glintBank.status === "ready" && goldenAppleBank.status === "ready" &&
            cowAssets.status === "ready" && pigAssets.status === "ready" && sheepAssets.status === "ready" &&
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

