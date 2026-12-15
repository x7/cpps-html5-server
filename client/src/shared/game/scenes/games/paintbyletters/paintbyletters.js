import { MovieScene } from "../movie/movieScene.js";
import { createBookGlobals, createBookShell } from "./paintbylettersHelper.js";

const ASSET_PATH = "/shared/assets/games/paintbyletters";

export class PaintByLettersScene extends MovieScene {
    constructor(key, book) {
        super(key);
        this.setMovie("paintbyletters", ASSET_PATH, book);
    }

    createContent() {
        super.createContent();
        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    createShell() {
        return createBookShell(this);
    }

    createExtras(shell) {
        return createBookGlobals(shell);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        super.closeGame();
        this.showWorld();
    }
}
