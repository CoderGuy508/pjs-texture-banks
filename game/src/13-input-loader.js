frameRate(60);
noSmooth();
draw = function() {
    try {
        diagnosticPhase = "updating game";
        game.frame();
        diagnosticPhase = "drawing signature";
        drawSignature();
        var now = millis();
        if (fpsStart === 0) {
            fpsStart = now;
        }
        fpsFrames++;
        if (now - fpsStart >= 500) {
            fpsValue = round(fpsFrames * 1000 / (now - fpsStart));
            fpsFrames = 0;
            fpsStart = now;
        }
        pushStyle();
        if (!game.isDebug() && game.showFps()) {
            diagnosticPhase = "drawing FPS";
            pixelFont.draw(fpsValue + " FPS", 8, 8, 1, "left", 255, 255, 255, true);
        }
        popStyle();
    } catch (error) {
        frameFailure = error && error.message ? error.message : String(error);
        noLoop();
        resetMatrix();
        background(28, 28, 28);
        fill(255, 255, 255);
        textAlign(LEFT, TOP);
        textSize(14);
        text("Game stopped during a frame.", 15, 30);
        text("Line: " + (error && typeof error.row === "number" ? error.row + 1 : "unknown"), 15, 55);
        text("Loop: " + (error && error.infiniteLoopNodeType ? error.infiniteLoopNodeType : "unknown"), 15, 80);
        text("Error: " + (error && error.infiniteLoopNodeType ? "Execution time limit" :
            error && error.message ? error.message : String(error)), 15, 105);
        text("Phase: " + diagnosticPhase, 15, 130);
    }
};
keyPressed = function() {
    if (keyCode !== 27) {
        game.keyDown(keyCode, String(key));
    }
};
keyReleased = function() {
    game.keyUp(keyCode);
};
var leftMouseHeld = false;
var rightMouseHeld = false;
var inputCanvas = processing.externals.canvas;
var inputHost = (function() {
    return this;
}());
if (inputCanvas.minecraftMouseHandlers) {
    inputCanvas.removeEventListener("mousedown", inputCanvas.minecraftMouseHandlers.press);
    inputHost.removeEventListener("mouseup", inputCanvas.minecraftMouseHandlers.release);
    inputHost.removeEventListener("blur", inputCanvas.minecraftMouseHandlers.blur);
    if (inputCanvas.minecraftMouseHandlers.escape) {
        inputHost.removeEventListener("keydown", inputCanvas.minecraftMouseHandlers.escape, true);
    }
}
var inputPress = function(event) {
    if (event.button === 0 && !leftMouseHeld) {
        leftMouseHeld = true;
        game.click(LEFT);
    } else if (event.button === 2 && !rightMouseHeld) {
        rightMouseHeld = true;
        game.click(RIGHT);
    }
};
var inputRelease = function(event) {
    if (event.button === 0 && leftMouseHeld) {
        leftMouseHeld = false;
        game.release(LEFT);
    } else if (event.button === 2 && rightMouseHeld) {
        rightMouseHeld = false;
        game.release(RIGHT);
    }
};
var inputBlur = function() {
    if (leftMouseHeld) {
        leftMouseHeld = false;
        game.release(LEFT);
    }
    if (rightMouseHeld) {
        rightMouseHeld = false;
        game.release(RIGHT);
    }
};
var inputEscape = function(event) {
    if ((event.key === "Escape" || event.keyCode === 27) && !event.repeat &&
            (event.target === inputCanvas || inputHost.document.activeElement === inputCanvas)) {
        event.preventDefault();
        game.keyDown(27, "");
    }
};
inputCanvas.minecraftMouseHandlers = {press: inputPress, release: inputRelease, blur: inputBlur, escape: inputEscape};
inputHost.addEventListener("keydown", inputEscape, true);
inputCanvas.addEventListener("mousedown", inputPress);
inputHost.addEventListener("mouseup", inputRelease);
inputHost.addEventListener("blur", inputBlur);
mousePressed = function() {
};
mouseReleased = function() {
};

hasBankLoader = function() {
    var host = (function() {
        return this;
    }());
    return !!(host.$ && typeof host.$.getScript === "function");
};
loadBankScript = function(url, onReady, onError) {
    var host = (function() {
        return this;
    }());
    var receive = function() {
        var file = url.slice(url.lastIndexOf("/") + 1);
        var incoming;
        switch (file) {
            case "skin-bank.js": incoming = host.minecraftDefaultSkin; break;
            case "weather-bank.js": incoming = host.minecraftWeatherTextures; break;
            case "sky-bank.js": incoming = host.minecraftSkyTextures; break;
            case "item-bank.js": incoming = host.minecraftItemTextures; break;
            case "cow-bank.js": incoming = host.minecraftCowTextures; break;
            case "pig-bank.js": incoming = host.minecraftPigTextures; break;
            case "sheep-bank.js": incoming = host.minecraftSheepTextures; break;
            case "chest-bank.js": incoming = host.minecraftChestTextures; break;
            case "enchant-bank.js": incoming = host.minecraftEnchantTextures; break;
            case "golden-apple-bank.js": incoming = host.minecraftGoldenAppleTextures; break;
            case "hud-bank.js": incoming = host.minecraftHudTextures; break;
            case "logo.js": incoming = host.minecraftLogoData; break;
            default:
                var libraryMarker = "/minecraft-26.4/";
                var libraryIndex = url.indexOf(libraryMarker);
                if (libraryIndex >= 0) {
                    var textureKey = url.slice(libraryIndex + libraryMarker.length, -3);
                    incoming = host.minecraftTextureLibrary && host.minecraftTextureLibrary[textureKey];
                } else {
                    incoming = host.minecraftTextureBanks && host.minecraftTextureBanks[file.slice(7, 8)];
                }
        }
        if (incoming) {
            onReady(incoming);
        } else {
            onError();
        }
    };
    var request = host.$.getScript(url);
    request.done(receive);
    request.fail(onError);
};


