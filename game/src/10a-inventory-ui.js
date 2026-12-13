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

