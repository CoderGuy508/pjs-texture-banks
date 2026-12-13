    var settings = {
        bindings: {left: 65, right: 68, jump: 32, sneak: 83, sprint: 16, inventory: 69, drop: 81, offhand: 70},
        biomeBlend: biomeBlendRadius,
        fov: 70,
        renderDistance: 8
    };
    var defaultBindings = {left: 65, right: 68, jump: 32, sneak: 83, sprint: 16, inventory: 69, drop: 81, offhand: 70};
    var bindingNames = ["left", "right", "jump", "sneak", "sprint", "inventory", "drop", "offhand"];
    var bindingLabels = ["Move Left", "Move Right", "Jump", "Sneak", "Sprint", "Inventory", "Drop Item", "Swap Offhand"];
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
            if (code > 0 && code < 256 && code !== 80 && code !== 114) {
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
                settings.fov = settings.fov >= 110 ? 50 : settings.fov + 10;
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
                settings.biomeBlend = (settings.biomeBlend + 1) % 6;
                biomeBlendRadius = settings.biomeBlend;
                biomeTintCache = {};
                biomeTintCacheSize = 0;
                for (var j = 0; j < worldRenderer.sections.length; j++) {
                    worldRenderer.sections[j].meshRevision = (worldRenderer.sections[j].meshRevision || 0) + 1;
                }
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, 132))) {
                settings.renderDistance = settings.renderDistance >= 12 ? 4 : settings.renderDistance + 2;
                chunkLoadRadius = settings.renderDistance;
                chunkUnloadRadius = chunkLoadRadius + 2;
                saveSettings();
            } else if (withinMenuButton(settingsButton(0, 1, height - 40))) {
                settingsBack();
            }
        } else if (menuState.page === "bindings") {
            for (var row = 0; row < 6; row++) {
                var index = row + menuState.offset;
                if (index < bindingNames.length && withinMenuButton(settingsButton(0, 1, 65 + row * 27))) {
                    menuState.listening = bindingNames[index];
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
            drawWorldButton(settingsButton(0, 1, 70), "FOV: " + settings.fov, true);
            drawWorldButton(settingsButton(0, 2, 105), "Controls...", true);
            drawWorldButton(settingsButton(1, 2, 105), "Video Settings...", true);
            drawWorldButton(settingsButton(0, 1, height - 40), "Done", true);
        } else if (menuState.page === "controls") {
            drawWorldButton(settingsButton(0, 1, 105), "Key Binds...", true);
            drawWorldButton(settingsButton(0, 1, height - 40), "Done", true);
        } else if (menuState.page === "video") {
            drawWorldButton(settingsButton(0, 1, 105), "Biome Blend: " + settings.biomeBlend, true);
            drawWorldButton(settingsButton(0, 1, 132), "Render Distance: " + settings.renderDistance, true);
            drawWorldButton(settingsButton(0, 1, height - 40), "Done", true);
        } else {
            for (var i = 0; i < 6; i++) {
                var index = i + menuState.offset;
                if (index < bindingNames.length) {
                    var name = bindingNames[index];
                    var value = menuState.listening === name ? "> " + keyLabel(settings.bindings[name]) + " <" : keyLabel(settings.bindings[name]);
                    drawWorldButton(settingsButton(0, 1, 65 + i * 27), bindingLabels[index] + ": " + value, true);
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
