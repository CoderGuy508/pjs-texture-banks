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
        var index = alphabet.indexOf(definition.data.charAt(offset));
        if (definition.stride === 2) {
            index = index * 64 + alphabet.indexOf(definition.data.charAt(offset + 1));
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

