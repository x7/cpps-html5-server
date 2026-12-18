import symbols from "../../../gamedata/games/jetpack/symbols.json";
import { startMovie } from "../movie/movieGameHelper.js";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { createScripts, endInvulnerability, resetGameState } from "./jetpackGame.js";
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

    async createContent() {
        const progress = await this.loadProgress();
        this.savedLevel = progress.level ?? 1;

        super.createContent();
    }

    startGame(movieHolder) {
        resetGameState(this);
        startMovie(this, movieHolder, createScripts(this), { names: symbols });
    }

    tick() {
        endInvulnerability(this);
        super.tick();
    }
}
