import symbols from "../../../gamedata/games/cardjitsuwater/symbols.json";
import { SuitGameScene } from "../cardjitsu/suitGame.js";
import { playSound } from "../movie/movieGameHelper.js";
import { WaterEngine } from "./waterEngine.js";
import { createWaterScripts, WATER_MOVIE } from "./waterHelper.js";

export class CardJitsuWaterScene extends SuitGameScene {
    constructor(key) {
        super(key);
        this.symbols = symbols;
        this.setMovie(WATER_MOVIE);
    }

    createScripts() {
        return createWaterScripts(this);
    }

    createEngine(movie) {
        playSound(this, "sfx_ambient_water", { loop: true, volume: 0.75 });
        this.startMusic("backgroundLoop", 0.6);

        return new WaterEngine(this, movie.root);
    }
}
