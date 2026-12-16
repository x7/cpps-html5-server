import { getClip } from "../timeline/player/missingClip.js";
import { resetCounts } from "./wavesCheckpoints.js";
import { showResetCutscene, showWaveCutscene } from "./wavesCutscenes.js";
import { LEVEL_START } from "./wavesState.js";
import { placeSurfaces } from "./wavesWorld.js";

function restartWave(game) {
    getClip(game.root, "cutscene").remove();
    getClip(game.root, "bg").gotoAndStop("normal");
    getClip(game.root, "wave.wave.bulk").gotoAndStop("normal");
    if(game.lives > 0) {
        game.lives -= 1;
    }

    const lives = getClip(game.root, "screeninterface.livesRemaining");
    lives.gotoAndStop(game.lives + 1);
    getClip(lives, "boardRemaining").gotoAndStop("normal");
    Object.assign(game, LEVEL_START);
    delete game.sharkBite;
    resetCounts(game);
    if(game.sharkAttack == true) {
        const shark = getClip(game.root, "shark");
        shark.x = -3000;
        shark.y = getClip(game.root, "map.water").y + 500;
        shark.gotoAndStop("gone");
    }

    restartPlayer(game);
    restartWorld(game);
    game.wavespeed = game.defaultwavespeed;
    game.lastPlayerY = getClip(game.root, "player").y;
    game.cutscenePlaced = false;
}

function restartPlayer(game) {
    const player = game.root.attach("player", "player", 100);
    game.lean = "forward";
    player.x = 480;
    player.y = 0;
    player.angle = 0;
    const puffle = getClip(game.root, "puffle");
    puffle.x = player.x + 100;
    puffle.y = player.y - 300;
    puffle.gotoAndStop("air");
}

function restartWorld(game) {
    const map = getClip(game.root, "map");
    const water = getClip(map, "water");
    water.x = 380;
    water.y = 240;
    water.gotoAndStop("wave");
    const wave = getClip(game.root, "wave");
    const curl = getClip(game.root, "wavecurl");
    curl.x = wave.x + 1510;
    curl.y = water.y - map.y;
    placeSurfaces(game);
    const surface = getClip(game.root, "watersurface");
    surface.gotoAndStop("normal");
    getClip(surface, "watertop").gotoAndStop("show");
    surface.scaleY = 1;
    wave.x = -1400;
    wave.y = 240;
}

export function resetLevel(scene) {
    const game = scene.gameState;
    if(game.waveOver == true) {
        showWaveCutscene(game);
        return;
    }

    if(game.cutscenePlaced == false) {
        showResetCutscene(game);
        return;
    }

    restartWave(game);
}
