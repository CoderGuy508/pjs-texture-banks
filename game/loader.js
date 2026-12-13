var loadingMessage = "Loading Minecraft...";
var gameHost = (function() {
    return this;
}());
gameHost.minecraftGameRevision = "main";
var gameRequest = gameHost.$.getScript("https://cdn.jsdelivr.net/gh/CoderGuy508/pjs-texture-banks@main/game/game.js");
gameRequest.done(function() {
    var instances = gameHost.Processing.instances;
    var instance = instances[instances.length - 1];
    if (!instance || !gameHost.minecraftKhanStart) {
        loadingMessage = "Could not start Minecraft.";
        return;
    }
    try {
        gameHost.minecraftKhanStart(instance);
    } catch (error) {
        loadingMessage = "Could not start Minecraft: " + error;
    }
});
gameRequest.fail(function() {
    loadingMessage = "Could not load Minecraft. Please restart.";
});
draw = function() {
    background(24, 24, 24);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(16);
    text(loadingMessage, width / 2, height / 2);
};
