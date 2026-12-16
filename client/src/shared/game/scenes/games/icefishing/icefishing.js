import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import uiData from "../../../gamedata/games/icefishing/ui.json";
import { playMusic } from "../movie/movieGameHelper.js";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { resetGameState } from "./icefishingState.js";
import { startGame } from "./icefishingGame.js";

const ASSET_KEY = "icefishing_";
const ASSET_PATH = "/shared/assets/games/icefishing";

export class IceFishingScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: ASSET_KEY,
            assetPath: ASSET_PATH,
            options: { masks: "boxes", exactLabels: true, replaysSameFrame: true, firstNameWins: true }
        });
    }

    preloadContent() {
        if(!this.textures.exists(ASSET_KEY)) {
            this.load.multiatlas(ASSET_KEY, `${ASSET_PATH}/icefishing.json`, `${ASSET_PATH}/`);
        }

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: ASSET_KEY + "movie",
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
            this.load.audio(ASSET_KEY + name, `${ASSET_PATH}/${file}`);
        }
    }

    createContent() {
        this.cache.json.add(ASSET_KEY + "ui", uiData);
        super.createContent();
        playMusic(this, uiData.music.key, uiData.music.volume);
    }

    startGame(movieHolder) {
        resetGameState(this);
        startGame(this, movieHolder);
    }
}
