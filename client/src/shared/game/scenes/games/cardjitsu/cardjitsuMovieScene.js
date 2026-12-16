import { MovieGameScene } from "../movie/movieGameScene.js";

export class CardJitsuMovieScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "cardjitsu_",
            assetPath: "/shared/assets/games/cardjitsu",
            atlasPrefix: "cardjitsu-",
            options: { masks: "groups", tints: "folded", exactLabels: true, firstNameWins: true, keepFieldText: true }
        });
    }
}
