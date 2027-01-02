import Phaser from "phaser";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { receivePuzzle, revealChallenge } from "./drillsChallenge.js";
import { createHub, updateHub } from "./drillsHub.js";

const KEY_CODES = Phaser.Input.Keyboard.KeyCodes;

export class SpyDrillsScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "spydrills_",
            assetPath: "/shared/assets/games/spydrills",
            keys: [
                KEY_CODES.LEFT,
                KEY_CODES.RIGHT,
                KEY_CODES.UP,
                KEY_CODES.DOWN,
                KEY_CODES.SPACE,
                KEY_CODES.ENTER,
                KEY_CODES.ONE,
                KEY_CODES.TWO,
                KEY_CODES.THREE,
                KEY_CODES.FOUR,
                KEY_CODES.FIVE,
                KEY_CODES.SIX,
                KEY_CODES.SEVEN,
                KEY_CODES.EIGHT,
                KEY_CODES.NINE
            ],
            options: { masks: "groups" }
        });
    }

    askQuit() {}

    sendRoll() {}

    sendDrillStart() {}

    sendDrillWon() {}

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

    receivePuzzle(puzzle, attempt) {
        if(this.hub != null && !this.closed) {
            receivePuzzle(this.hub, puzzle, attempt);
        }
    }
}
