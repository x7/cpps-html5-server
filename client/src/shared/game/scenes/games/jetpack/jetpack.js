import movieNames from "../../../gamedata/games/jetpack/movieNames.json";
import { startMovie } from "../movie/movieGameHelper.js";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { createScripts } from "./jetpackGame.js";
import { resetGameState, runIntervals } from "./jetpackState.js";
import { ARROW_KEYS } from "../keys.js";

export class JetPackAdventureScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "jetpackadventure_",
            assetPath: "/shared/assets/games/jetpack",
            atlasPrefix: "jetpack-",
            keys: ARROW_KEYS,
            options: { masks: "boxes", exactLabels: true, replaysSameFrame: true, releasesUnused: true }
        });
    }

    startGame(movieHolder) {
        resetGameState(this);
        startMovie(this, movieHolder, createScripts(this), { names: movieNames });
    }

    tick() {
        runIntervals(this);
        super.tick();
    }
}
