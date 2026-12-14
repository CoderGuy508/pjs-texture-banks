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

