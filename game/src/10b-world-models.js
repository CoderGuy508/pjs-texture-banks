    var projectWorldDepth = function(view, x, y, z) {
        if (worldRenderer.fixture) {
            return [x, y, z];
        }
        var scale = view.focal / (view.focal + z);
        return [view.x + (x - view.x) * scale, view.y + (y - view.y) * scale, scale];
    };

    var torchSupportAt = function(x, y) {
        var state = blockStates[blockKey(x, y)];
        return state && state.support ? state.support : "floor";
    };

    var torchModelRows = null;
    var getTorchModelRows = function() {
        if (torchModelRows) {
            return torchModelRows;
        }
        var definition = textureDefinitions.torch;
        if (!definition) {
            requestTexture("torch");
            return null;
        }
        var rows = [];
        for (var y = 15; y >= 0; y--) {
            var left = texturePixel(definition, 7, y);
            var right = texturePixel(definition, 8, y);
            if (left && right && left[3] && right[3]) {
                rows.push([left, right]);
            }
        }
        torchModelRows = rows;
        return rows;
    };

    var torchFaceImages = null;
    var prepareTorchFaces = function(rows) {
        var resolution = 4;
        var front = createGraphics(2 * resolution, rows.length * resolution, P2D);
        var side = createGraphics(2 * resolution, rows.length * resolution, P2D);
        front.noSmooth();
        front.background(0, 0, 0, 0);
        front.noStroke();
        side.noSmooth();
        side.background(0, 0, 0, 0);
        side.noStroke();
        for (var y = 0; y < rows.length; y++) {
            var row = rows[rows.length - 1 - y];
            for (var x = 0; x < 2; x++) {
                var pixel = row[x];
                front.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                front.rect(x * resolution, y * resolution, resolution, resolution);
                side.fill(pixel[0] * 0.8, pixel[1] * 0.8, pixel[2] * 0.8, pixel[3]);
                side.rect(x * resolution, y * resolution, resolution, resolution);
            }
        }
        torchFaceImages = {front: front.get(), side: side.get()};
    };
    var drawTorchFace = function(texture, topLeft, topRight, bottomLeft, rows) {
        if (worldRenderer.fixture) {
            var bottomRight = [topRight[0] + bottomLeft[0] - topLeft[0],
                topRight[1] + bottomLeft[1] - topLeft[1], topRight[2] + bottomLeft[2] - topLeft[2]];
            worldRenderer.addClearFace(texture, [topLeft, topRight, bottomRight, bottomLeft], 255);
            return;
        }
        drawSkinFace(texture, topLeft,
            [(topRight[0] - topLeft[0]) / 2, (topRight[1] - topLeft[1]) / 2],
            [(bottomLeft[0] - topLeft[0]) / rows, (bottomLeft[1] - topLeft[1]) / rows],
            2, rows, 1);
    };
    var renderTorchModel = function(blockX, blockY, view) {
        var rows = getTorchModelRows();
        if (!rows || !rows.length) {
            return;
        }
        if (!torchFaceImages) {
            prepareTorchFaces(rows);
        }
        var support = torchSupportAt(blockX, blockY);
        var floorTorch = support === "floor";
        var left = support === "left";
        var x = (blockX + (floorTorch ? 0.5 : (left ? -0.025 : 1.025))) * tileSize - camera.x;
        var y = (blockY + (floorTorch ? 1 : 0.81)) * tileSize - camera.y;
        var modelHeight = tileSize * (floorTorch ? 1 : 0.88) * 0.625;
        var halfWidth = tileSize / 16;
        var z = tileSize * 0.5;
        var tilt = floorTorch ? 0 : (left ? 25 : -25);
        var leanX = sin(tilt);
        var leanY = cos(tilt);
        var topX = x + modelHeight * leanX;
        var topY = y - modelHeight * leanY;
        var frontTopLeft = projectWorldDepth(view, topX - halfWidth * leanY, topY - halfWidth * leanX, z - halfWidth);
        var frontTopRight = projectWorldDepth(view, topX + halfWidth * leanY, topY + halfWidth * leanX, z - halfWidth);
        var frontBottomLeft = projectWorldDepth(view, x - halfWidth * leanY, y - halfWidth * leanX, z - halfWidth);
        if (worldRenderer.fixture) {
            var backTopLeft = projectWorldDepth(view, topX - halfWidth * leanY, topY - halfWidth * leanX, z + halfWidth);
            var backTopRight = projectWorldDepth(view, topX + halfWidth * leanY, topY + halfWidth * leanX, z + halfWidth);
            var backBottomLeft = projectWorldDepth(view, x - halfWidth * leanY, y - halfWidth * leanX, z + halfWidth);
            drawTorchFace(torchFaceImages.side, backTopLeft, backTopRight, backBottomLeft, rows.length);
            worldRenderer.addClearFace(torchFaceImages.front, [frontTopLeft, frontTopRight, backTopRight, backTopLeft], 255,
                [0, 0, 1, 1 / rows.length]);
        }
        drawTorchFace(torchFaceImages.front, frontTopLeft, frontTopRight, frontBottomLeft, rows.length);
        var sideSign = x < view.x ? 1 : -1;
        var edgeTop = sideSign > 0 ? frontTopRight : frontTopLeft;
        var backTop = projectWorldDepth(view, topX + sideSign * halfWidth * leanY,
            topY + sideSign * halfWidth * leanX, z + halfWidth);
        var edgeBottom = projectWorldDepth(view, x + sideSign * halfWidth * leanY,
            y + sideSign * halfWidth * leanX, z - halfWidth);
        drawTorchFace(torchFaceImages.side, edgeTop, backTop, edgeBottom, rows.length);
    };
    blockTypes[29].depthModel = renderTorchModel;

    var renderHeavyCore = function(blockX, blockY, view) {
        var texture = textures.heavy_core;
        if (!texture) {
            requestTexture("heavy_core");
            return;
        }
        var x0 = (blockX + 0.25) * tileSize - camera.x;
        var x1 = (blockX + 0.75) * tileSize - camera.x;
        var y0 = (blockY + 0.5) * tileSize - camera.y;
        var y1 = (blockY + 1) * tileSize - camera.y;
        var z0 = tileSize * 0.25;
        var z1 = tileSize * 0.75;
        var sideUv = [0, 0.5, 0.5, 1];
        var shade = lightStyleAt(blockX, blockY);
        worldRenderer.drawQuad(texture, [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],
            faceLightShade(shade, 255), sideUv);
        if (x1 < view.x) {
            worldRenderer.drawQuad(texture, [[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],
                faceLightShade(shade, 185), sideUv);
        } else if (x0 > view.x) {
            worldRenderer.drawQuad(texture, [[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]],
                faceLightShade(shade, 185), sideUv);
        }
        if (y0 > view.y) {
            worldRenderer.drawQuad(texture, [[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0]],
                faceLightShade(shade, 230), [0, 0, 0.5, 0.5]);
        } else if (y1 < view.y) {
            worldRenderer.drawQuad(texture, [[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],
                faceLightShade(shade, 160), [0.5, 0, 1, 0.5]);
        }
    };
    blockTypes[heavyCoreId].depthModel = renderHeavyCore;



    var renderHangingPropagule = function(blockX, blockY) {
        var texture = textures.mangrove_propagule_hanging;
        if (!texture) {
            requestTexture("mangrove_propagule_hanging");
            return;
        }
        var left = blockX * tileSize - camera.x;
        var top = blockY * tileSize - camera.y;
        var modelPoint = function(x, y, z) {
            return [left + x * tileSize / 16, top + (16 - y) * tileSize / 16, z * tileSize / 16];
        };
        var face = function(points, uv, shade) {
            worldRenderer.addClearFace(texture, points, shade, [uv[0] / 16, uv[1] / 16, uv[2] / 16, uv[3] / 16]);
        };
        var modelBox = function(low, high, sideUv, capUv) {
            face([modelPoint(7, high, 7), modelPoint(9, high, 7), modelPoint(9, low, 7), modelPoint(7, low, 7)], sideUv, 255);
            face([modelPoint(9, high, 9), modelPoint(7, high, 9), modelPoint(7, low, 9), modelPoint(9, low, 9)], sideUv, 255);
            face([modelPoint(7, high, 9), modelPoint(7, high, 7), modelPoint(7, low, 7), modelPoint(7, low, 9)], sideUv, 205);
            face([modelPoint(9, high, 7), modelPoint(9, high, 9), modelPoint(9, low, 9), modelPoint(9, low, 7)], sideUv, 205);
            face([modelPoint(7, high, 9), modelPoint(9, high, 9), modelPoint(9, high, 7), modelPoint(7, high, 7)], capUv, 255);
            face([modelPoint(7, low, 7), modelPoint(9, low, 7), modelPoint(9, low, 9), modelPoint(7, low, 9)], capUv, 160);
        };
        var crossed = function(bottom, upper, uv) {
            var offset = 0.70710678;
            for (var direction = -1; direction <= 1; direction += 2) {
                face([modelPoint(8 - offset, upper, 8 - direction * offset),
                    modelPoint(8 + offset, upper, 8 + direction * offset),
                    modelPoint(8 + offset, bottom, 8 + direction * offset),
                    modelPoint(8 - offset, bottom, 8 - direction * offset)], uv, 255);
            }
        };
        modelBox(10, 13, [0, 7, 2, 10], [0, 5, 2, 7]);
        modelBox(13, 14, [0, 2, 2, 3], [0, 0, 2, 2]);
        crossed(14, 16, [0, 0, 2, 2]);
        crossed(0, 10, [3, 0, 5, 10]);
        var inner = 2.82842712;
        var outer = 4.67618618;
        var innerY = 14.58578644;
        var outerY = 13.82041958;
        for (var side = 0; side < 4; side++) {
            var dx = side === 0 ? 1 : side === 2 ? -1 : 0;
            var dz = side === 1 ? 1 : side === 3 ? -1 : 0;
            var px = -dz;
            var pz = dx;
            face([modelPoint(8 + dx * inner + px, innerY, 8 + dz * inner + pz),
                modelPoint(8 + dx * inner - px, innerY, 8 + dz * inner - pz),
                modelPoint(8 + dx * outer - px, outerY, 8 + dz * outer - pz),
                modelPoint(8 + dx * outer + px, outerY, 8 + dz * outer + pz)], [6, 3, 8, 5], 230);
        }
    };
    blockTypes[trees.mangrove.hanging].depthModel = renderHangingPropagule;

    var torchAmbientCount = function(radius, dx, dy) {
        var weight = max(0, radius - abs(dx)) * max(0, radius - abs(dy));
        var mean = 667 * weight / (radius * radius * radius * radius * radius);
        if (!mean) {
            return 0;
        }
        var odds = exp(-mean);
        var draw = random(1);
        var count = 0;
        while (draw >= odds && count < 5) {
            draw -= odds;
            count++;
            odds *= mean / count;
        }
        return count;
    };

    var torchParticles = [];
    var torchParticleLimit = 256;
    var TorchParticle = function(origin, smoke) {
        var jitter = function() {
            return (random(1) - random(1)) * tileSize * 0.05;
        };
        this.smoke = smoke;
        this.x = origin[0] + (smoke ? 0 : jitter());
        this.y = origin[1] + (smoke ? 0 : jitter());
        this.z = origin[2] + (smoke ? 0 : jitter());
        this.previousX = this.x;
        this.previousY = this.y;
        this.previousZ = this.z;
        this.vx = random(-0.1, 0.1) * tileSize * (smoke ? 0.1 : 0.01);
        this.vy = random(-0.1, 0.1) * tileSize * (smoke ? 0.1 : 0.01);
        this.vz = random(-0.1, 0.1) * tileSize * (smoke ? 0.1 : 0.01);
        this.lifetime = floor(8 / (0.2 + random(0.8))) + (smoke ? 0 : 4);
        this.age = 0;
        this.size = tileSize * (smoke ? random(0.10, 0.18) : random(0.10, 0.15));
        this.shade = 55 + floor(random(30));
    };

    var updateLavaParticles = function() {
        if (!player || random(1) >= 0.2 || torchParticles.length >= torchParticleLimit) {
            return;
        }
        var x = floor((player.x + player.w / 2) / tileSize) + floor(random(-12, 13));
        var y = floor((player.y + player.h / 2) / tileSize) + floor(random(-8, 9));
        var id = blockAt(x, y);
        if (isLava(id) && !isLava(blockAt(x, y - 1)) && blockAt(x, y - 1) === 0) {
            if (random(1) < 0.12) {
                var fireX = x + floor(random(-1, 2));
                var fireY = y - 1 - floor(random(2));
                if (fireHasFuel(fireX, fireY)) {
                    placeFire(fireX, fireY);
                }
            }
            var origin = [(x + random(1)) * tileSize, (y + 1 - lavaHeight(id, x, y)) * tileSize, tileSize * random(1)];
            var ember = new TorchParticle(origin, false);
            ember.vy = -tileSize * random(0.03, 0.09);
            ember.lifetime = floor(random(12, 25));
            torchParticles.push(ember);
            if (torchParticles.length < torchParticleLimit) {
                torchParticles.push(new TorchParticle(origin, true));
            }
        }
    };

    var updateTorchParticles = function() {
        if (player && torchParticles.length < torchParticleLimit && random(1) < 0.3) {
            var fireX = floor((player.x + player.w / 2) / tileSize) + floor(random(-12, 13));
            var fireY = floor((player.y + player.h / 2) / tileSize) + floor(random(-8, 9));
            if (blockAt(fireX, fireY) === fireId) {
                var smoke = new TorchParticle([(fireX + random(1)) * tileSize,
                    (fireY + random(0.1, 0.7)) * tileSize, random(1) * tileSize], true);
                smoke.vy = -tileSize * random(0.01, 0.04);
                torchParticles.push(smoke);
            }
        }
        for (var i = torchParticles.length - 1; i >= 0; i--) {
            var particle = torchParticles[i];
            if (++particle.age >= particle.lifetime) {
                torchParticles.splice(i, 1);
                continue;
            }
            particle.previousX = particle.x;
            particle.previousY = particle.y;
            particle.previousZ = particle.z;
            if (particle.smoke) {
                particle.vy -= tileSize * 0.004;
                var nextX = particle.x + particle.vx;
                var nextY = particle.y + particle.vy;
                if (!entityBlockIsSolid(floor(nextX / tileSize), floor(particle.y / tileSize), particle.collidesWithNaturalTrees)) {
                    particle.x = nextX;
                }
                if (!entityBlockIsSolid(floor(particle.x / tileSize), floor(nextY / tileSize), particle.collidesWithNaturalTrees)) {
                    particle.y = nextY;
                } else {
                    particle.vy = 0;
                }
            } else {
                particle.x += particle.vx;
                particle.y += particle.vy;
            }
            particle.z += particle.vz;
            particle.vx *= 0.96;
            particle.vy *= 0.96;
            particle.vz *= 0.96;
        }
        var playerX = floor((player.x + player.w / 2) / tileSize);
        var playerY = floor((player.y + player.h * 0.12) / tileSize);
        var firstChunk = floor(max(worldMinX, playerX - 31) / chunkSize);
        var lastChunk = floor(min(worldMaxX, playerX + 31) / chunkSize);
        for (var chunk = firstChunk; chunk <= lastChunk; chunk++) {
            var positions = torchesByChunk[chunk];
            if (!positions) {
                continue;
            }
            var keys = Object.keys(positions);
            for (var j = 0; j < keys.length; j++) {
                var position = positions[keys[j]];
                var dx = position.x - playerX;
                var dy = position.y - playerY;
                var count = torchAmbientCount(16, dx, dy) + torchAmbientCount(32, dx, dy);
                if (count) {
                    var support = torchSupportAt(position.x, position.y);
                    var offset = support === "left" ? 0.23 : (support === "right" ? 0.77 : 0.5);
                    var origin = [
                        (position.x + offset) * tileSize,
                        (position.y + (support === "floor" ? 0.30 : 0.08)) * tileSize,
                        tileSize / 2
                    ];
                    while (count-- > 0) {
                        if (torchParticles.length >= torchParticleLimit) {
                            torchParticles.splice(0, 2);
                        }
                        torchParticles.push(new TorchParticle(origin, true));
                        torchParticles.push(new TorchParticle(origin, false));
                    }
                }
            }
        }
    };

    var waterAnimation = function(sheet, data) {
        var defaults = min(sheet.width, sheet.height);
        var w = data.width || (data.height ? sheet.width : defaults);
        var h = data.height || (data.width ? sheet.height : defaults);
        var columns = sheet.width / w;
        var count = columns * sheet.height / h;
        if (!w || !h || columns % 1 || sheet.height % h || count > 1024) {
            throw new Error("Invalid water frame size");
        }
        var frames = data.frames || [];
        var length = frames.length || count;
        var sequence = [];
        var duration = 0;
        for (var i = 0; i < length; i++) {
            var entry = frames.length ? frames[i] : i;
            var index = typeof entry === "number" ? entry : entry.index;
            var ticks = (typeof entry === "object" && entry.time) || data.frametime || 1;
            if (!(index >= 0 && index < count && index % 1 === 0 && ticks > 0 && ticks % 1 === 0)) {
                throw new Error("Invalid water frame metadata");
            }
            duration += ticks;
            sequence.push({x: index % columns * w, y: floor(index / columns) * h, time: ticks, end: duration});
        }
        return {w: w, h: h, frames: sequence, duration: duration, interpolate: !!data.interpolate};
    };

    var prepareWaterArtwork = function(definition, flowing) {
        var animation = waterAnimation(definition, definition.animation);
        var reduceSize = flowing && animation.w === 32 && animation.h === 32;
        if (reduceSize) {
            animation.w = 16;
            animation.h = 16;
        }
        for (var i = 0; i < animation.frames.length; i++) {
            var frame = animation.frames[i];
            frame.runs = [];
            frame.images = {};
            frame.imageKeys = [];
            frame.strips = {};
            for (var row = 0; row < animation.h; row++) {
                var previous = null;
                for (var col = 0; col < animation.w; col++) {
                    var rgba;
                    if (reduceSize) {
                        rgba = texturePixel(definition, frame.x + 8 + col, frame.y + 8 + row);
                    } else {
                        rgba = texturePixel(definition, frame.x + col, frame.y + row);
                    }
                    if (!rgba || !rgba[3]) {
                        previous = null;
                        continue;
                    }
                    var key = rgba.join(",");
                    if (previous && previous.key === key) {
                        previous.end = col + 1;
                    } else {
                        previous = {start: col, end: col + 1, row: row, rgba: rgba, key: key};
                        frame.runs.push(previous);
                    }
                }
            }
        }
        return animation;
    };

    var waterFrameGraphics = {};
    var waterFrameImage = function(animation, frame, leftHeight, rightHeight, waterColor, direction, opaque) {
        var flat = leftHeight === rightHeight;
        var key = flat ? "flat" : leftHeight + "," + rightHeight;
        key += ":" + waterColor.join(",") + ":" + (direction || 0);
        if (frame.images[key]) {
            return frame.images[key];
        }
        var w = flat ? animation.w : animation.w * 2;
        var h = flat ? animation.h : animation.h * 2;
        var dimensions = w + "x" + h;
        var graphic = waterFrameGraphics[dimensions];
        if (graphic === undefined) {
            graphic = createGraphics(w, h, P2D);
            graphic.noSmooth();
            var canClear = typeof graphic.clear === "function";
            if (!canClear && typeof graphic.alpha === "function") {
                graphic.background(255, 255, 255, 255);
                graphic.background(0, 0, 0, 0);
                canClear = graphic.alpha(graphic.get(0, 0)) === 0;
                if (!canClear) {
                    graphic = createGraphics(w, h, P2D);
                    graphic.noSmooth();
                }
            }
            waterFrameGraphics[dimensions] = canClear ? graphic : null;
        } else if (graphic === null) {
            graphic = createGraphics(w, h, P2D);
            graphic.noSmooth();
        }
        if (typeof graphic.clear === "function") {
            graphic.clear();
        }
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var i = 0; i < frame.runs.length; i++) {
            var run = frame.runs[i];
            var rgba = run.rgba;
            var gray = rgba[0] === rgba[1] && rgba[1] === rgba[2];
            graphic.fill(gray ? rgba[0] * waterColor[0] / 255 : rgba[0],
                gray ? rgba[1] * waterColor[1] / 255 : rgba[1],
                gray ? rgba[2] * waterColor[2] / 255 : rgba[2], rgba[3] * (opaque ? 1 : 0.88));
            var u0 = run.start / animation.w;
            var u1 = run.end / animation.w;
            var v0 = run.row / animation.h;
            var v1 = (run.row + 1) / animation.h;
            if (direction) {
                var oldU0 = u0;
                var oldU1 = u1;
                if (direction < 0) {
                    u0 = 1 - v1;
                    u1 = 1 - v0;
                    v0 = oldU0;
                    v1 = oldU1;
                } else {
                    u0 = v0;
                    u1 = v1;
                    v0 = 1 - oldU1;
                    v1 = 1 - oldU0;
                }
            }
            if (flat) {
                graphic.rect(w * u0, h * v0, w * (u1 - u0), h * (v1 - v0));
            } else {
                var height0 = leftHeight + (rightHeight - leftHeight) * u0;
                var height1 = leftHeight + (rightHeight - leftHeight) * u1;
                graphic.quad(w * u0, h * (1 - height0 * (1 - v0)),
                    w * u1, h * (1 - height1 * (1 - v0)),
                    w * u1, h * (1 - height1 * (1 - v1)),
                    w * u0, h * (1 - height0 * (1 - v1)));
            }
        }
        var imageKeys = frame.imageKeys;
        if (imageKeys.length >= 32) {
            delete frame.images[imageKeys.shift()];
        }
        imageKeys.push(key);
        frame.images[key] = graphic.get();
        return frame.images[key];
    };

    var waterTint = {
        desert: [48, 135, 197],
        snowy_plains: [43, 91, 188],
        normal: [41, 114, 204]
    };

    var waterRenderDirection = function(id, x, y) {
        if (id === fallingWater) {
            return 0;
        }
        var motion = horizontalWaterMotion(x, y, id);
        return motion === 0 ? 0 : (motion > 0 ? 1 : -1);
    };

    var occludesBlockFace = function(x, y) {
        var id = blockAt(x, y);
        var type = blockTypes[id];
        if (!type || !type.solid || type.glass || type.leaves || type.stair || type.farmland || type.door ||
                type.snowLayers && type.snowLayers < 8 ||
                type.slab && !(blockStates[blockKey(x, y)] && blockStates[blockKey(x, y)].double)) {
            return false;
        }
        if (type.slab) {
            return !!(blockStates[blockKey(x, y)] && blockStates[blockKey(x, y)].double);
        }
        if (!type.shapes) {
            return true;
        }
        for (var i = 0; i < type.shapes.length; i++) {
            var shape = type.shapes[i];
            if (shape[0] <= 0 && shape[1] <= 0 && shape[2] >= 1 && shape[3] >= 1) {
                return true;
            }
        }
        return false;
    };

