import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { render, stopAllSounds } from "../../../../../shared/game/scenes/games/movie/movieSceneHelper.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { SCENE_GAME_SMOOTHIE_SMASH } from "../../sceneNames";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { clickStage, createGame, pressKey } from "./smoothiesmashGame.js";

const ASSET_PATH = "/modern/assets/games";

export class SmoothieSmashScene extends MovieScene {
    constructor() {
        super(SCENE_GAME_SMOOTHIE_SMASH);
        this.setMovie("game", ASSET_PATH, "smoothiesmash");
        this.fontPath = `${this.assetPath}/fonts`;
    }

    getBodyColor() {
        return getColorTint(this.sceneManager.getCurrentScene().client.getColor());
    }

    createShell() {
        return {};
    }

    createContent() {
        super.createContent();
        this.smoothieGame = createGame(this);

        // All interactive events start here
        this.input.on("pointerdown", () => {
            clickStage(this.smoothieGame);
        });

        this.input.keyboard.on("keyup", (event) => {
            pressKey(this.smoothieGame, event.keyCode, false);
        });
        // All interactive events end here

        render(this);
        startMinigame(this);
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    typeKey(event) {
        pressKey(this.smoothieGame, event.keyCode, true);
    }

    endGame(score) {
        stopAllSounds(this);
        endMinigame(this, score);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        super.closeGame();
        showRoom(this);
    }
}
