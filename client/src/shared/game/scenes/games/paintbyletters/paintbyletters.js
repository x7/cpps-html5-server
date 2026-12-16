import { MovieScene } from "../movie/movieScene.js";
import { createBookGlobals, createBookShell } from "./paintbylettersHelper.js";

const ASSET_PATH = "/shared/assets/games/paintbyletters";

export class PaintByLettersScene extends MovieScene {
    constructor(key, book) {
        super(key);
        this.setMovie({
            assetKey: `paintbyletters_${book}_`,
            assetPath: `${ASSET_PATH}/${book}`,
            fontPath: `${ASSET_PATH}/fonts`
        });
    }

    createShell() {
        return createBookShell(this);
    }

    createExtras(shell) {
        return createBookGlobals(shell);
    }
}
