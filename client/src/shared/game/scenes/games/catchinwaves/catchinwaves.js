import movieNames from "../../../gamedata/games/catchinwaves/movieNames.json";
import { playMusic } from "../timeline/timelineGameHelper.js";
import { TimelineGameScene } from "../timeline/timelineGameScene.js";
import { BUTTON_SCRIPTS } from "./wavesButtonScripts.js";
import { FRAME_SCRIPTS } from "./wavesScripts.js";
import { A, ARROW_KEYS, D, S, W } from "../keys.js";

const TRICK_KEYS = [W, A, S, D, ...ARROW_KEYS];

export class CatchinWavesScene extends TimelineGameScene {
    constructor(key) {
        super(key);
        this.setTimeline({
            assetKey: "catchinwaves_",
            assetPath: "/shared/assets/games/catchinwaves",
            fileName: "waves",
            fonts: ["CCFaceFront", "BurbankSmall", "CCComicrazy", "FrikiTiki", "CCComicrazyBold"],
            keys: TRICK_KEYS,
            frameScripts: FRAME_SCRIPTS,
            buttonScripts: BUTTON_SCRIPTS,
            names: movieNames
        });
    }

    startGame() {
        this.gameState.keys = {};
        playMusic(this, "backgroundLoop", 0.75);
    }

    pressKey(event) {
        this.gameState.keys[event.keyCode] = true;
    }

    releaseKey(event) {
        this.gameState.keys[event.keyCode] = false;
    }

    isSurfing() {
        const { root } = this.gameState;

        return root.currentFrame === root.definition.labels.gameplay;
    }

    pressMouse(pointer) {
        super.pressMouse(pointer);
        if(this.isSurfing()) {
            this.gameState.mouseIsDown = true;
        }
    }

    releaseMouse(pointer) {
        if(this.isSurfing()) {
            this.gameState.mouseIsDown = false;
        }

        super.releaseMouse(pointer);
    }
}
