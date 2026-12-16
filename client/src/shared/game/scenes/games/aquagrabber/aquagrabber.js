import Phaser from "phaser";
import { ARROW_KEYS, SPACE } from "../keys.js";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { startGame } from "./aquagrabberGame.js";

const ASSET_KEY = "aquagrabber_";
const KEYS = [SPACE, ...ARROW_KEYS];

export class AquaGrabberScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: ASSET_KEY,
            assetPath: "/shared/assets/games/aquagrabber",
            atlasPrefix: "aquagrabber-",
            keys: KEYS,
            options: { masks: "textures", redrawsMasks: true, tints: "combined", fontKey: ASSET_KEY, runsSkippedFrames: true, hitsInvisibleShapes: true }
        });
    }

    startGame(movieHolder) {
        // TODO: stamps only last for this session, nothing gets sent to the server yet
        this.stamps = new Set();
        this.sfx = new Map();
        this.sfxTimer = null;
        startGame(this, movieHolder);
    }

    createContent() {
        super.createContent();

        // stageBackground
        const stageBackground = this.add.rectangle(0, 0, this.ui.width, this.ui.height, Phaser.Display.Color.HexStringToColor(this.ui.background).color);
        stageBackground.setOrigin(0, 0);
        this.children.sendToBack(stageBackground);
    }

    sendStamp(id) {
        this.stamps.add(id);
    }

    hasStamp(id) {
        return this.stamps.has(id);
    }
}
