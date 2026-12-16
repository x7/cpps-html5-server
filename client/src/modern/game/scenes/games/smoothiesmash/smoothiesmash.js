import { stopAllSounds } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { SCENE_GAME_SMOOTHIE_SMASH } from "../../sceneNames";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { clickStage, createGame, pressKey } from "./smoothiesmashGame.js";

export class SmoothieSmashScene extends MovieScene {
    constructor() {
        super(SCENE_GAME_SMOOTHIE_SMASH);
        this.setMovie({ assetKey: "game_smoothiesmash_", assetPath: "/modern/assets/games/smoothiesmash" });
    }

    getBodyColor() {
        return getColorTint(this.sceneManager.getCurrentScene().client.getColor());
    }

    hideWorld() {
        startMinigame(this);
    }

    showWorld() {
        showRoom(this);
    }

    startGame(movieHolder) {
        super.startGame(movieHolder);
        this.smoothieGame = createGame(this);
    }

    createContent() {
        super.createContent();

        // All interactive events start here
        this.input.on("pointerdown", () => {
            clickStage(this.smoothieGame);
        });

        this.input.keyboard.on("keyup", (event) => {
            pressKey(this.smoothieGame, event.keyCode, false);
        });
        // All interactive events end here
    }

    pressKey(event) {
        pressKey(this.smoothieGame, event.keyCode, true);
    }

    endGame(score) {
        stopAllSounds(this);
        endMinigame(this, score);
    }
}
