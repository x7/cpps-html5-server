import { MovieGameScene } from "../movie/movieGameScene.js";
import { createGame, updateGame } from "./defenderGame.js";
import { placeHeldTower } from "./defenderTowers.js";

export class SystemDefenderScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.setMovie({
            assetKey: "systemdefender_",
            assetPath: "/shared/assets/games/systemdefender",
            options: { masks: "groups" }
        });
    }

    startGame(movieHolder) {
        this.defender = createGame(this, movieHolder);
    }

    tick() {
        super.tick();
        updateGame(this.defender);
    }

    releaseMouse(pointer) {
        placeHeldTower(this.defender);
        super.releaseMouse(pointer);
    }
}
