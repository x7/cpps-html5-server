import { stopAllSounds } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { SCENE_GAME_BITS_AND_BOLTS } from "../../sceneNames";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { createGame, pressStage } from "./bitsandboltsGame.js";
import { pressPlayKey, SPACE_KEY } from "./bitsandboltsPlay.js";

export class BitsAndBoltsScene extends MovieScene {
    constructor() {
        super(SCENE_GAME_BITS_AND_BOLTS);
        this.setMovie({ assetKey: "game_bitsandbolts_", assetPath: "/modern/assets/games/bitsandbolts", keys: [SPACE_KEY] });
    }

    hideWorld() {
        startMinigame(this);
    }

    showWorld() {
        showRoom(this);
    }

    startGame(movieHolder) {
        super.startGame(movieHolder);
        this.bitsGame = createGame(this);
    }

    pressMouse(pointer) {
        super.pressMouse(pointer);
        pressStage(this.bitsGame, true);
    }

    releaseMouse(pointer) {
        super.releaseMouse(pointer);
        pressStage(this.bitsGame, false);
    }

    pressKey(event) {
        pressPlayKey(this.bitsGame, event.keyCode);
    }

    endGame(score) {
        stopAllSounds(this);
        endMinigame(this, score);
    }
}
