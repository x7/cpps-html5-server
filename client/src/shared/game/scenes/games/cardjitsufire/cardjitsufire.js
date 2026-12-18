import symbols from "../../../gamedata/games/cardjitsufire/symbols.json";
import { SuitGameScene } from "../cardjitsu/suitGame.js";
import { FireEngine } from "./fireEngine.js";
import { createFireScripts, FIRE_MOVIE } from "./fireHelper.js";

export class CardJitsuFireScene extends SuitGameScene {
    constructor(key) {
        super(key);
        this.symbols = symbols;
        this.setMovie(FIRE_MOVIE);
    }

    createScripts() {
        return createFireScripts();
    }

    createEngine(movie) {
        this.startMusic("music");

        return new FireEngine(this, movie.root.child("fire_mc"));
    }
}
