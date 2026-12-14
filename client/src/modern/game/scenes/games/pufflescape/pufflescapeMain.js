import { createStage } from "./pufflescapeClip.js";
import { createMusic, stopAllMusic, stopGameSounds } from "./pufflescapeRuntime.js";
import { createSimulation, initSimulation, createDrag, initDrag } from "./pufflescapePhysics.js";
import { createPuffle, initPuffle } from "./pufflescapePuffle.js";
import { createHud, initHud } from "./pufflescapeHud.js";
import { createLevelManager } from "./pufflescapeLevel.js";
import { createUI, createScreens, initScreens, showPuffleSelect } from "./pufflescapeUI.js";

// Main.setup: same build order as the original so the stacking matches
export function setupGame(game, layer) {
    game.main = createStage(game.scene, layer);
    game.music = createMusic(game);
    game.sim = createSimulation(game);
    game.drag = createDrag(game);
    game.puffle = createPuffle(game);
    game.hud = createHud(game);
    game.ui = createUI(game);
    game.levelManager = createLevelManager(game);

    createScreens(game);
    initSimulation(game);
    initDrag(game);
    initPuffle(game);
    initHud(game);
    initScreens(game);
    showPuffleSelect(game);
}

export function endGame(game) {
    game.sim.endingGame = true;
    game.timers.clear();
    stopAllMusic(game);
    stopGameSounds(game);
    game.main.visible = false;
    game.ended = true;
    game.scene.sendGameOver(game.ui.levelSelect?.coins ?? 0);
}
