import symbols from "../../../gamedata/games/cardjitsuwater/symbols.json";
import { SenseiScene } from "../cardjitsu/sensei.js";
import { createSuitSenseiFrames, setupQuestions, SuitSenseiWidget } from "../cardjitsu/suitSenseiHelper.js";
import { WATER_MOVIE } from "./waterHelper.js";
import { createWaterMenus, pickGreeting, WATER_QUESTIONS } from "./waterSenseiHelper.js";

const NINJA_RANK = 5;

export class WaterSenseiScene extends SenseiScene {
    constructor(key) {
        super(key);
        this.symbols = symbols;
        this.setMovie(WATER_MOVIE);
    }

    createScripts() {
        return { frames: createSuitSenseiFrames(), buttons: {} };
    }

    createWidget() {
        return new SuitSenseiWidget(this);
    }

    openMenu(packet) {
        super.openMenu(packet);
        setupQuestions(this.menu, WATER_QUESTIONS);

        const background = this.gameClip.child("menus.background.hitarea");
        background.onRelease = () => this.menu.handleClick();
        background.onRollOver = () => this.menu.handleMouseOver();
    }

    getMenuSettings({ hasWaterDeck, fireRank, ownedItems }) {
        const menus = createWaterMenus(fireRank === NINJA_RANK, ownedItems);
        const firstMenu = hasWaterDeck ? pickGreeting(this.getWornItems(), ownedItems) : "firstWelcome";

        return { menus, firstMenu, optionPadding: 77.6 };
    }
}
