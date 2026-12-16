import { MovieGameScene } from "../movie/movieGameScene.js";
import { createGame } from "./pizzatronGame.js";
import { startMusic } from "./pizzatronHelper.js";

export class PizzatronScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "pizzatron_",
            assetPath: "/shared/assets/games/pizzatron",
            atlasPrefix: "pizzatron-",
            options: { masks: "groups", keepFieldText: true }
        });
    }

    startGame(movieHolder) {
        this.stamps = [];
        this.loopSound = null;
        this.movie = createGame(this, movieHolder);
    }

    createContent() {
        super.createContent();
        startMusic(this);
    }
}
