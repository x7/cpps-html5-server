import { MovieGameScene } from "../movie/movieGameScene.js";
import { keyDown, startGame } from "./pufflerescueGame.js";
import { resetGameState } from "./pufflerescueState.js";
import { ARROW_KEYS } from "../keys.js";

export class PuffleRescueScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "pufflerescue_",
            assetPath: "/shared/assets/games/pufflerescue",
            atlasPrefix: "pufflerescue-",
            fontPath: "assets/fonts",
            keys: ARROW_KEYS,
            options: { masks: "filters", tints: "combined", exactLabels: true, replaysSameFrame: true, runsSkippedFrames: true, releasesUnused: true }
        });
    }

    startGame(movieHolder) {
        resetGameState(this);
        startGame(this, movieHolder);
    }

    createContent() {
        super.createContent();

        // All interactive events start here
        this.input.keyboard.on("keydown", () => {
            keyDown(this);
        });
        // All interactive events end here
    }
}
