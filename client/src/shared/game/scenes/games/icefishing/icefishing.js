import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { uiData, setMovieData } from "./icefishingData.js";
import { closeGame, setupMusic, SOUND_PREFIX } from "./icefishingHelper.js";
import { render, resetGameState, startMovie, tick } from "./icefishingGame.js";
import { pointerDown, pointerMove, pointerUp } from "./icefishingMovie.js";

const ASSET_PATH = "/shared/assets/games/icefishing";

export class IceFishingScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "icefishing",
            paths: [`${ASSET_PATH}/icefishing.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "icefishingMovie",
            paths: [`${ASSET_PATH}/movie.json`]
        });

        for(const font of uiData.fonts) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        for(const [name, file] of Object.entries(uiData.sounds)) {
            this.load.audio(SOUND_PREFIX + name, `${ASSET_PATH}/${file}`);
        }
    }

    createContent() {
        setMovieData(this.cache.json.get("icefishingMovie"));
        resetGameState(this);
        this.bodyColor = this.getBodyColor();
        this.tickAccumulator = 0;

        // movieHolder
        const movieHolder = this.add.container(0, 0);

        // movie
        const movie = startMovie(this, movieHolder);

        this.movieHolder = movieHolder;

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            pointerMove(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerdown", (pointer) => {
            pointerDown(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerup", (pointer) => {
            pointerUp(movie, pointer.x, pointer.y);
        });
        // All interactive events end here

        this.hideWorld();
        setupMusic(this);
        render(this);

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        const tickTime = 1000 / uiData.frameRate;
        this.tickAccumulator = Math.min(this.tickAccumulator + delta, tickTime * 5);

        let ticked = false;
        while(this.tickAccumulator >= tickTime) {
            this.tickAccumulator -= tickTime;
            tick(this);
            ticked = true;
        }

        if(ticked) {
            render(this);
        }
    }
}
