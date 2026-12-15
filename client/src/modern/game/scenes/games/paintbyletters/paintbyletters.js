import { PaintByLettersScene } from "../../../../../shared/game/scenes/games/paintbyletters/paintbyletters";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_BURNT_OUT_BULBS, SCENE_GAME_LIME_GREEN_DOJO_CLEAN, SCENE_GAME_MY_PUFFLE } from "../../sceneNames";

const FIRST_PUFFLE_ITEM = 750;

class BookGameScene extends PaintByLettersScene {
    hideWorld() {
        startMinigame(this);
    }

    sendGameOver(score) {
        endMinigame(this, score);
    }

    showWorld() {
        showRoom(this);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }

    getColor() {
        return this.getClient().getColor();
    }

    getBodyColor() {
        return getColorTint(this.getColor());
    }

    getHandItem() {
        const puffle = this.getClient().getPuffle();

        return puffle == null ? null : FIRST_PUFFLE_ITEM + puffle.type;
    }
}

export class MyPuffleScene extends BookGameScene {
    constructor() {
        super(SCENE_GAME_MY_PUFFLE, "book1");
    }
}

export class BurntOutBulbsScene extends BookGameScene {
    constructor() {
        super(SCENE_GAME_BURNT_OUT_BULBS, "book2");
    }
}

export class LimeGreenDojoCleanScene extends BookGameScene {
    constructor() {
        super(SCENE_GAME_LIME_GREEN_DOJO_CLEAN, "book3");
    }
}
