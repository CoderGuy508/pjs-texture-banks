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
