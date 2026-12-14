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
