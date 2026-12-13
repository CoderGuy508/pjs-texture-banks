    var WorldRenderer = function() {
        this.surface = null;
        this.gl = null;
        this.frame = null;
        this.sections = [];
        this.actor = null;
        this.fixture = false;
        this.clearFaces = [];
        this.cutoutFaces = [];
        this.crackFaces = [];
        this.cutoutPass = false;
    };

    WorldRenderer.prototype.open = function(surfaceWidth, surfaceHeight) {
        surfaceWidth = surfaceWidth || width;
        surfaceHeight = surfaceHeight || height;
        if (this.surface && this.frame.width === surfaceWidth && this.frame.height === surfaceHeight) {
            return;
        }
        for (var i = 0; i < this.sections.length; i++) {
            this.releaseSection(this.sections[i]);
        }
        this.sections.length = 0;
        var host = (function() {
            return this;
        }());
        var prototype = host.WebGLRenderingContext && host.WebGLRenderingContext.prototype;
        if (!prototype) {
            throw new Error("WebGL is unavailable.");
        }
        var originalShaderSource = prototype.shaderSource;
        var patched = false;
        prototype.shaderSource = function(shader, source) {
            if (source.indexOf("gl_FragColor = vec4(texture2D(sampler, vTexture.xy)) * frontColor;") >= 0) {
                source = source.replace("gl_FragColor = vec4(texture2D(sampler, vTexture.xy)) * frontColor;",
                    "if (texture2D(sampler, vTexture.xy).a < 0.01) discard; " +
                    "gl_FragColor = vec4(texture2D(sampler, vTexture.xy)) * frontColor;");
                patched = true;
            }
            return originalShaderSource.call(this, shader, source);
        };
        var surface;
        try {
            surface = createGraphics(surfaceWidth, surfaceHeight, P3D);
        } finally {
            prototype.shaderSource = originalShaderSource;
        }
        if (!patched) {
            throw new Error("The 3D cutout shader could not be initialized.");
        }
        var gl = surface.externals && surface.externals.context;
        if (!gl || !gl.blendFuncSeparate || !surface.externals.canvas) {
            throw new Error("The 3D canvas is unavailable.");
        }
        this.surface = surface;
        this.gl = gl;
        this.frame = {width: surfaceWidth, height: surfaceHeight, sourceImg: surface.externals.canvas};
    };

    WorldRenderer.prototype.bindTexture = function(image) {
        var bindings = image.worldTextures || (image.worldTextures = []);
        var bound = null;
        for (var bindingIndex = 0; bindingIndex < bindings.length; bindingIndex++) {
            if (bindings[bindingIndex].context === this.gl) {
                bound = bindings[bindingIndex];
                break;
            }
        }
        if (!bound) {
            bound = {width: image.width, height: image.height, sourceImg: image.sourceImg, context: this.gl};
            bindings.push(bound);
        }
        image.worldTexture = bound;
        this.surface.texture(bound);
        if (!bound.nearest) {
            var gl = this.gl;
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            bound.nearest = true;
        }
    };

    WorldRenderer.prototype.drawQuad = function(texture, points, shade, uv) {
        if (!texture || !texture.sourceImg) {
            return;
        }
        if (this.captureCrack) {
            this.captureCrackFace(points, shade);
        }
        var g = this.surface;
        if (typeof shade === "number") {
            g.fill(shade, shade, shade, 0);
        } else {
            g.fill(shade[0], shade[1], shade[2], 0);
        }
        g.beginShape(QUADS);
        this.bindTexture(texture);
        for (var i = 0; i < 4; i++) {
            var point = points[i];
            var d = point[2];
            var u = i === 1 || i === 2;
            var v = i > 1;
            g.vertex(point[0] * this.zoom + d * this.shiftX, point[1] * this.zoom + d * this.shiftY,
                -d * this.zoom, uv ? uv.length === 8 ? uv[i * 2] : uv[u ? 2 : 0] : u ? 1 : 0,
                uv ? uv.length === 8 ? uv[i * 2 + 1] : uv[v ? 3 : 1] : v ? 1 : 0);
        }
        g.endShape();
    };

    WorldRenderer.prototype.addClearFace = function(texture, points, shade, uv) {
        var style = this.actor ? this.actor.lightStyle : this.cutoutPass ? this.itemLightStyle : this.modelLightStyle;
        if (style !== undefined && style !== null && typeof shade === "number") {
            shade = faceLightShade(style, shade);
        }
        if (this.captureCrack) {
            this.captureCrackFace(points, shade);
        }
        var depth = (points[0][2] + points[1][2] + points[2][2] + points[3][2]) * 0.25;
        var faces = this.actor || this.cutoutPass ? this.cutoutFaces : this.clearFaces;
        faces.push({texture: texture, points: points, shade: shade, depth: depth, uv: uv});
    };

    var horizontalLogTextures = {};
    var horizontalLogTexture = function(name) {
        if (horizontalLogTextures[name]) {
            return horizontalLogTextures[name];
        }
        var definition = textureDefinitions[name];
        if (!definition) {
            requestTexture(name);
            return null;
        }
        var graphic = createGraphics(16, 16, P2D);
        graphic.background(0, 0, 0, 0);
        graphic.noStroke();
        for (var y = 0; y < 16; y++) {
            for (var x = 0; x < 16; x++) {
                var pixel = texturePixel(definition, y, 15 - x);
                if (pixel && pixel[3] > 0) {
                    graphic.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    graphic.rect(x, y, 1, 1);
                }
            }
        }
        horizontalLogTextures[name] = graphic.get();
        return horizontalLogTextures[name];
    };

    WorldRenderer.prototype.buildSection = function(section, chunkX, sectionY) {
        var size = 16;
        var cols = chunkSize;
        var rows = subchunkSize;
        var atlas = null;
        var runs = [];
        var previous = {};
        var incomplete = false;
        for (var row = 0; row < rows; row++) {
            var current = {};
            var column = 0;
            while (column < cols) {
                var first = column;
                var id = section.blocks[row * cols + column] || 0;
                if (!worldMeshAt(id, chunkX * cols + column, sectionY * rows + row)) {
                    column++;
                    continue;
                }
                if (!atlas) {
                    atlas = createGraphics(cols * size, rows * size, P2D);
                    atlas.noSmooth();
                    atlas.background(80);
                }
                while (column < cols && worldMeshAt(id, chunkX * cols + column, sectionY * rows + row)) {
                    var bx = chunkX * cols + column;
                    var by = sectionY * rows + row;
                    var name = blockTypes[id].texture;
                    var logState = blockTypes[id].log && blockStates[blockKey(bx, by)];
                    var face = logState && logState.axis === "x" ? horizontalLogTexture(name) : textures[name];
                    if (face) {
                        atlas.image(face, column * size, row * size, size, size);
                    } else {
                        requestTexture(name);
                        incomplete = true;
                    }
                    if (id === 1) {
                        var overlay = tintedTexture("grass_block_side_overlay", biomeTint(bx, by, false));
                        if (overlay) {
                            atlas.image(overlay, column * size, row * size, size, size);
                        } else {
                            requestTexture("grass_block_side_overlay");
                            incomplete = true;
                        }
                    }
                    column++;
                    id = section.blocks[row * cols + column] || 0;
                }
                var key = first + "," + column;
                var rect = previous[key];
                if (rect) {
                    rect.bottom = row + 1;
                } else {
                    rect = {left: first, right: column, top: row, bottom: row + 1};
                    runs.push(rect);
                }
                current[key] = rect;
            }
            previous = current;
        }
        return {atlas: atlas ? {width: atlas.width, height: atlas.height, sourceImg: atlas.externals.canvas} : null,
            runs: runs, revision: section.meshRevision, retry: incomplete ? millis() + 500 : 0};
    };

    WorldRenderer.prototype.releaseSection = function(section) {
        var cached = section.mesh;
        if (cached && cached.atlas && cached.atlas.worldTextures) {
            var bindings = cached.atlas.worldTextures;
            for (var i = bindings.length - 1; i >= 0; i--) {
                if (bindings[i].context === this.gl) {
                    this.gl.deleteTexture(bindings[i].__texture);
                    bindings.splice(i, 1);
                }
            }
        }
        section.mesh = null;
    };

    WorldRenderer.prototype.warmSection = function() {
        if (!player) {
            return;
        }
        var centerX = player.x + player.w / 2;
        var centerY = player.y + player.h / 2;
        var pad = 3 * tileSize;
        var left = floor((centerX - width / 2.8 - pad) / (chunkSize * tileSize));
        var right = floor((centerX + width / 2.8 + pad) / (chunkSize * tileSize));
        var top = floor((centerY - height / 2.8 - pad) / (subchunkSize * tileSize));
        var bottom = floor((centerY + height / 2.8 + pad) / (subchunkSize * tileSize));
        for (var x = left; x <= right; x++) {
            var chunk = chunks[x];
            if (!chunk) {
                continue;
            }
            for (var y = top; y <= bottom; y++) {
                var section = chunk.subchunks[y];
                if (section && section.blockCount && !section.mesh) {
                    section.mesh = this.buildSection(section, x, y);
                    this.sections.push(section);
                    return;
                }
            }
        }
    };

    WorldRenderer.prototype.drawSection = function(section, chunkX, sectionY, bounds) {
        var cached = section.mesh;
        if (!cached || cached.revision !== section.meshRevision || (cached.retry && millis() >= cached.retry)) {
            if (!cached) {
                this.sections.push(section);
            }
            this.releaseSection(section);
            cached = this.buildSection(section, chunkX, sectionY);
            section.mesh = cached;
        }
        var x = chunkX * chunkSize;
        var y = sectionY * subchunkSize;
        for (var i = 0; i < cached.runs.length; i++) {
            var rect = cached.runs[i];
            var left = max(rect.left, bounds.left - x);
            var top = max(rect.top, bounds.top - y);
            var right = min(rect.right, bounds.right + 1 - x);
            var bottom = min(rect.bottom, bounds.bottom + 1 - y);
            for (var row = top; row < bottom; row++) {
                var column = left;
                while (column < right) {
                    var style = lightStyleAt(x + column, y + row);
                    var end = column + 1;
                    while (end < right && lightStyleAt(x + end, y + row) === style) {
                        end++;
                    }
                    var x0 = (x + column) * tileSize - camera.x;
                    var x1 = (x + end) * tileSize - camera.x;
                    var y0 = (y + row) * tileSize - camera.y;
                    var y1 = y0 + tileSize;
                    this.drawQuad(cached.atlas, [[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],
                        faceLightShade(style, 255),
                        [column / chunkSize, row / subchunkSize, end / chunkSize, (row + 1) / subchunkSize]);
                    column = end;
                }
            }
        }
    };

    WorldRenderer.prototype.blockFaces = function(id, x, y, view) {
        var bx = x * tileSize - camera.x;
        var by = y * tileSize - camera.y;
        var right = bx + tileSize;
        var bottom = by + tileSize;
        var depth = tileSize;
        var type = blockTypes[id];
        var left = blockAt(x - 1, y);
        var rightId = blockAt(x + 1, y);
        var above = blockAt(x, y - 1);
        var below = blockAt(x, y + 1);
        var sideTexture;
        var glass = type.glass;
        var liquid = isWater(id) || isLava(id);
        var molten = isLava(id);
        var leaves = type.leaves;
        var tree = naturalTreeAt(x, y);
        var opacity = tree && treeFadeLevels[tree] !== undefined ? treeFadeLevels[tree] : 1;
        var fading = opacity < 0.995;
        var logState = type.log && blockStates[blockKey(x, y)];
        var horizontalLog = logState && logState.axis === "x";
        if (liquid) {
            var direction = molten ? 0 : waterRenderDirection(id, x, y);
            var name = molten ? (id === fallingLava || id !== lavaSource ? "lava_flow" : "lava_still") :
                id === fallingWater || direction ? "water_flow" : "water_still";
            var animation = textures[name];
            if (animation) {
                var tick = simulationTicks % animation.duration;
                var index = 0;
                while (tick >= animation.frames[index].end) {
                    index++;
                }
                var tintColor = molten ? [255, 255, 255] : waterTint[getBiomeId(x, y)] || waterTint.normal;
                sideTexture = waterFrameImage(animation, animation.frames[index], 1, 1, tintColor, direction, molten);
            } else {
                requestTexture(name);
                sideTexture = this.waterFallback;
            }
            var topLeft = bottom - tileSize * (molten ? lavaCornerHeight(id, x, y, -1) : waterCornerHeight(id, x, y, -1));
            var topRight = bottom - tileSize * (molten ? lavaCornerHeight(id, x, y, 1) : waterCornerHeight(id, x, y, 1));
            var drawLiquidFace = molten ? this.drawQuad : this.addClearFace;
            drawLiquidFace.call(this, sideTexture, [[bx,topLeft,0],[right,topRight,0],[right,bottom,0],[bx,bottom,0]], faceLightShade(lightStyleAt(x, y), 255));
            var surfaceTouchesCeiling = max(topLeft, topRight) <= by + tileSize * 0.0001;
            if (!(molten ? isLava(above) : isWater(above)) &&
                    (!surfaceTouchesCeiling || !occludesBlockFace(x, y - 1)) && min(topLeft, topRight) > view.y) {
                drawLiquidFace.call(this, sideTexture, [[bx,topLeft,depth],[right,topRight,depth],[right,topRight,0],[bx,topLeft,0]], faceLightShade(exposedFaceLight(x, y - 1), 230));
            }
            if (bottom < view.y && !(molten ? isLava(below) : isWater(below)) && !occludesBlockFace(x, y + 1)) {
                drawLiquidFace.call(this, sideTexture, [[bx,bottom,0],[right,bottom,0],[right,bottom,depth],[bx,bottom,depth]],
                    faceLightShade(exposedFaceLight(x, y + 1), 151));
            }
            if (right < view.x && !(molten ? isLava(rightId) : isWater(rightId)) && !occludesBlockFace(x + 1, y)) {
                drawLiquidFace.call(this, sideTexture, [[right,topRight,0],[right,topRight,depth],[right,bottom,depth],[right,bottom,0]], faceLightShade(exposedFaceLight(x + 1, y), 209));
            } else if (bx > view.x && !(molten ? isLava(left) : isWater(left)) && !occludesBlockFace(x - 1, y)) {
                drawLiquidFace.call(this, sideTexture, [[bx,topLeft,depth],[bx,topLeft,0],[bx,bottom,0],[bx,bottom,depth]], faceLightShade(exposedFaceLight(x - 1, y), 209));
            }
            return;
        }
        if (glass || leaves) {
            var leafTint = leaves && leaves.foliage;
            sideTexture = leafTint ?
                tintedTexture(type.texture, leafTint === true ? biomeTint(x, y, true) : leafTint) : textures[type.texture];
            if (!sideTexture) {
                requestTexture(type.texture);
                return;
            }
            if (fading) {
                sideTexture = fadedTreeTexture(sideTexture, opacity);
            }
            if (leaves) {
                this.addClearFace(sideTexture, [[bx,by,depth],[right,by,depth],[right,bottom,depth],[bx,bottom,depth]], faceLightShade(lightStyleAt(x, y), 255));
            }
            this.addClearFace(sideTexture, [[bx,by,0],[right,by,0],[right,bottom,0],[bx,bottom,0]], faceLightShade(lightStyleAt(x, y), 255));
        } else {
            sideTexture = textures[horizontalLog ? type.topTexture : type.sideTexture || type.texture];
            if (!worldMeshAt(id, x, y)) {
                var furnace = id === furnaceBlockId ? furnaceData(x, y) : null;
                var frontName = furnace && furnace.burn > 0 ? "furnace_front_on" : type.texture;
                var frontTexture = horizontalLog ? horizontalLogTexture(type.texture) : textures[frontName];
                if (frontTexture) {
                    var drawFront = fading ? this.addClearFace : this.drawQuad;
                    if (fading && tree) {
                        this.addClearFace(fadedTreeTexture(frontTexture, opacity),
                            [[right,by,depth],[bx,by,depth],[bx,bottom,depth],[right,bottom,depth]],
                            faceLightShade(lightStyleAt(x, y), 255));
                    }
                    drawFront.call(this, fading ? fadedTreeTexture(frontTexture, opacity) : frontTexture,
                        [[bx,by,0],[right,by,0],[right,bottom,0],[bx,bottom,0]], faceLightShade(lightStyleAt(x, y), 255));
                } else {
                    requestTexture(frontName);
                }
            }
        }
        var transparent = glass || leaves || fading;
        if (fading && !leaves) {
            sideTexture = fadedTreeTexture(sideTexture, opacity);
        }
        var draw = transparent ? this.addClearFace : this.drawQuad;
        if (right < view.x && !treeFaceOccluded(x + 1, y, tree) && (!glass || rightId !== id)) {
            draw.call(this, sideTexture, [[right,by,0],[right,by,depth],[right,bottom,depth],[right,bottom,0]], faceLightShade(exposedFaceLight(x + 1, y), 184));
        } else if (bx > view.x && !treeFaceOccluded(x - 1, y, tree) && (!glass || left !== id)) {
            draw.call(this, sideTexture, [[bx,by,depth],[bx,by,0],[bx,bottom,0],[bx,bottom,depth]], faceLightShade(exposedFaceLight(x - 1, y), 184));
        }
        if (by > view.y && !treeFaceOccluded(x, y - 1, tree) && (!glass || above !== id)) {
            var topTexture = glass || leaves ? sideTexture : horizontalLog ? horizontalLogTexture(type.texture) :
                textures[type.topTexture || type.texture];
            if (fading && !leaves) {
                topTexture = fadedTreeTexture(topTexture, opacity);
            }
            if (id === 1) {
                topTexture = tintedTexture("grass_block_top", biomeTint(x, y, false)) || sideTexture;
            }
            draw.call(this, topTexture || sideTexture, [[bx,by,depth],[right,by,depth],[right,by,0],[bx,by,0]], faceLightShade(exposedFaceLight(x, y - 1), 231));
        } else if (bottom < view.y && !treeFaceOccluded(x, y + 1, tree) && (!glass || below !== id)) {
            var bottomTexture = glass || leaves ? sideTexture : horizontalLog ? horizontalLogTexture(type.texture) :
                textures[type.bottomTexture || type.texture];
            if (fading && !leaves) {
                bottomTexture = fadedTreeTexture(bottomTexture, opacity);
            }
            draw.call(this, bottomTexture || sideTexture, [[bx,bottom,0],[right,bottom,0],[right,bottom,depth],[bx,bottom,depth]], faceLightShade(exposedFaceLight(x, y + 1), 151));
        }
    };

    WorldRenderer.prototype.drawLadder = function(x, y) {
        var texture = textures.ladder;
        if (!texture) {
            requestTexture("ladder");
            return;
        }
        var state = getBlockState(x, y);
        var rightWall = !state || state.support === "right";
        var wallX = (x + (rightWall ? 1 - 1 / 32 : 1 / 32)) * tileSize - camera.x;
        var top = y * tileSize - camera.y;
        var previousStyle = this.modelLightStyle;
        this.modelLightStyle = lightStyleAt(x, y);
        this.itemModel(itemTypes.ladder, texture, function(u, v, depth) {
            return [wallX + depth * tileSize * (rightWall ? -1 : 1),
                top + v * tileSize, (rightWall ? u : 1 - u) * tileSize];
        });
        this.modelLightStyle = previousStyle;
    };

    WorldRenderer.prototype.drawDoor = function(id, x, y, view) {
        var state = blockStates[blockKey(x, y)];
        var name = blockTypes[id].doorTexture + (state && state.upper ? "_top" : "_bottom");
        var texture = textures[name];
        if (!texture) {
            requestTexture(name);
            return;
        }
        var left = x * tileSize - camera.x;
        var right = left + tileSize;
        var top = y * tileSize - camera.y;
        var bottom = top + tileSize;
        var thick = tileSize * 3 / 16;
        if (state && state.open) {
            var uv = state.hingeLeft ? null : [1, 0, 0, 1];
            this.addClearFace(texture, [[left,top,0],[right,top,0],[right,bottom,0],[left,bottom,0]], 255, uv);
            var edge = view.x > right ? right : left;
            this.addClearFace(texture, [[edge,top,0],[edge,top,thick],[edge,bottom,thick],[edge,bottom,0]],
                194, [0, 0, 3 / 16, 1]);
            return;
        }
        var leftEdge = !state || state.edgeLeft !== false;
        var stripLeft = leftEdge ? left : right - thick;
        var stripRight = stripLeft + thick;
        var side = leftEdge ? stripRight : stripLeft;
        this.addClearFace(texture, [[side,top,0],[side,top,tileSize],[side,bottom,tileSize],[side,bottom,0]],
            217, leftEdge ? null : [1, 0, 0, 1]);
        this.addClearFace(texture, [[stripLeft,top,0],[stripRight,top,0],[stripRight,bottom,0],[stripLeft,bottom,0]],
            255, leftEdge ? [0, 0, 3 / 16, 1] : [13 / 16, 0, 1, 1]);
    };

    WorldRenderer.prototype.drawPlant = function(id, x, y) {
        var type = blockTypes[id];
        var name = type.texture;
        var texture = id === 22 ? tintedTexture(name, biomeTint(x, y, false)) : textures[name];
        if (!texture) {
            requestTexture(name);
            return;
        }
        var bx = x * tileSize - camera.x;
        var by = y * tileSize - camera.y + (type.cropAge !== undefined ? tileSize / 16 : 0);
        var right = bx + tileSize;
        var bottom = by + tileSize;
        this.addClearFace(texture, [[bx,by,0],[right,by,tileSize],[right,bottom,tileSize],[bx,bottom,0]], 255);
        this.addClearFace(texture, [[bx,by,tileSize],[right,by,0],[right,bottom,0],[bx,bottom,tileSize]], 226);
    };

    var enchantingBookAnimations = {};
    WorldRenderer.prototype.drawEnchantingBook = function(x, y) {
        var texture = textures.enchanting_book_sheet;
        if (!texture) {
            requestTexture("enchanting_book_sheet");
            return;
        }
        var key = blockKey(x, y);
        if (!enchantingBookAnimations[key] && Object.keys(enchantingBookAnimations).length >= 256) {
            enchantingBookAnimations = {};
        }
        var state = enchantingBookAnimations[key] || (enchantingBookAnimations[key] = {openness: 0, tick: -1, yaw: 0});
        var dx = player.x + player.w / 2 - (x + 0.5) * tileSize;
        var dy = player.y + player.h / 2 - (y + 0.5) * tileSize;
        var near = dx * dx + dy * dy < 9 * tileSize * tileSize && player.health > 0;
        if (state.tick !== simulationTicks) {
            state.tick = simulationTicks;
            state.openness = constrain(state.openness + (near ? 0.1 : -0.1), 0, 1);
            var targetYaw = near ? (dx < 0 ? -65 : 65) : state.yaw + 2;
            state.yaw += (targetYaw - state.yaw) * 0.12;
        }
        var centerX = (x + 0.5) * tileSize - camera.x;
        var centerY = (y + 0.05 + sin(simulationTicks * 5) * 0.015) * tileSize - camera.y;
        var centerZ = tileSize * 0.5;
        var cosine = cos(state.yaw);
        var sine = sin(state.yaw);
        var spread = 12 + 65 * state.openness;
        var point = function(across, height, depth) {
            return [centerX + across * cosine - depth * sine, centerY + height,
                centerZ + across * sine + depth * cosine];
        };
        var halfDepth = tileSize * 0.27;
        var pageWidth = tileSize * 0.33;
        var outerX = pageWidth * sin(spread);
        var outerY = -pageWidth * cos(spread);
        this.modelLightStyle = lightStyleAt(x, y);
        for (var side = -1; side <= 1; side += 2) {
            this.addClearFace(texture, [point(0, 0, -halfDepth), point(side * outerX, outerY, -halfDepth),
                point(side * outerX, outerY, halfDepth), point(0, 0, halfDepth)], 255, [0, 0, 10 / 64, 10 / 32]);
            this.addClearFace(texture, [point(0, -0.005 * tileSize, -halfDepth * 0.9),
                point(side * outerX * 0.9, outerY - 0.005 * tileSize, -halfDepth * 0.9),
                point(side * outerX * 0.9, outerY - 0.005 * tileSize, halfDepth * 0.9),
                point(0, -0.005 * tileSize, halfDepth * 0.9)], 255, [1 / 64, 10 / 32, 6 / 64, 19 / 32]);
        }
        if (state.openness > 0.1) {
            var turn = sin(simulationTicks * 4) * 45;
            var pageX = pageWidth * sin(turn);
            var pageY = -pageWidth * cos(turn);
            this.addClearFace(texture, [point(0, -0.005 * tileSize, -halfDepth * 0.9),
                point(pageX, pageY, -halfDepth * 0.9), point(pageX, pageY, halfDepth * 0.9),
                point(0, -0.005 * tileSize, halfDepth * 0.9)], 255, [1 / 64, 10 / 32, 6 / 64, 19 / 32]);
        }
        this.modelLightStyle = null;
    };

    WorldRenderer.prototype.drawAnvilModel = function(id, gx, gy, style, view) {
        var side = textures.anvil;
        var top = textures[blockTypes[id].topTexture];
        if (!side || !top) {
            requestTexture("anvil");
            requestTexture(blockTypes[id].topTexture);
            return;
        }
        var parts = [[2 / 16, 12 / 16, 14 / 16, 1, 2 / 16, 14 / 16],
            [3 / 16, 11 / 16, 13 / 16, 12 / 16, 4 / 16, 12 / 16],
            [4 / 16, 6 / 16, 12 / 16, 11 / 16, 6 / 16, 10 / 16],
            [0, 0, 1, 6 / 16, 3 / 16, 13 / 16]];
        for (var i = 0; i < parts.length; i++) {
            var part = parts[i];
            var left = gx + part[0] * tileSize;
            var right = gx + part[2] * tileSize;
            var upper = gy + part[1] * tileSize;
            var lower = gy + part[3] * tileSize;
            var front = part[4] * tileSize;
            var back = part[5] * tileSize;
            this.drawQuad(side, [[left,upper,front],[right,upper,front],[right,lower,front],[left,lower,front]],
                faceLightShade(style, 255), [part[0], part[1], part[2], part[3]]);
            if (right < view.x) {
                this.drawQuad(side, [[right,upper,front],[right,upper,back],[right,lower,back],[right,lower,front]],
                    faceLightShade(style, 184), [part[4], part[1], part[5], part[3]]);
            } else if (left > view.x) {
                this.drawQuad(side, [[left,upper,back],[left,upper,front],[left,lower,front],[left,lower,back]],
                    faceLightShade(style, 184), [part[4], part[1], part[5], part[3]]);
            }
            if (upper > view.y) {
                this.drawQuad(i === parts.length - 1 ? top : side,
                    [[left,upper,back],[right,upper,back],[right,upper,front],[left,upper,front]], faceLightShade(style, 231));
            }
        }
    };

    WorldRenderer.prototype.drawChest = function(x, y, view) {
        var chest = chestAt(x, y);
        if (!chest) {
            return;
        }
        var textureName = chest.partner ? (chest.partner > 0 ? "chest_right" : "chest_left") : "chest_normal";
        var texture = textures[textureName];
        if (!texture) {
            requestTexture(textureName);
            return;
        }
        var renderer = this;
        var left = (x + (chest.partner < 0 ? 0 : 1 / 16)) * tileSize - camera.x;
        var right = (x + (chest.partner > 0 ? 1 : 15 / 16)) * tileSize - camera.x;
        var baseTop = (y + 7 / 16) * tileSize - camera.y;
        var bottom = (y + 1) * tileSize - camera.y;
        var front = tileSize / 16;
        var back = tileSize * 15 / 16;
        var faceWidth = chest.partner ? 15 : 14;
        var light = lightStyleAt(x, y);
        var hingeY = baseTop;
        var hingeZ = back;
        var progress = chest.lid || 0;
        var angle = 90 * (1 - (1 - progress) * (1 - progress) * (1 - progress));
        var rotatePoint = function(point) {
            var dy = point[1] - hingeY;
            var dz = point[2] - hingeZ;
            return [point[0], hingeY + dy * cos(angle) + dz * sin(angle),
                hingeZ - dy * sin(angle) + dz * cos(angle)];
        };
        var face = function(points, u, v, w, h, shade, moving) {
            if (moving) {
                for (var i = 0; i < points.length; i++) {
                    points[i] = rotatePoint(points[i]);
                }
            }
            renderer.drawQuad(texture, points, faceLightShade(light, shade), [u / 64, v / 64, (u + w) / 64, (v + h) / 64]);
        };
        var cube = function(y0, y1, atlasY, moving) {
            var height = moving ? 5 : 10;
            face([[left,y0,front],[right,y0,front],[right,y1,front],[left,y1,front]], 14, atlasY + 14, faceWidth, height, 255, moving);
            if (right < view.x && chest.partner <= 0) {
                face([[right,y0,front],[right,y0,back],[right,y1,back],[right,y1,front]], 14 + faceWidth, atlasY + 14, 14, height, 185, moving);
            } else if (left > view.x && chest.partner >= 0) {
                face([[left,y0,back],[left,y0,front],[left,y1,front],[left,y1,back]], 0, atlasY + 14, 14, height, 185, moving);
            }
            face([[left,y0,back],[right,y0,back],[right,y0,front],[left,y0,front]], 14 + faceWidth, atlasY, faceWidth, 14, 231, moving);
            if (moving && progress > 0) {
                face([[left,y1,front],[right,y1,front],[right,y1,back],[left,y1,back]], 14, atlasY, faceWidth, 14, 170, true);
            }
        };
        cube(baseTop, bottom, 19, false);
        if (progress > 0) {
            var inside = bottom - tileSize / 16;
            face([[left,inside,back],[right,inside,back],[right,inside,front],[left,inside,front]],
                14, 0, faceWidth, 14, 150, false);
        }
        cube((y + 2 / 16) * tileSize - camera.y, baseTop, 0, true);
        var latchLeft = chest.partner > 0 ? right - tileSize / 16 : chest.partner < 0 ? left : (left + right) / 2 - tileSize / 16;
        var latchRight = chest.partner ? latchLeft + tileSize / 16 : latchLeft + tileSize * 2 / 16;
        var latchTop = (y + 5 / 16) * tileSize - camera.y;
        var latchBottom = (y + 9 / 16) * tileSize - camera.y;
        face([[latchLeft,latchTop,0],[latchRight,latchTop,0],[latchRight,latchBottom,0],[latchLeft,latchBottom,0]],
            chest.partner < 0 ? 2 : 1, 1, chest.partner ? 1 : 2, 4, 255, true);
        if (!chest.partner || chest.partner > 0) {
            face([[latchLeft,latchTop,front],[latchLeft,latchTop,0],[latchLeft,latchBottom,0],[latchLeft,latchBottom,front]],
                0, 1, 1, 4, 185, true);
        }
        if (!chest.partner || chest.partner < 0) {
            face([[latchRight,latchTop,0],[latchRight,latchTop,front],[latchRight,latchBottom,front],[latchRight,latchBottom,0]],
                3, 1, 1, 4, 185, true);
        }
        face([[latchLeft,latchTop,front],[latchRight,latchTop,front],[latchRight,latchTop,0],[latchLeft,latchTop,0]],
            chest.partner < 0 ? 2 : 1, 0, chest.partner ? 1 : 2, 1, 230, true);
    };

    WorldRenderer.prototype.drawBed = function(id, x, y, view) {
        var type = blockTypes[id];
        var topTexture = textures[type.topTexture];
        var sideTexture = textures[type.texture];
        var legTexture = textures.oak_planks;
        if (!topTexture || !sideTexture || !legTexture) {
            requestTexture(type.topTexture);
            requestTexture(type.texture);
            requestTexture("oak_planks");
            return;
        }
        var left = x * tileSize - camera.x;
        var right = left + tileSize;
        var top = (y + 7 / 16) * tileSize - camera.y;
        var underside = (y + 13 / 16) * tileSize - camera.y;
        var bottom = (y + 1) * tileSize - camera.y;
        var z = tileSize;
        var light = lightStyleAt(x, y);
        var state = blockStates[blockKey(x, y)];
        var direction = state && state.bedOffset || 1;
        var headOnRight = type.bedHead ? direction > 0 : direction < 0;
        var topUv = headOnRight ? [1, 1, 1, 0, 0, 0, 0, 1] : [0, 0, 0, 1, 1, 1, 1, 0];
        var sideUv = headOnRight ? [1, 0, 0, 1] : [0, 0, 1, 1];
        this.drawQuad(sideTexture, [[left,top,0], [right,top,0], [right,underside,0], [left,underside,0]],
            faceLightShade(light, 255), sideUv);
        if (top > view.y) {
            this.drawQuad(topTexture, [[left,top,z], [right,top,z], [right,top,0], [left,top,0]],
                faceLightShade(light, 231), topUv);
        }
        var outerRight = direction < 0;
        var outerX = outerRight ? right : left;
        if (outerRight && right < view.x || !outerRight && left > view.x) {
            this.drawQuad(sideTexture, [[outerX,top,0], [outerX,top,z], [outerX,underside,z], [outerX,underside,0]],
                faceLightShade(light, 185), sideUv);
        }
        var legLeft = outerRight ? right - 3 / 16 * tileSize : left;
        var legRight = outerRight ? right : left + 3 / 16 * tileSize;
        for (var legIndex = 0; legIndex < 2; legIndex++) {
            var front = legIndex === 0 ? 0 : 13 / 16 * z;
            var back = front + 3 / 16 * z;
            this.drawQuad(legTexture, [[legLeft,underside,front], [legRight,underside,front],
                [legRight,bottom,front], [legLeft,bottom,front]], faceLightShade(light, 210), [0, 0, 3 / 16, 3 / 16]);
            if (legRight < view.x) {
                this.drawQuad(legTexture, [[legRight,underside,front], [legRight,underside,back],
                    [legRight,bottom,back], [legRight,bottom,front]], faceLightShade(light, 180), [0, 0, 3 / 16, 3 / 16]);
            } else if (legLeft > view.x) {
                this.drawQuad(legTexture, [[legLeft,underside,back], [legLeft,underside,front],
                    [legLeft,bottom,front], [legLeft,bottom,back]], faceLightShade(light, 180), [0, 0, 3 / 16, 3 / 16]);
            }
        }
    };

    WorldRenderer.prototype.drawShapedBlock = function(id, x, y, view) {
        var type = blockTypes[id];
        var texture = textures[type.texture];
        if (!texture) {
            requestTexture(type.texture);
            return;
        }
        var shapes = type.farmland ? [[0, 1 / 16, 1, 1]] :
            type.snowLayers ? [[0, 1 - type.snowLayers / 8, 1, 1]] : blockShapes(x, y);
        if (type.fence) {
            shapes = [[0.375, 0, 0.625, 1]];
            for (var fenceSide = -1; fenceSide <= 1; fenceSide += 2) {
                var neighbor = blockTypes[blockAt(x + fenceSide, y)];
                if (neighbor.fence || neighbor.fenceGate || neighbor.solid && !neighbor.shapes) {
                    var start = fenceSide < 0 ? 0 : 0.625;
                    var end = fenceSide < 0 ? 0.375 : 1;
                    shapes.push([start, 0.25, end, 0.4375], [start, 0.625, end, 0.8125]);
                }
            }
        } else if (type.fenceGate) {
            var gateState = blockStates[blockKey(x, y)];
            shapes = gateState && gateState.open ? [[0, 0.125, 0.125, 1], [0.875, 0.125, 1, 1]] :
                [[0, 0.125, 0.125, 1], [0.875, 0.125, 1, 1], [0.125, 0.25, 0.875, 0.4375], [0.125, 0.625, 0.875, 0.8125]];
        }
        var gx = x * tileSize - camera.x;
        var gy = y * tileSize - camera.y;
        var frontZ = type.fence || type.fenceGate ? tileSize * 0.375 : 0;
        var z = type.fence || type.fenceGate ? tileSize * 0.625 : tileSize;
        var topName = type.topTexture || type.texture;
        var topTexture = textures[topName] || texture;
        if (!textures[topName]) {
            requestTexture(topName);
        }
        var bottomTexture = textures[type.bottomTexture || type.texture] || texture;
        var sideTexture = textures[type.sideTexture || type.texture] || texture;
        var covered = function(box, index, side) {
            var outer = side === 0 ? box[0] === 0 : side === 1 ? box[2] === 1 :
                side === 2 ? box[1] === 0 : box[3] === 1;
            var dx = side === 0 ? -1 : side === 1 ? 1 : 0;
            var dy = side === 2 ? -1 : side === 3 ? 1 : 0;
            var candidates = shapes;
            if (outer) {
                if (occludesBlockFace(x + dx, y + dy)) {
                    return true;
                }
                var neighborId = blockAt(x + dx, y + dy);
                var neighborType = blockTypes[neighborId];
                if (!neighborType || neighborType.glass || neighborType.leaves ||
                        !(neighborType.slab || neighborType.stair || neighborType.snowLayers || neighborType.farmland)) {
                    return false;
                }
                candidates = neighborType.farmland ? [[0, 1 / 16, 1, 1]] :
                    neighborType.snowLayers ? [[0, 1 - neighborType.snowLayers / 8, 1, 1]] :
                    blockShapes(x + dx, y + dy);
            }
            for (var j = 0; j < candidates.length; j++) {
                if (!outer && j === index) {
                    continue;
                }
                var other = candidates[j];
                var touching = side === 0 ? (outer ? other[2] === 1 : other[2] === box[0]) :
                    side === 1 ? (outer ? other[0] === 0 : other[0] === box[2]) :
                    side === 2 ? (outer ? other[3] === 1 : other[3] === box[1]) :
                    (outer ? other[1] === 0 : other[1] === box[3]);
                var spans = side < 2 ? other[1] <= box[1] && other[3] >= box[3] :
                    other[0] <= box[0] && other[2] >= box[2];
                if (touching && spans) {
                    return true;
                }
            }
            return false;
        };
        for (var i = 0; i < shapes.length; i++) {
            var box = shapes[i];
            var left = gx + box[0] * tileSize;
            var right = gx + box[2] * tileSize;
            var top = gy + box[1] * tileSize;
            var bottom = gy + box[3] * tileSize;
            this.drawQuad(texture, [[left,top,frontZ],[right,top,frontZ],[right,bottom,frontZ],[left,bottom,frontZ]], faceLightShade(lightStyleAt(x, y), 255), box);
            var sideUV = [0, box[1], 1, box[3]];
            if (right < view.x && !covered(box, i, 1)) {
                this.drawQuad(sideTexture, [[right,top,frontZ],[right,top,z],[right,bottom,z],[right,bottom,frontZ]], faceLightShade(box[2] === 1 ? exposedFaceLight(x + 1, y) : lightStyleAt(x, y), 184), sideUV);
            } else if (left > view.x && !covered(box, i, 0)) {
                this.drawQuad(sideTexture, [[left,top,z],[left,top,frontZ],[left,bottom,frontZ],[left,bottom,z]], faceLightShade(box[0] === 0 ? exposedFaceLight(x - 1, y) : lightStyleAt(x, y), 184), sideUV);
            }
            var capUV = [box[0], 0, box[2], 1];
            if (top > view.y && !covered(box, i, 2)) {
                this.drawQuad(topTexture, [[left,top,z],[right,top,z],[right,top,frontZ],[left,top,frontZ]], faceLightShade(box[1] === 0 ? exposedFaceLight(x, y - 1) : lightStyleAt(x, y), 231), capUV);
            } else if (bottom < view.y && !covered(box, i, 3)) {
                this.drawQuad(bottomTexture, [[left,bottom,frontZ],[right,bottom,frontZ],[right,bottom,z],[left,bottom,z]], faceLightShade(box[3] === 1 ? exposedFaceLight(x, y + 1) : lightStyleAt(x, y), 151), capUV);
            }
        }
    };

    WorldRenderer.prototype.actorQuad = function(texture, origin, across, down, w, h, scale, shade) {
        if (!texture) {
            return;
        }
        var actor = this.actor;
        var point = function(u, v) {
            var x = (origin[0] + (u * across[0] + v * down[0]) * scale) * actor.unit;
            var y = (origin[1] + (u * across[1] + v * down[1]) * scale) * actor.unit;
            return [actor.x + x * actor.cosine - y * actor.sine,
                actor.y + x * actor.sine + y * actor.cosine,
                tileSize * 0.54 - (origin[2] + (u * (across[2] || 0) + v * (down[2] || 0)) * scale) * actor.unit];
        };
        this.addClearFace(texture, [point(0,0),point(w,0),point(w,h),point(0,h)], shade === undefined ? 255 : shade);
    };

    WorldRenderer.prototype.itemModel = function(type, texture, itemPosition) {
        var block = type.block !== undefined ? blockTypes[type.block] : null;
        var cube = block && block.solid && !block.plant && !block.depthModel && !block.door &&
            !block.stair && !block.slab && !block.snowLayers && !block.bed && !block.fence && !block.fenceGate;
        var thickness = cube || block && block.heavyCore ? 1 : 1 / 16;
        var emitItemFace = function(renderer, image, coordinates, shade, uv) {
            var points = [];
            for (var i = 0; i < coordinates.length; i++) {
                points.push(itemPosition(coordinates[i][0], coordinates[i][1], coordinates[i][2] * thickness));
            }
            renderer.addClearFace(image, points, shade, uv);
        };
        if (block && block.chest) {
            var atlas = textures.chest_normal;
            if (!atlas) {
                requestTexture("chest_normal");
                return;
            }
            var chestBox = function(renderer, y0, y1, atlasY, height) {
                var x0 = 1 / 16;
                var x1 = 15 / 16;
                var z0 = -7 / 16;
                var z1 = 7 / 16;
                emitItemFace(renderer, atlas, [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]], 255, [14 / 64, (atlasY + 14) / 64, 28 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1]], 220, [42 / 64, (atlasY + 14) / 64, 56 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]], 185, [0, (atlasY + 14) / 64, 14 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]], 185, [28 / 64, (atlasY + 14) / 64, 42 / 64, (atlasY + 14 + height) / 64]);
                emitItemFace(renderer, atlas, [[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0]], 230, [28 / 64, atlasY / 64, 42 / 64, (atlasY + 14) / 64]);
                emitItemFace(renderer, atlas, [[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]], 160, [14 / 64, atlasY / 64, 28 / 64, (atlasY + 14) / 64]);
            };
            chestBox(this, 7 / 16, 1, 19, 10);
            chestBox(this, 2 / 16, 7 / 16, 0, 5);
            emitItemFace(this, atlas, [[7 / 16,5 / 16,-0.5],[9 / 16,5 / 16,-0.5],[9 / 16,9 / 16,-0.5],[7 / 16,9 / 16,-0.5]], 255, [1 / 64, 1 / 64, 3 / 64, 5 / 64]);
            return;
        }
        if (block && block.heavyCore) {
            var sideUv = [0, 0.5, 0.5, 1];
            emitItemFace(this, texture, [[0.25,0.25,-0.25],[0.75,0.25,-0.25],[0.75,0.75,-0.25],[0.25,0.75,-0.25]], 255, sideUv);
            emitItemFace(this, texture, [[0.75,0.25,0.25],[0.25,0.25,0.25],[0.25,0.75,0.25],[0.75,0.75,0.25]], 255, sideUv);
            emitItemFace(this, texture, [[0.25,0.25,0.25],[0.25,0.25,-0.25],[0.25,0.75,-0.25],[0.25,0.75,0.25]], 185, sideUv);
            emitItemFace(this, texture, [[0.75,0.25,-0.25],[0.75,0.25,0.25],[0.75,0.75,0.25],[0.75,0.75,-0.25]], 185, sideUv);
            emitItemFace(this, texture, [[0.25,0.25,0.25],[0.75,0.25,0.25],[0.75,0.25,-0.25],[0.25,0.25,-0.25]], 230, [0, 0, 0.5, 0.5]);
            emitItemFace(this, texture, [[0.25,0.75,-0.25],[0.75,0.75,-0.25],[0.75,0.75,0.25],[0.25,0.75,0.25]], 160, [0.5, 0, 1, 0.5]);
            return;
        }
        emitItemFace(this, texture, [[0,0,-0.5],[1,0,-0.5],[1,1,-0.5],[0,1,-0.5]], 255);
        emitItemFace(this, texture, [[1,0,0.5],[0,0,0.5],[0,1,0.5],[1,1,0.5]], 255, [1, 0, 0, 1]);
        if (cube) {
            var side = block.leaves ? texture : textures[block.sideTexture || block.texture] || texture;
            var top = block.leaves ? texture : textures[block.topTexture || block.texture] || side;
            var bottom = block.leaves ? texture : textures[block.bottomTexture || block.texture] || side;
            emitItemFace(this, side, [[0,0,0.5],[0,0,-0.5],[0,1,-0.5],[0,1,0.5]], 185);
            emitItemFace(this, side, [[1,0,-0.5],[1,0,0.5],[1,1,0.5],[1,1,-0.5]], 185);
            emitItemFace(this, top, [[0,0,0.5],[1,0,0.5],[1,0,-0.5],[0,0,-0.5]], 230);
            emitItemFace(this, bottom, [[0,1,-0.5],[1,1,-0.5],[1,1,0.5],[0,1,0.5]], 160);
            return;
        }
        var definition = textureDefinitions[type.texture];
        if (!definition) {
            return;
        }
        var width = definition.width || 16;
        var height = definition.height || 16;
        var opaque = function(x, y) {
            if (x < 0 || y < 0 || x >= width || y >= height) {
                return false;
            }
            var pixel = texturePixel(definition, x, y);
            return !!(pixel && pixel[3] > 0);
        };
        for (var y = 0; y < height; y++) {
            for (var x = 0; x < width; x++) {
                if (!opaque(x, y)) {
                    continue;
                }
                var x0 = x / width, x1 = (x + 1) / width;
                var y0 = y / height, y1 = (y + 1) / height;
                var u = (x + 0.5) / width, v = (y + 0.5) / height;
                var uv = [u, v, u, v];
                if (!opaque(x - 1, y)) {
                    emitItemFace(this, texture, [[x0,y0,0.5],[x0,y0,-0.5],[x0,y1,-0.5],[x0,y1,0.5]], 190, uv);
                }
                if (!opaque(x + 1, y)) {
                    emitItemFace(this, texture, [[x1,y0,-0.5],[x1,y0,0.5],[x1,y1,0.5],[x1,y1,-0.5]], 190, uv);
                }
                if (!opaque(x, y - 1)) {
                    emitItemFace(this, texture, [[x0,y0,0.5],[x1,y0,0.5],[x1,y0,-0.5],[x0,y0,-0.5]], 230, uv);
                }
                if (!opaque(x, y + 1)) {
                    emitItemFace(this, texture, [[x0,y1,-0.5],[x1,y1,-0.5],[x1,y1,0.5],[x0,y1,0.5]], 165, uv);
                }
            }
        }
    };

    WorldRenderer.prototype.heldItemModel = function(type, texture, origin, across, down, size, scale) {
        var actor = this.actor;
        var ax = across[0], ay = across[1], az = across[2] || 0;
        var dx = down[0], dy = down[1], dz = down[2] || 0;
        var nx = ay * dz - az * dy;
        var ny = az * dx - ax * dz;
        var nz = ax * dy - ay * dx;
        var itemPosition = function(u, v, depth) {
            var x = (origin[0] + size * scale * (u * ax + v * dx + depth * nx)) * actor.unit;
            var y = (origin[1] + size * scale * (u * ay + v * dy + depth * ny)) * actor.unit;
            var z = origin[2] + size * scale * (u * az + v * dz + depth * nz);
            return [actor.x + x * actor.cosine - y * actor.sine,
                actor.y + x * actor.sine + y * actor.cosine, tileSize * 0.54 - z * actor.unit];
        };
        this.itemModel(type, texture, itemPosition);
    };

    var windModelTexture = null;
    var windModelCanvas = null;
    var windModelRow = 0;
    var prepareWindModelTexture = function() {
        var definition = textureDefinitions.wind_charge_entity;
        if (windModelTexture || !definition) {
            return;
        }
        if (!windModelCanvas) {
            windModelCanvas = createGraphics(64, 32, P2D);
            windModelCanvas.noSmooth();
            windModelCanvas.background(0, 0, 0, 0);
            windModelCanvas.noStroke();
        }
        var stop = min(32, windModelRow + 4);
        while (windModelRow < stop) {
            for (var x = 0; x < 64; x++) {
                var pixel = texturePixel(definition, x, windModelRow);
                if (pixel && pixel[3] > 0) {
                    windModelCanvas.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    windModelCanvas.rect(x, windModelRow, 1, 1);
                }
            }
            windModelRow++;
        }
        if (windModelRow >= 32) {
            windModelTexture = windModelCanvas.get();
            windModelCanvas = null;
        }
    };
    WorldRenderer.prototype.windChargeModel = function(x, y, age) {
        prepareWindModelTexture();
        if (!windModelTexture) {
            this.billboard(textures.wind_charge, x, y, tileSize * 0.5,
                tileSize * 0.7, tileSize * 0.7, 255, true);
            return;
        }
        var size = tileSize * 0.65;
        var angle = age * 18;
        var c = cos(angle);
        var n = sin(angle);
        var centerZ = tileSize * 0.5;
        var windVertex = function(dx, dy, dz) {
            return [x + (dx * c - dz * n) * size,
                y + dy * size, centerZ + (dx * n + dz * c) * size];
        };
        var corners = [windVertex(-0.5,-0.5,-0.5), windVertex(0.5,-0.5,-0.5),
            windVertex(0.5,0.5,-0.5), windVertex(-0.5,0.5,-0.5),
            windVertex(-0.5,-0.5,0.5), windVertex(0.5,-0.5,0.5),
            windVertex(0.5,0.5,0.5), windVertex(-0.5,0.5,0.5)];
        this.addClearFace(windModelTexture, [corners[0], corners[1], corners[2], corners[3]], 255,
            [0, 8 / 32, 16 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[5], corners[4], corners[7], corners[6]], 255,
            [32 / 64, 8 / 32, 48 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[4], corners[0], corners[3], corners[7]], 255,
            [48 / 64, 8 / 32, 1, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[1], corners[5], corners[6], corners[2]], 255,
            [16 / 64, 8 / 32, 32 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[4], corners[5], corners[1], corners[0]], 255,
            [0, 8 / 32, 16 / 64, 24 / 32]);
        this.addClearFace(windModelTexture, [corners[3], corners[2], corners[6], corners[7]], 255,
            [32 / 64, 8 / 32, 48 / 64, 24 / 32]);
    };

    var arrowModelTexture = null;
    var arrowModelCanvas = null;
    var arrowModelRow = 0;
    var prepareArrowModelTexture = function() {
        var definition = textureDefinitions.arrow_entity;
        if (arrowModelTexture || !definition) {
            return;
        }
        if (!arrowModelCanvas) {
            arrowModelCanvas = createGraphics(32, 32, P2D);
            arrowModelCanvas.noSmooth();
            arrowModelCanvas.background(0, 0, 0, 0);
            arrowModelCanvas.noStroke();
        }
        var stop = min(32, arrowModelRow + 4);
        while (arrowModelRow < stop) {
            for (var x = 0; x < 32; x++) {
                var pixel = texturePixel(definition, x, arrowModelRow);
                if (pixel && pixel[3] > 0) {
                    arrowModelCanvas.fill(pixel[0], pixel[1], pixel[2], pixel[3]);
                    arrowModelCanvas.rect(x, arrowModelRow, 1, 1);
                }
            }
            arrowModelRow++;
        }
        if (arrowModelRow >= 32) {
            arrowModelTexture = arrowModelCanvas.get();
            arrowModelCanvas = null;
        }
    };
    WorldRenderer.prototype.arrowModel = function(x, y, z, angle, size, direction) {
        prepareArrowModelTexture();
        if (!arrowModelTexture) {
            return;
        }
        var fx = direction ? direction[0] : cos(angle);
        var fy = direction ? direction[1] : sin(angle);
        var fz = direction ? direction[2] : 0;
        var length = max(0.00001, sqrt(fx * fx + fy * fy + fz * fz));
        fx /= length;
        fy /= length;
        fz /= length;
        var planeLength = sqrt(fx * fx + fy * fy);
        var px = planeLength > 0.00001 ? -fy / planeLength : 1;
        var py = planeLength > 0.00001 ? fx / planeLength : 0;
        var qx = -fz * py;
        var qy = fz * px;
        var qz = fx * py - fy * px;
        var backX = x - fx * size * 0.5;
        var backY = y - fy * size * 0.5;
        var backZ = z - fz * size * 0.5;
        var tipX = x + fx * size * 0.5;
        var tipY = y + fy * size * 0.5;
        var tipZ = z + fz * size * 0.5;
        var half = size * 0.125;
        var uv = [0, 0, 0.5, 5 / 32];
        this.addClearFace(arrowModelTexture, [[backX - px * half, backY - py * half, backZ],
            [tipX - px * half, tipY - py * half, tipZ], [tipX + px * half, tipY + py * half, tipZ],
            [backX + px * half, backY + py * half, backZ]], 255, uv);
        this.addClearFace(arrowModelTexture, [[backX - qx * half, backY - qy * half, backZ - qz * half],
            [tipX - qx * half, tipY - qy * half, tipZ - qz * half],
            [tipX + qx * half, tipY + qy * half, tipZ + qz * half],
            [backX + qx * half, backY + qy * half, backZ + qz * half]], 230, uv);
    };
    WorldRenderer.prototype.drawEmbeddedArrows = function(entity, part) {
        var actor = this.actor;
        var arrows = entity.embeddedArrows;
        for (var i = arrows.length - 1; i >= 0; i--) {
            var arrow = arrows[i];
            if (arrow.until <= simulationTicks) {
                arrows.splice(i, 1);
                continue;
            }
            if ((arrow.part || "body") !== part.base) {
                continue;
            }
            var anchor = playerPoint(part.center, part.axes, (arrow.localX || 0) * part.w,
                (arrow.localY || 0) * part.h, part.d * 0.35);
            var localX = anchor[0] * actor.unit;
            var localY = anchor[1] * actor.unit;
            var x = actor.x + localX * actor.cosine - localY * actor.sine;
            var y = actor.y + localX * actor.sine + localY * actor.cosine;
            var z = tileSize * 0.54 - anchor[2] * actor.unit;
            var size = tileSize * 0.8;
            var localDirectionX = arrow.directionX === undefined ? cos(arrow.angle) : arrow.directionX;
            var localDirectionY = arrow.directionY === undefined ? sin(arrow.angle) : arrow.directionY;
            var localDirectionZ = arrow.directionZ || 0;
            var directionX = part.axes[0][0] * localDirectionX + part.axes[1][0] * localDirectionY +
                part.axes[2][0] * localDirectionZ;
            var directionY = part.axes[0][1] * localDirectionX + part.axes[1][1] * localDirectionY +
                part.axes[2][1] * localDirectionZ;
            var directionZ = part.axes[0][2] * localDirectionX + part.axes[1][2] * localDirectionY +
                part.axes[2][2] * localDirectionZ;
            var worldDirection = [directionX * actor.cosine - directionY * actor.sine,
                directionX * actor.sine + directionY * actor.cosine, -directionZ];
            this.arrowModel(x - worldDirection[0] * size * 0.32,
                y - worldDirection[1] * size * 0.32, z - worldDirection[2] * size * 0.32,
                arrow.angle, size, worldDirection);
        }
    };

    WorldRenderer.prototype.droppedItemModel = function(item, x, y, alpha) {
        var type = itemTypes[item.id];
        var texture = enchantedTexture(itemTexture(type), item);
        if (!texture) {
            requestTexture(type.texture);
            return;
        }
        var tick = item.age + alpha;
        var angle = tick * 6 + item.spinOffset;
        var c = cos(angle), s = sin(angle);
        var size = tileSize * 0.5;
        if (item.collecting) {
            size *= 1 - 0.3 * min(1, item.collectTicks / 3);
        }
        var centerX = x + item.w / 2;
        var centerY = y + item.h - tileSize * 0.36 + sin(tick * 9 + item.spinOffset) * tileSize * 0.07;
        var copies = item.count > 48 ? 5 : item.count > 32 ? 4 : item.count > 16 ? 3 : item.count > 1 ? 2 : 1;
        var offset = 0;
        var itemPosition = function(u, v, depth) {
            var localX = (u - 0.5) * size;
            var localZ = depth * size + offset;
            return [centerX + localX * c + localZ * s, centerY + (v - 0.5) * size,
                tileSize * 0.5 - localX * s + localZ * c];
        };
        for (var copy = 0; copy < copies; copy++) {
            offset = (copy - (copies - 1) / 2) * size * 0.17;
            this.itemModel(type, texture, itemPosition);
        }
    };

    WorldRenderer.prototype.billboard = function(texture, x, y, z, width, height, shade, lit, opacity, uv) {
        if (!texture || width <= 0 || height <= 0 || opacity !== undefined && opacity <= 0) {
            return;
        }
        var transparent = opacity !== undefined && opacity < 0.99;
        if (transparent && texture.width && texture.height && texture.sourceImg) {
            var alphaStep = constrain(round(opacity * 15), 1, 15);
            var fades = texture.worldFades || (texture.worldFades = {});
            if (!fades[alphaStep]) {
                var graphic = createGraphics(texture.width, texture.height, P2D);
                graphic.background(0, 0, 0, 0);
                var context = graphic.externals.context;
                context.globalAlpha = alphaStep / 15;
                context.drawImage(texture.sourceImg, 0, 0, texture.width, texture.height);
                context.globalAlpha = 1;
                fades[alphaStep] = graphic.get();
            }
            texture = fades[alphaStep];
        }
        var style = lit ? lightStyleAt(floor((x + camera.x) / tileSize),
            floor((y + camera.y) / tileSize)) : 15;
        if (lit && Array.isArray(shade)) {
            var colorLight = faceLightShade(style, 255);
            shade = [shade[0] * colorLight[0] / 255, shade[1] * colorLight[1] / 255,
                shade[2] * colorLight[2] / 255];
        }
        if (transparent) {
            this.modelLightStyle = style;
        } else {
            this.cutoutPass = true;
            this.itemLightStyle = style;
        }
        this.addClearFace(texture, [[x - width / 2,y - height / 2,z],[x + width / 2,y - height / 2,z],
            [x + width / 2,y + height / 2,z],[x - width / 2,y + height / 2,z]], shade, uv);
        this.cutoutPass = false;
        this.modelLightStyle = null;
    };

    WorldRenderer.prototype.captureCrackFace = function(points, shade) {
        if (!this.crackTexture) {
            return;
        }
        var ax = points[1][0] - points[0][0];
        var ay = points[1][1] - points[0][1];
        var az = points[1][2] - points[0][2];
        var bx = points[2][0] - points[0][0];
        var by = points[2][1] - points[0][1];
        var bz = points[2][2] - points[0][2];
        var nx = abs(ay * bz - az * by);
        var ny = abs(az * bx - ax * bz);
        var nz = abs(ax * by - ay * bx);
        var uv = [];
        var originX = mining.x * tileSize - camera.x;
        var originY = mining.y * tileSize - camera.y;
        for (var i = 0; i < 4; i++) {
            var vertex = points[i];
            if (ny > nx && ny > nz) {
                uv.push((vertex[0] - originX) / tileSize, vertex[2] / tileSize);
            } else if (nx > nz) {
                uv.push(vertex[2] / tileSize, (vertex[1] - originY) / tileSize);
            } else {
                uv.push((vertex[0] - originX) / tileSize, (vertex[1] - originY) / tileSize);
            }
        }
        if (typeof shade === "number" && this.modelLightStyle !== null && this.modelLightStyle !== undefined) {
            shade = faceLightShade(this.modelLightStyle, shade);
        }
        this.crackFaces.push({texture: this.crackTexture, points: points, shade: shade, uv: uv});
    };

    WorldRenderer.prototype.worldParticles = function(alpha) {
        for (var i = 0; i < particles.length; i++) {
            var particle = particles[i];
            var x = particle.previousX + (particle.x - particle.previousX) * alpha - camera.x;
            var y = particle.previousY + (particle.y - particle.previousY) * alpha - camera.y;
            var texture;
            var size;
            var z = tileSize * 0.45;
            var shade = 255;
            if (particle instanceof StatusEffectParticle) {
                z = particle.previousZ + (particle.z - particle.previousZ) * alpha;
                var effectFrame = max(0, 7 - floor((particle.age + alpha) * 8 / particle.lifetime));
                texture = hudAssets.images["effect_particle_" + effectFrame];
                size = particle.size;
                shade = particle.color;
            } else if (particle instanceof Particle) {
                x += particle.w / 2;
                y += particle.h / 2;
                z = constrain(particle.previousZ + (particle.z - particle.previousZ) * alpha, -tileSize * 0.5, tileSize * 2);
                texture = particleTexture(particle.blockId, particle.blockX, particle.blockY, particle.sample, particle.itemTexture);
                size = particle.visualSize;
            } else if (particle instanceof EnchantmentGlyphParticle) {
                z = particle.previousZ + (particle.z - particle.previousZ) * alpha;
                var glyphName = "particle_sga_" + particle.glyph;
                texture = textures[glyphName];
                if (!texture) {
                    requestTexture(glyphName);
                }
                var glyphAge = constrain((particle.age + alpha) / particle.lifetime, 0, 1);
                var glyphBrightness = particle.brightness + (1 - particle.brightness) * glyphAge * glyphAge * glyphAge * glyphAge;
                shade = [230 * glyphBrightness, 230 * glyphBrightness, 255 * glyphBrightness];
                size = particle.size;
            } else if (particle instanceof EffectParticle) {
                var name = particle.kind === "explosion" ? "particle_explosion_" + min(15, floor((particle.age + alpha) * 16 / particle.lifetime)) :
                    particle.kind === "sweep" ? "particle_sweep_" + min(7, floor((particle.age + alpha) * 8 / particle.lifetime)) :
                    particle.kind === "gust" ? "particle_gust_" + min(3, floor(particle.age * 4 / particle.lifetime)) :
                    particle.kind === "poof" || particle.kind === "steam" ?
                    "particle_poof_" + max(0, 7 - floor(particle.age * 8 / particle.lifetime)) :
                    "particle_" + particle.kind;
                if (particle.kind === "steam") {
                    shade = particle.smokeShade;
                }
                texture = textures[name];
                if (!texture) {
                    requestTexture(name);
                }
                size = particle.kind === "sweep" ? particle.size : particle.size * min(1, (particle.age + alpha + 1) / 3);
            } else if (particle instanceof WaterParticle) {
                var frame = min(3, floor((particle.age + alpha) * 4 / particle.lifetime));
                texture = weatherAssets.images[particle.bubble ? "bubble" : "splash_" + frame] || this.whiteTexture;
                size = particle.size;
            }
            if (texture && size) {
                this.billboard(texture, x, y, z, size, size, shade, true, undefined,
                    particle.kind === "sweep" && particle.facing < 0 ? [1, 0, 0, 1] : undefined);
            }
        }
        for (var j = 0; j < torchParticles.length; j++) {
            var torch = torchParticles[j];
            var tx = torch.previousX + (torch.x - torch.previousX) * alpha - camera.x;
            var ty = torch.previousY + (torch.y - torch.previousY) * alpha - camera.y;
            var tz = torch.previousZ + (torch.z - torch.previousZ) * alpha;
            var progress = (torch.age + alpha) / torch.lifetime;
            var torchSize = torch.size * (torch.smoke ? min(1, progress * 32) : 1 - progress * progress * 0.5);
            var textureName = torch.smoke ? "torch_smoke_particle" : "torch_flame_particle";
            if (!textures[textureName]) {
                requestTexture(textureName);
            }
            this.billboard(textures[textureName], tx, ty, tz, torchSize, torchSize, 255, torch.smoke,
                torch.smoke ? 0.745 * (1 - progress * progress) : 1);
        }
    };

    WorldRenderer.prototype.worldWeather = function(bounds, alpha) {
        var intensity = weather.previousIntensity + (weather.intensity - weather.previousIntensity) * alpha;
        if (intensity <= 0.01) {
            return;
        }
        var top = camera.y - tileSize;
        var bottom = camera.y + height / camera.zoom + tileSize;
        var time = simulationTicks + alpha;
        for (var x = bounds.left; x <= bounds.right; x++) {
            if (x < worldMinX || x > worldMaxX) {
                continue;
            }
            var surface = precipitationSurface(x, 0.5) * tileSize;
            var kind = precipitationAt(x, min(worldHeight - 1, max(0, floor(surface / tileSize) - 1)));
            var limit = min(bottom, surface);
            if (kind === "none" || limit <= top) {
                continue;
            }
            if (kind === "rain" && weatherAssets.status === "ready") {
                var rainHeight = tileSize * 4;
                var speed = 3 + generationRandom(x, 0, 91);
                var offset = time * speed * rainHeight / 32 + generationRandom(x, 0, 92) * rainHeight;
                var first = floor((top - offset) / rainHeight) * rainHeight + offset;
                for (var rainY = first; rainY < limit; rainY += rainHeight) {
                    var segmentTop = max(top, rainY);
                    var segmentBottom = min(limit, rainY + rainHeight);
                    var segmentHeight = segmentBottom - segmentTop;
                    if (segmentHeight > 0) {
                        this.billboard(weatherAssets.images.rain, (x + 0.5) * tileSize - camera.x,
                            (segmentTop + segmentBottom) / 2 - camera.y, tileSize * 0.12,
                            tileSize, segmentHeight, 255, false, 180 / 255 * intensity,
                            [0, constrain((segmentTop - rainY) / rainHeight, 0, 1), 1,
                                constrain((segmentBottom - rainY) / rainHeight, 0, 1)]);
                    }
                }
            } else if (kind === "snow") {
                var spacing = tileSize * 2;
                var snowOffset = time * 0.8 + generationRandom(x, 0, 93) * spacing;
                var firstSnow = floor((top - snowOffset) / spacing) * spacing + snowOffset;
                for (var snowY = firstSnow; snowY < limit; snowY += spacing) {
                    var snowX = (x + generationRandom(x, floor(snowY / spacing), 94)) * tileSize - camera.x;
                    this.billboard(this.whiteTexture, snowX, snowY - camera.y, tileSize * 0.12, 2, 2, 255, false);
                }
            }
        }
        if (weatherAssets.status === "ready") {
            for (var i = 0; i < weather.splashes.length; i++) {
                var splash = weather.splashes[i];
                var frame = min(3, floor((splash.age + alpha) / 2));
                this.billboard(weatherAssets.images["splash_" + frame], splash.x - camera.x,
                    splash.y - camera.y - 4, tileSize * 0.1, 8, 8, 255, true);
            }
        }
    };

    WorldRenderer.prototype.drawFire = function(x, y) {
        var flame = entityFireFrame("fire_sprite_0", simulationTicks);
        var alternate = entityFireFrame("fire_sprite_1", simulationTicks);
        if (!flame || !alternate) {
            requestItemBank();
            return;
        }
        var left = x * tileSize - camera.x;
        var top = y * tileSize - camera.y;
        var right = left + tileSize;
        var bottom = top + tileSize;
        var depth = tileSize * 0.12;
        this.cutoutPass = true;
        this.itemLightStyle = 15;
        if (hasFullTopSupport(x, y + 1)) {
            var sideTop = top + tileSize * 0.5;
            this.addClearFace(flame, [[left, sideTop, 0], [right, sideTop, 0],
                [right, bottom, 0], [left, bottom, 0]], 255);
            this.addClearFace(flame, [[right, sideTop, tileSize], [left, sideTop, tileSize],
                [left, bottom, tileSize], [right, bottom, tileSize]], 255);
            this.addClearFace(alternate, [[left, sideTop, tileSize], [left, sideTop, 0],
                [left, bottom, 0], [left, bottom, tileSize]], 255);
            this.addClearFace(alternate, [[right, sideTop, 0], [right, sideTop, tileSize],
                [right, bottom, tileSize], [right, bottom, 0]], 255);
            this.addClearFace(flame, [[left, top, 0], [right, top, tileSize],
                [right, bottom, tileSize], [left, bottom, 0]], 255);
            this.addClearFace(alternate, [[left, top, tileSize], [right, top, 0],
                [right, bottom, 0], [left, bottom, tileSize]], 255);
        } else {
            if (fireFuel(blockAt(x - 1, y))) {
                this.addClearFace(flame, [[left, top, depth], [left + tileSize * 0.45, top, depth],
                    [left + tileSize * 0.45, bottom, depth], [left, bottom, depth]], 255);
            }
            if (fireFuel(blockAt(x + 1, y))) {
                this.addClearFace(alternate, [[right - tileSize * 0.45, top, depth], [right, top, depth],
                    [right, bottom, depth], [right - tileSize * 0.45, bottom, depth]], 255);
            }
            if (fireFuel(blockAt(x, y - 1))) {
                this.addClearFace(flame, [[left, top, depth], [right, top, depth],
                    [right, top + tileSize * 0.55, depth], [left, top + tileSize * 0.55, depth]], 255,
                    [0, 1, 1, 0]);
            }
        }
        this.cutoutPass = false;
    };

    WorldRenderer.prototype.entityFire = function(entity, x, y, height) {
        if (!entity.burnTicks || entity.health <= 0 || waterContact(entity)) {
            return;
        }
        var first = entityFireFrame("fire_sprite_0", simulationTicks);
        var second = entityFireFrame("fire_sprite_1", simulationTicks);
        var size = entity.w * 1.4;
        var center = x + entity.w / 2;
        var layers = ceil(height / (size * 0.45));
        for (var layer = 0; layer < layers; layer++) {
            var texture = layer % 2 === 0 ? first : second;
            if (!texture) {
                continue;
            }
            var halfWidth = size * pow(0.9, layer) / 2;
            var bottom = y + height - layer * size * 0.45;
            var top = bottom - size * 1.4;
            var depth = tileSize * 0.26 - layer * size * 0.03;
            var uv = floor(layer / 2) % 2 === 0 ? [1, 0, 0, 1] : [0, 0, 1, 1];
            this.cutoutPass = true;
            this.itemLightStyle = 15;
            this.addClearFace(texture, [[center - halfWidth, top, depth], [center + halfWidth, top, depth],
                [center + halfWidth, bottom, depth], [center - halfWidth, bottom, depth]], 255, uv);
            this.cutoutPass = false;
        }
    };

    WorldRenderer.prototype.render = function(bounds, view, alpha) {
        this.open();
        diagnosticPhase = "updating tree fading";
        updateTreeFades();
        diagnosticPhase = "preparing 3D frame";
        this.zoom = camera.zoom;
        var w = this.frame.width;
        var h = this.frame.height;
        var focal = view.focal * this.zoom;
        this.shiftX = (view.x * this.zoom - w / 2) / view.focal;
        this.shiftY = (view.y * this.zoom - h / 2) / view.focal;
        var g = this.surface;
        var gl = this.gl;
        g.beginDraw();
        g.camera(w / 2, h / 2, focal, w / 2, h / 2, 0, 0, 1, 0);
        g.frustum(-w / (2 * focal), w / (2 * focal), -h / (2 * focal), h / (2 * focal), 1, focal + 10 * tileSize);
        g.noStroke();
        g.noTint();
        g.textureMode(NORMAL);
        gl.depthMask(true);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        this.clearFaces.length = 0;
        this.cutoutFaces.length = 0;
        this.crackFaces.length = 0;
        this.crackTexture = null;
        if (mining.progress > 0 && blockAt(mining.x, mining.y) === mining.id) {
            var crackName = "destroy_stage_" + min(9, floor(mining.progress * 10));
            this.crackTexture = textures[crackName];
            if (!this.crackTexture) {
                requestTexture(crackName);
            }
        }
        if (!this.waterFallback) {
            var fallback = createGraphics(16, 16, P2D);
            fallback.noStroke();
            fallback.background(0, 0, 0, 0);
            fallback.fill(45, 111, 195, 158);
            fallback.rect(0, 0, 16, 16);
            this.waterFallback = {width: 16, height: 16, sourceImg: fallback.externals.canvas};
            var white = createGraphics(4, 4, P2D);
            white.background(255);
            this.whiteTexture = {width: 4, height: 4, sourceImg: white.externals.canvas};
        }
        diagnosticPhase = "drawing terrain sections";
        for (var chunkX = floor(bounds.left / chunkSize); chunkX <= floor(bounds.right / chunkSize); chunkX++) {
            var chunk = chunks[chunkX];
            if (!chunk) {
                continue;
            }
            for (var row = floor(bounds.top / subchunkSize); row <= floor(bounds.bottom / subchunkSize); row++) {
                var section = chunk.subchunks[row];
                if (section && section.blockCount) {
                    this.drawSection(section, chunkX, row, bounds);
                }
            }
        }
        while (this.sections.length > 48) {
            this.releaseSection(this.sections.shift());
        }
        diagnosticPhase = "drawing block faces";
        for (var y = bounds.top; y <= bounds.bottom; y++) {
            for (var x = bounds.left; x <= bounds.right; x++) {
                var id = blockAt(x, y);
                if (!worldMeshUsesBlock(id)) {
                    continue;
                }
                var type = blockTypes[id];
                this.captureCrack = !!this.crackTexture && x === mining.x && y === mining.y;
                this.modelLightStyle = type.depthModel || type.door || type.plant ? lightStyleAt(x, y) : null;
                if (type.fire) {
                    this.drawFire(x, y);
                } else if (type.depthModel) {
                    this.fixture = true;
                    type.depthModel(x, y, view);
                    this.fixture = false;
                } else if (type.ladder) {
                    this.drawLadder(x, y);
                } else if (type.door) {
                    this.drawDoor(id, x, y, view);
                } else if (type.plant) {
                    this.drawPlant(id, x, y);
                } else if (type.anvil) {
                    this.drawAnvilModel(id, x * tileSize - camera.x, y * tileSize - camera.y, lightStyleAt(x, y), view);
                } else if (type.chest) {
                    this.drawChest(x, y, view);
                } else if (type.bed) {
                    this.drawBed(id, x, y, view);
                } else if (type.slab || type.stair || type.snowLayers || type.farmland || type.fence || type.fenceGate || type.enchantingTable) {
                    this.drawShapedBlock(id, x, y, view);
                    if (type.enchantingTable) {
                        this.drawEnchantingBook(x, y);
                    }
                } else {
                    this.blockFaces(id, x, y, view);
                }
                if (this.captureCrack && worldMeshBlock(id)) {
                    var crackX = x * tileSize - camera.x;
                    var crackY = y * tileSize - camera.y;
                    this.captureCrackFace([[crackX,crackY,0],[crackX + tileSize,crackY,0],
                        [crackX + tileSize,crackY + tileSize,0],[crackX,crackY + tileSize,0]],
                        faceLightShade(lightStyleAt(x, y), 255));
                }
                this.captureCrack = false;
                this.modelLightStyle = null;
            }
        }
        diagnosticPhase = "drawing entities";
        var renderedItemCells = {};
        for (var i = 0; i < entities.length; i++) {
            var mob = entities[i];
            if (mob instanceof ItemEntity) {
                var itemCell = floor((mob.x + mob.w / 2) / tileSize) + "," + floor((mob.y + mob.h / 2) / tileSize);
                var visibleInCell = renderedItemCells[itemCell] || 0;
                if (visibleInCell >= 4) {
                    continue;
                }
                var itemX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var itemY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                if (itemX > -tileSize && itemX < w / this.zoom + tileSize &&
                        itemY > -tileSize && itemY < h / this.zoom + tileSize) {
                    renderedItemCells[itemCell] = visibleInCell + 1;
                    this.cutoutPass = true;
                    this.itemLightStyle = lightStyleAt(floor((mob.x + mob.w / 2) / tileSize),
                        floor((mob.y + mob.h / 2) / tileSize));
                    this.droppedItemModel(mob, itemX, itemY, alpha);
                    this.cutoutPass = false;
                }
                continue;
            }
            if (mob instanceof FallingBlock) {
                var blockX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var blockY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                var blockType = blockTypes[mob.id];
                var blockTexture = textures[blockType.texture];
                var topTexture = mob instanceof PrimedTnt ? textures.tnt_top : blockTexture;
                var bottomTexture = mob instanceof PrimedTnt ? textures.tnt_bottom : blockTexture;
                if (mob instanceof PrimedTnt && floor(mob.fuse / 5) % 2 === 0) {
                    blockTexture = this.whiteTexture;
                    topTexture = this.whiteTexture;
                    bottomTexture = this.whiteTexture;
                }
                if (blockType.anvil) {
                    this.drawAnvilModel(mob.id, blockX, blockY,
                        lightStyleAt(floor((mob.x + mob.w / 2) / tileSize), floor((mob.y + mob.h / 2) / tileSize)), view);
                    continue;
                }
                if (!blockTexture) {
                    requestTexture(blockType.texture);
                } else {
                    var blockRight = blockX + tileSize;
                    var blockBottom = blockY + tileSize;
                    var blockLight = lightStyleAt(floor((mob.x + mob.w / 2) / tileSize),
                        floor((mob.y + mob.h / 2) / tileSize));
                    this.drawQuad(blockTexture, [[blockX,blockY,0],[blockRight,blockY,0],
                        [blockRight,blockBottom,0],[blockX,blockBottom,0]], faceLightShade(blockLight, 255));
                    if (blockRight < view.x) {
                        this.drawQuad(blockTexture, [[blockRight,blockY,0],[blockRight,blockY,tileSize],
                            [blockRight,blockBottom,tileSize],[blockRight,blockBottom,0]], faceLightShade(blockLight, 209));
                    } else if (blockX > view.x) {
                        this.drawQuad(blockTexture, [[blockX,blockY,tileSize],[blockX,blockY,0],
                            [blockX,blockBottom,0],[blockX,blockBottom,tileSize]], faceLightShade(blockLight, 209));
                    }
                    if (blockY > view.y) {
                        this.drawQuad(topTexture || blockTexture, [[blockX,blockY,tileSize],[blockRight,blockY,tileSize],
                            [blockRight,blockY,0],[blockX,blockY,0]], faceLightShade(blockLight, 230));
                    } else if (blockBottom < view.y) {
                        this.drawQuad(bottomTexture || blockTexture, [[blockX,blockBottom,0],[blockRight,blockBottom,0],
                            [blockRight,blockBottom,tileSize],[blockX,blockBottom,tileSize]], faceLightShade(blockLight, 130));
                    }
                }
                continue;
            }
            if (mob instanceof Arrow) {
                var arrowX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var arrowY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                if (arrowX < -tileSize || arrowY < -tileSize ||
                        arrowX > w / this.zoom + tileSize || arrowY > h / this.zoom + tileSize) {
                    continue;
                }
                this.arrowModel(arrowX + mob.w / 2, arrowY + mob.h / 2,
                    tileSize * 0.55, mob.angle, tileSize * 0.7);
                continue;
            }
            if (mob instanceof WindCharge) {
                var windX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var windY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                if (!textures.wind_charge) {
                    requestTexture("wind_charge");
                }
                this.windChargeModel(windX + mob.w / 2, windY + mob.h / 2, mob.age + alpha);
                continue;
            }
            if (mob instanceof Snowball || mob instanceof ExperienceOrb) {
                var entityX = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
                var entityY = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
                var entityTexture;
                var entitySize;
                if (mob instanceof Snowball) {
                    entityTexture = textures.snowball;
                    entitySize = mob.w * 1.5;
                    if (!entityTexture) {
                        requestTexture("snowball");
                    }
                } else {
                    var pulse = floor((mob.ticks + alpha) / 3) % experienceFrameCount;
                    var orbName = "experience_orb_" + mob.size + "_" + pulse;
                    entityTexture = textures[orbName];
                    entitySize = tileSize * 0.5;
                    if (!entityTexture) {
                        requestTexture(orbName);
                    }
                }
                this.billboard(entityTexture, entityX + mob.w / 2, entityY + mob.h / 2,
                    tileSize * 0.45, entitySize, entitySize, 255, true);
                continue;
            }
            if (!mob.living) {
                continue;
            }
            var ex = mob.previousX + (mob.x - mob.previousX) * alpha - camera.x;
            var ey = mob.previousY + (mob.y - mob.previousY) * alpha - camera.y;
            if (ex + mob.w < -tileSize || ex > w / this.zoom + tileSize ||
                    ey + mob.h < -tileSize || ey > h / this.zoom + tileSize) {
                continue;
            }
            var height = mob.previousH + (mob.h - mob.previousH) * alpha;
            var roll = mob.deathTicks ? min(90, (mob.deathTicks + alpha) * 6) * mob.facing : 0;
            var actorX = ex + mob.w / 2;
            var actorY = ey + height;
            if (mob === player && sleepState) {
                var sleepDirection = sleepState.headX > sleepState.footX ? 1 : -1;
                roll = sleepDirection * 90;
                actorX = (sleepState.footX + (sleepDirection < 0 ? 1 : 0)) * tileSize - camera.x;
                actorY = (sleepState.y + 7 / 16) * tileSize - camera.y;
            }
            this.actor = {x: actorX, y: actorY, unit: tileSize * 1.8 / 32 * (mob.baby ? 0.5 : 1),
                cosine: cos(roll), sine: sin(roll), lightStyle: lightStyleAt(
                    floor((mob.x + mob.w / 2) / tileSize), floor((mob.y + mob.h / 2) / tileSize))};
            mob.render(ex, ey, height, alpha);
            this.actor = null;
            this.entityFire(mob, ex, ey, height);
        }
        diagnosticPhase = "drawing particles and weather";
        this.worldParticles(alpha);
        this.worldWeather(bounds, alpha);
        diagnosticPhase = "drawing transparent faces";

        gl.depthMask(true);
        for (var cutoutIndex = 0; cutoutIndex < this.cutoutFaces.length; cutoutIndex++) {
            var cutout = this.cutoutFaces[cutoutIndex];
            this.drawQuad(cutout.texture, cutout.points, cutout.shade, cutout.uv);
        }
        this.clearFaces.sort(function(a, b) {
            return b.depth - a.depth;
        });
        gl.depthMask(false);
        for (var f = 0; f < this.clearFaces.length; f++) {
            var face = this.clearFaces[f];
            this.drawQuad(face.texture, face.points, face.shade, face.uv);
        }
        if (this.crackFaces.length) {
            var previousDepthFunc = gl.getParameter(gl.DEPTH_FUNC);
            var previousOffset = gl.isEnabled(gl.POLYGON_OFFSET_FILL);
            var previousFactor = gl.getParameter(gl.POLYGON_OFFSET_FACTOR);
            var previousUnits = gl.getParameter(gl.POLYGON_OFFSET_UNITS);
            gl.enable(gl.POLYGON_OFFSET_FILL);
            gl.polygonOffset(-1, -2);
            gl.depthFunc(gl.LEQUAL);
            for (var crackIndex = 0; crackIndex < this.crackFaces.length; crackIndex++) {
                var crack = this.crackFaces[crackIndex];
                this.drawQuad(crack.texture, crack.points, crack.shade, crack.uv);
            }
            gl.polygonOffset(previousFactor, previousUnits);
            if (!previousOffset) {
                gl.disable(gl.POLYGON_OFFSET_FILL);
            }
            gl.depthFunc(previousDepthFunc);
        }
        gl.depthMask(true);
        g.endDraw();
        noTint();
        image(this.frame, 0, 0, w / this.zoom, h / this.zoom);
    };

    WorldRenderer.prototype.renderInventoryPlayer = function(preview, modelScale, feetY) {
        var w = this.frame.width;
        var h = this.frame.height;
        var focal = 4096;
        var near = focal - 4 * tileSize;
        var far = focal + 4 * tileSize;
        var g = this.surface;
        var gl = this.gl;
        this.zoom = 1;
        this.shiftX = 0;
        this.shiftY = 0;
        this.clearFaces.length = 0;
        this.cutoutFaces.length = 0;
        this.crackFaces.length = 0;
        this.crackTexture = null;
        this.modelLightStyle = null;
        this.captureCrack = false;
        g.beginDraw();
        g.camera(w / 2, h / 2, focal, w / 2, h / 2, 0, 0, 1, 0);
        g.frustum(-w * near / (2 * focal), w * near / (2 * focal),
            -h * near / (2 * focal), h * near / (2 * focal), near, far);
        g.noStroke();
        g.noTint();
        g.textureMode(NORMAL);
        gl.depthMask(true);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        this.actor = {x: w / 2, y: feetY, unit: tileSize * 1.8 / 32 * modelScale,
            cosine: 1, sine: 0, lightStyle: 15};
        player.render(-player.w / 2, -tileSize * 1.8, tileSize * 1.8, 1, preview, this);
        this.actor = null;
        for (var i = 0; i < this.cutoutFaces.length; i++) {
            var face = this.cutoutFaces[i];
            this.drawQuad(face.texture, face.points, face.shade, face.uv);
        }
        this.clearFaces.sort(function(a, b) {
            return b.depth - a.depth;
        });
        gl.depthMask(false);
        for (var j = 0; j < this.clearFaces.length; j++) {
            var transparent = this.clearFaces[j];
            this.drawQuad(transparent.texture, transparent.points, transparent.shade, transparent.uv);
        }
        gl.depthMask(true);
        g.endDraw();
    };

    var worldRenderer = new WorldRenderer();
    var inventoryPlayerRenderer = new WorldRenderer();

    var updateCameraPosition = function(centerX, centerY, viewportWidth, viewportHeight, mouseOffsetX, mouseOffsetY, elapsed, vx, vy) {
        var limitX = min(tileSize * 0.65, viewportWidth * 0.08);
        var limitY = min(tileSize * 0.9, viewportHeight * 0.08);
        var aimX = mouseOffsetX * tileSize * 0.75;
        var aimY = mouseOffsetY * tileSize * 0.5;
        var leadX = constrain(vx * 2, -limitX, limitX) + aimX;
        var fallingLead = player && !player.onGround && vy > 0 ? 3 : 2;
        var leadY = constrain(vy * fallingLead, -limitY * 1.5, limitY * 1.5) + aimY;
        if (!camera.initialized) {
            camera.followX = centerX;
            camera.followY = centerY;
            camera.lookX = aimX;
            camera.lookY = aimY;
            camera.initialized = true;
        } else if (player.health <= 0) {
            return;
        } else {
            var followBlend = 1 - pow(0.5, elapsed / cameraFollowHalfLife);
            var lookBlend = 1 - pow(0.5, elapsed / cameraLookHalfLife);
            camera.followX += (centerX - camera.followX) * followBlend;
            camera.followY += (centerY - camera.followY) * followBlend;
            camera.lookX += (leadX - camera.lookX) * lookBlend;
            camera.lookY += (leadY - camera.lookY) * lookBlend;
        }
        camera.x = camera.followX + camera.lookX - viewportWidth / 2;
        camera.y = camera.followY + camera.lookY - viewportHeight / 2;
    };

    var render = function(alpha, frameElapsed) {
        frameLightStyles = {};
        updateHeldTorch();
        var px = player.previousX + (player.x - player.previousX) * alpha;
        var py = player.previousY + (player.y - player.previousY) * alpha;
        var playerHeight = player.previousH + (player.h - player.previousH) * alpha;
        var renderVx = player.previousVx + (player.vx - player.previousVx) * alpha;
        var renderVy = player.previousVy + (player.vy - player.previousVy) * alpha;
        var speed = sqrt(renderVx * renderVx + renderVy * renderVy) / tileSize;
        var mouseOffsetX = constrain((mouseX - width / 2) / (width / 2), -1, 1);
        var mouseOffsetY = constrain((mouseY - height / 2) / (height / 2), -1, 1);
        var mouseDistance = min(1, sqrt(mouseOffsetX * mouseOffsetX + mouseOffsetY * mouseOffsetY));
        var targetZoom = constrain(1.5 - min(speed, 0.5) * 0.12 - mouseDistance * 0.025, 1.415, 1.5);
        var mainProjectile = selectedStack();
        var offProjectile = offhand[0];
        if ((mainProjectile && (mainProjectile.id === "bow" || mainProjectile.id === "snowball" || mainProjectile.id === "wind_charge")) ||
                (offProjectile && (offProjectile.id === "bow" || offProjectile.id === "snowball" || offProjectile.id === "wind_charge"))) {
            targetZoom /= 1 + 1.5 * mouseDistance;
        }
        var fallingView = !player.onGround ? constrain(renderVy / (tileSize * 0.4), 0, 1) : 0;
        targetZoom /= 1 + 0.5 * fallingView;
        targetZoom *= 70 / settings.fov;
        var angleBlend = 1 - pow(1 - 0.035, frameElapsed / (1000 / 60));
        var targetAngleX = -mouseOffsetX * 5 - constrain(renderVx / tileSize * 3, -1, 1);
        var targetAngleY = mouseOffsetY * 5 + constrain(renderVy / tileSize * 2, -1, 1);
        if (player.health > 0) {
            camera.angleX += (targetAngleX - camera.angleX) * angleBlend;
            camera.angleY += (targetAngleY - camera.angleY) * angleBlend;
        }
        var zoomBlend = 1 - pow(1 - zoomSmoothing, frameElapsed / (1000 / 60));
        if (!camera.initialized) {
            camera.zoom = targetZoom;
        } else if (player.health > 0) {
            camera.zoom += (targetZoom - camera.zoom) * zoomBlend;
        }
        var viewportWidth = width / camera.zoom;
        var viewportHeight = height / camera.zoom;
        updateCameraPosition(px + player.w / 2, py + playerHeight / 2, viewportWidth, viewportHeight,
            mouseOffsetX, mouseOffsetY, frameElapsed, renderVx, renderVy);
        var biomeX = constrain(floor((player.x + player.w / 2) / tileSize), worldMinX, worldMaxX);
        var biomeY = constrain(floor(player.y / tileSize), 0, worldHeight - 1);
        renderSky(biomeTypes[getBiomeId(biomeX, biomeY) || defaultBiome], alpha);

        var renderPadding = 3;
        var startX = max(worldMinX, floor(camera.x / tileSize) - renderPadding);
        var endX = min(worldMaxX, floor((camera.x + viewportWidth) / tileSize) + renderPadding);
        var startY = max(0, floor(camera.y / tileSize) - renderPadding);
        var endY = min(worldHeight - 1, floor((camera.y + viewportHeight) / tileSize) + renderPadding);
        renderLighting(startX, endX, startY, endY);
        var hurtAge = millis() - player.hurtTime;
        var hurtAngle = 0;
        if (hurtAge >= 0 && hurtAge < 500) {
            var hurtProgress = 1 - hurtAge / 500;
            hurtAngle = -3 * sin(pow(hurtProgress, 4) * 180);
        }
        pushMatrix();
        translate(width / 2, height / 2);
        rotate(hurtAngle);
        translate(-width / 2, -height / 2);
        pushMatrix();
        scale(camera.zoom);
        var focal = max(width, height) / camera.zoom;
        var depthView = {
            focal: focal,
            backScale: focal / (focal + tileSize),
            x: width / (2 * camera.zoom) - sin(camera.angleX) * focal,
            y: height / (2 * camera.zoom) + sin(camera.angleY) * focal
        };
        diagnosticPhase = "drawing the 3D world";
        worldRenderer.render({left: startX, right: endX, top: startY, bottom: endY}, depthView, alpha);
        var hit = targetedBlock();
        var targetObstructed = livingBlocksTarget(hit);
        if (targetObstructed) {
            hit = null;
        }
        var hitSnowLayers = hit ? blockTypes[blockAt(hit.x, hit.y)].snowLayers : 0;
        var placement = hit || targetObstructed ? null : airPlacementTarget();
        if (placement) {
            var mainBlock = selectedBlockId("main");
            var offBlock = selectedBlockId("off");
            var mainStack = stackForHand("main");
            var offStack = stackForHand("off");
            var mainSupport = mainBlock !== null ? placementSupport(mainBlock, placement.x, placement.y) : null;
            var offSupport = offBlock !== null ? placementSupport(offBlock, placement.x, placement.y) : null;
            var canPlace = (mainBlock !== null && canPlaceBlock(placement.x, placement.y, mainBlock, mainSupport)) ||
                (offBlock !== null && canPlaceBlock(placement.x, placement.y, offBlock, offSupport));
            if (!canPlace && ((mainStack && mainStack.id === "water_bucket") ||
                    (offStack && offStack.id === "water_bucket") ||
                    (mainStack && mainStack.id === "lava_bucket") || (offStack && offStack.id === "lava_bucket"))) {
                canPlace = canWaterEnter(placement.x, placement.y);
            }
            if (!canPlace) {
                placement = null;
            }
        }
        if (placement) {
            noFill();
            stroke(212, 175, 55);
            strokeWeight(1);
            rect(placement.x * tileSize - camera.x, placement.y * tileSize - camera.y, tileSize, tileSize);
        }
        if (hit && !hitSnowLayers) {
            noFill();
            var mouseBlockX = floor((mouseX / camera.zoom + camera.x) / tileSize);
            var mouseBlockY = floor((mouseY / camera.zoom + camera.y) / tileSize);
            if (hit.x === mouseBlockX && hit.y === mouseBlockY) {
                stroke(212, 175, 55);
            } else {
                stroke(0);
            }
            strokeWeight(1);
            if (hit.stair) {
                var points = hit.stair.corners;
                var stepUnit = tileSize / 16;
                var stairX = hit.x * tileSize - camera.x;
                var stairY = hit.y * tileSize - camera.y;
                for (var edge = 0; edge < points.length; edge++) {
                    var from = points[edge];
                    var to = points[(edge + 1) % points.length];
                    line(stairX + from[0] * stepUnit, stairY + from[1] * stepUnit,
                        stairX + to[0] * stepUnit, stairY + to[1] * stepUnit);
                }
            } else if (hit.outline) {
                var bounds = hit.outline;
                var unit = tileSize / 16;
                var blockX = hit.x * tileSize - camera.x;
                var blockY = hit.y * tileSize - camera.y;
                var mid = tileSize / 2;
                var corner = projectWorldDepth(depthView, blockX + bounds[0] * unit, blockY + bounds[1] * unit, mid);
                rect(corner[0], corner[1], (bounds[2] - bounds[0]) * unit * corner[2],
                    (bounds[3] - bounds[1]) * unit * corner[2]);
            } else {
                rect(hit.x * tileSize - camera.x, hit.y * tileSize - camera.y, tileSize, tileSize);
            }
        }
        noStroke();
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            var ex = entity.previousX + (entity.x - entity.previousX) * alpha;
            var ey = entity.previousY + (entity.y - entity.previousY) * alpha;
            var renderHeight = entity.previousH + (entity.h - entity.previousH) * alpha;
            diagnosticPhase = entity === player ? "drawing player" : "drawing entities";
            if (!entity.living && !(entity instanceof ItemEntity) &&
                    !(entity instanceof Snowball) && !(entity instanceof ExperienceOrb)) {
                entity.render(ex - camera.x, ey - camera.y, renderHeight, alpha);
            }
        }
        if (hitSnowLayers) {
            noFill();
            stroke(212, 175, 55);
            strokeWeight(1);
            var outlineHeight = tileSize * hitSnowLayers / 8;
            rect(hit.x * tileSize - camera.x, (hit.y + 1) * tileSize - camera.y - outlineHeight, tileSize, outlineHeight);
            noStroke();
        }
        diagnosticPhase = "drawing weather";
        popMatrix();
        diagnosticPhase = "drawing light overlay";
        if (debugVisible) {
            renderDebugGeometry(startX, endX, startY, endY, alpha);
        }
        popMatrix();
        if (eyesInWater(player)) {
            noStroke();
            fill(17, 64, 132, 82);
            rect(0, 0, width, height);
        }
        if (hurtAge >= 0 && hurtAge < 350) {
            var damageOverlayAlpha = 85 * (1 - hurtAge / 350);
            noStroke();
            fill(190, 0, 0, damageOverlayAlpha);
            rect(0, 0, width, height);
        }
        diagnosticPhase = "drawing survival HUD";
        renderHotbar();
        renderAttackCooldown(alpha);
        if (simulationTicks < attributeSwapNoticeUntil && !sleepState) {
            pixelFont.draw("Attribute Swap!", width / 2, 20, 1, "center", 255, 255, 85, true);
        }
        renderSleepOverlay();
        if (debugVisible && !sleepState) {
            renderDebugInfo();
        }
    };

    var logoData = null;
    var logoState = {
        index: 0,
        canvas: null,
        image: null,
        width: 0,
        height: 0,
        status: "idle",
        retryAt: 0
    };

    var requestLogo = function() {
        if (logoData || logoState.status === "loading" || millis() < logoState.retryAt) {
            return;
        }
        if (!hasBankLoader()) {
            logoState.status = "unavailable";
            logoState.retryAt = millis() + 5000;
            return;
        }
        logoState.status = "loading";
        try {
            loadBankScript(assetBase + "ui/logo.js", function(incoming) {
                var data = incoming;
                if (typeof data !== "string" || !data.length) {
                    logoState.status = "error";
                    logoState.retryAt = millis() + 5000;
                    return;
                }
                logoData = data;
                logoState.status = "building";
            }, function() {
                logoState.status = "error";
                logoState.retryAt = millis() + 5000;
            });
        } catch (error) {
            logoState.status = "error";
            logoState.retryAt = millis() + 5000;
        }
    };

    var readLogoNumber = function() {
        var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
        var value = 0;
        var multiplier = 1;
        var part;
        do {
            part = alphabet.indexOf(logoData.charAt(logoState.index++));
            value += (part % 32) * multiplier;
            multiplier *= 32;
        } while (part >= 32);
        return value % 2 === 0 ? value / 2 : -(value + 1) / 2;
    };

    var buildLogo = function() {
        if (logoState.image) {
            return;
        }
        if (!logoData) {
            requestLogo();
            return;
        }
        if (!logoState.canvas) {
            logoState.width = floor(min(width - 32, 500));
            var logoScale = logoState.width / 370;
            logoState.height = ceil(80 * logoScale);
            logoState.canvas = createGraphics(logoState.width, logoState.height, P2D);
            logoState.canvas.background(0, 0, 0, 0);
            logoState.canvas.translate(-20 * logoScale, -160 * logoScale);
            logoState.canvas.scale(0.1 * logoScale);
        }
        var g = logoState.canvas;
        var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
        var count = 0;
        while (logoState.index < logoData.length && count < 150) {
            var op = alphabet.indexOf(logoData.charAt(logoState.index++));
            if (op === 0) {
                var redValue = readLogoNumber();
                var greenValue = readLogoNumber();
                var blueValue = readLogoNumber();
                var context = g.externals && g.externals.context;
                if (context) {
                    context.globalCompositeOperation = redValue === 255 && greenValue === 255 && blueValue === 255 ? "destination-out" : "source-over";
                    g.fill(redValue, greenValue, blueValue);
                } else if (redValue === 255 && greenValue === 255 && blueValue === 255) {
                    g.fill(26, 31, 32);
                } else {
                    g.fill(redValue, greenValue, blueValue);
                }
            } else if (op === 1) {
                g.noStroke();
            } else if (op === 2) {
                g.beginShape();
            } else if (op === 3) {
                g.vertex(readLogoNumber(), readLogoNumber());
            } else if (op === 4) {
                g.endShape(CLOSE);
            } else if (op === 5) {
                g.stroke(readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 6) {
                g.strokeWeight(readLogoNumber());
            } else if (op === 7) {
                g.strokeCap(ROUND);
            } else if (op === 8) {
                g.strokeJoin(BEVEL);
            } else if (op === 9) {
                g.quad(readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 10) {
                g.line(readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 11) {
                g.noFill();
            } else if (op === 12) {
                g.triangle(readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber(), readLogoNumber());
            } else if (op === 13) {
                g.strokeCap(SQUARE);
            } else if (op === 14) {
                g.strokeJoin(MITER);
            } else if (op === 15) {
                g.endShape();
            }
            count++;
        }
        if (logoState.index >= logoData.length) {
            if (g.externals && g.externals.context) {
                g.externals.context.globalCompositeOperation = "source-over";
            }
            logoState.image = g.get();
            logoState.canvas = null;
            logoState.status = "ready";
            logoData = null;
        }
    };

    var homeButtonBounds = function() {
        var buttonWidth = min(280, width - 40);
        return {
            x: (width - buttonWidth) / 2,
            y: height * 0.52,
            w: buttonWidth,
            h: 48
        };
    };

    var homeButtonHovered = function() {
        var button = homeButtonBounds();
        return mouseX >= button.x && mouseX < button.x + button.w && mouseY >= button.y && mouseY < button.y + button.h;
    };

    var stockStartingInventory = function() {
        var quickItems = [
            "netherite_axe", "mace", "bow", "netherite_sword", "wind_charge",
            "golden_apple", "water_bucket", "oak_planks", "mace"
        ];
        for (var i = 0; i < quickItems.length; i++) {
            var id = quickItems[i];
            hotbar[i] = makeStack(id, itemTypes[id].maxStack);
        }
        var slot = 0;
        for (var pass = 0; pass < 2; pass++) {
            for (var j = 0; j < startingItemIds.length; j++) {
                var item = startingItemIds[j];
                var count = itemTypes[item].maxStack;
                if (quickItems.indexOf(item) < 0 && (count > 1) === (pass === 0)) {
                    inventory[slot++] = makeStack(item, count);
                }
            }
        }
        var kit = {
            netherite_pickaxe: {efficiency: 5, fortune: 3, unbreaking: 3, mending: 1},
            netherite_axe: {sharpness: 5, efficiency: 5, unbreaking: 3, mending: 1},
            netherite_shovel: {efficiency: 5, unbreaking: 3, mending: 1},
            netherite_hoe: {efficiency: 5, unbreaking: 3, mending: 1},
            netherite_sword: {sharpness: 5, sweeping_edge: 3, unbreaking: 3, fire_aspect: 2, mending: 1},
            netherite_helmet: {protection: 4, unbreaking: 3, mending: 1},
            netherite_chestplate: {protection: 4, unbreaking: 3, mending: 1},
            netherite_leggings: {protection: 4, unbreaking: 3, mending: 1},
            netherite_boots: {protection: 4, feather_falling: 4, unbreaking: 3, mending: 1},
            mace: {density: 5, wind_burst: 1, unbreaking: 3, mending: 1},
            enchanted_book: {protection: 4}
        };
        var kitGroups = [hotbar, inventory];
        for (var group = 0; group < kitGroups.length; group++) {
            for (var k = 0; k < kitGroups[group].length; k++) {
                var kitStack = kitGroups[group][k];
                if (kitStack && kit[kitStack.id]) {
                    enchantStack(kitStack, kit[kitStack.id]);
                }
            }
        }
        hotbar[1] = enchantStack(makeStack("mace", 1), {breach: 4, unbreaking: 3, mending: 1});
        offhand[0] = enchantStack(makeStack("shield", 1), {unbreaking: 3, mending: 1});
        var equippedItems = ["netherite_helmet", "netherite_chestplate", "netherite_leggings", "netherite_boots"];
        for (var armorSlot = 0; armorSlot < equippedItems.length; armorSlot++) {
            for (var inventorySlot = 0; inventorySlot < inventory.length; inventorySlot++) {
                if (inventory[inventorySlot] && inventory[inventorySlot].id === equippedItems[armorSlot]) {
                    armor[armorSlot] = inventory[inventorySlot];
                    inventory[inventorySlot] = null;
                    break;
                }
            }
        }
        var extraSwordSlot = inventory.indexOf(null);
        if (extraSwordSlot >= 0) {
            inventory[extraSwordSlot] = enchantStack(makeStack("netherite_sword", 1),
                {sharpness: 5, sweeping_edge: 3, knockback: 2, unbreaking: 3, fire_aspect: 2, mending: 1});
        }
        var silkPickaxeSlot = inventory.indexOf(null);
        if (silkPickaxeSlot >= 0) {
            inventory[silkPickaxeSlot] = enchantStack(makeStack("netherite_pickaxe", 1),
                {efficiency: 5, silk_touch: 1, unbreaking: 3, mending: 1});
        }
        inventoryPage = 0;
    };

