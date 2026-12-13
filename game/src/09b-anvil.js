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
