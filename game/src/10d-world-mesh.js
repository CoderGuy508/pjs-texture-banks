    var worldMeshBlock = function(id) {
        var type = blockTypes[id];
        return type && type.solid && !type.glass && !type.shapes && !type.stair && !type.slab &&
            !type.farmland && !type.leaves && !type.door && !type.fence && !type.fenceGate && id !== furnaceBlockId;
    };

    var worldMeshAt = function(id, x, y) {
        return worldMeshBlock(id) && !naturalTreeAt(x, y);
    };

    var updateTreeFades = function() {
        var occupied = {};
        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            if (!entity.living || entity.health <= 0 || entity.remove) {
                continue;
            }
            var left = floor(entity.x / tileSize);
            var right = floor((entity.x + entity.w - 0.0001) / tileSize);
            var top = floor(entity.y / tileSize);
            var bottom = floor((entity.y + entity.h - 0.0001) / tileSize);
            for (var y = top; y <= bottom; y++) {
                for (var x = left; x <= right; x++) {
                    var tree = naturalTreeAt(x, y);
                    if (tree) {
                        occupied[tree] = true;
                        if (treeFadeLevels[tree] === undefined) {
                            treeFadeLevels[tree] = 1;
                        }
                    }
                }
            }
        }
        var names = Object.keys(treeFadeLevels);
        for (var n = 0; n < names.length; n++) {
            var name = names[n];
            var target = occupied[name] ? 0.55 : 1;
            treeFadeLevels[name] += (target - treeFadeLevels[name]) * 0.22;
            if (!occupied[name] && treeFadeLevels[name] > 0.995) {
                delete treeFadeLevels[name];
            }
        }
    };
    var treeFaceOccluded = function(x, y, tree) {
        if (!occludesBlockFace(x, y)) {
            return false;
        }
        var neighborTree = naturalTreeAt(x, y);
        if (neighborTree && treeFadeLevels[neighborTree] !== undefined && treeFadeLevels[neighborTree] < 0.995) {
            return !!tree && tree === neighborTree;
        }
        return true;
    };
    var fadedTreeTexture = function(texture, opacity) {
        if (!texture || opacity >= 0.995 || !texture.sourceImg) {
            return texture;
        }
        var step = constrain(round(opacity * 15), 1, 15);
        var fades = texture.treeFades || (texture.treeFades = {});
        if (!fades[step]) {
            var graphic = createGraphics(texture.width, texture.height, P2D);
            graphic.background(0, 0, 0, 0);
            var context = graphic.externals.context;
            context.globalAlpha = step / 15;
            context.drawImage(texture.sourceImg, 0, 0, texture.width, texture.height);
            context.globalAlpha = 1;
            fades[step] = graphic.get();
        }
        return fades[step];
    };

    var worldMeshUsesBlock = function(id) {
        var type = blockTypes[id];
        return id !== 0 && (worldMeshBlock(id) || isWater(id) || isLava(id) || type.glass || type.leaves ||
            type.slab || type.stair || type.snowLayers || type.depthModel || type.plant || type.door || type.bed || type.fence || type.fenceGate ||
            type.farmland || type.ladder || type.chest || type.fire || type.enchantingTable || type.anvil || id === furnaceBlockId);
    };

    var faceLightShade = function(style, faceShade) {
        var level = style % 16;
        var warm = style >= 16;
        var brightness = lightBrightness(level, warm);
        var red = brightness;
        var green = brightness;
        var blue = brightness;
        if (warm) {
            var glow = 0.086 * (level / 14) * brightness;
            red = min(1, red + glow);
            green = min(1, green + glow * 0.62);
            blue = min(1, blue + glow * 0.25);
        }
        return [round(faceShade * red), round(faceShade * green), round(faceShade * blue)];
    };

