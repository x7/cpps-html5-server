import Phaser from "phaser";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { revealChallenge } from "./drillsChallenge.js";
import { createHub, updateHub } from "./drillsHub.js";

const { LEFT, RIGHT, UP, DOWN, SPACE, ONE } = Phaser.Input.Keyboard.KeyCodes;
const NUMBER_KEYS = Array.from({ length: 9 }, (key, index) => ONE + index);

export class SpyDrillsScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "spydrills_",
            assetPath: "/shared/assets/games/spydrills",
            keys: [LEFT, RIGHT, UP, DOWN, SPACE, ...NUMBER_KEYS],
            options: { masks: "groups" }
        });
    }

    // hooks the versions fill in

    askQuit() {}

    sendRoll() {}

    sendComplete() {}

    leaveGame() {}

    startGame(movieHolder) {
        this.hub = createHub(this, movieHolder);
    }

    tick() {
        super.tick();
        updateHub(this.hub);
    }

    receiveChallenge(drills, medals) {
        if(this.hub != null && !this.closed) {
            revealChallenge(this.hub, drills, medals);
        }
    }
}
