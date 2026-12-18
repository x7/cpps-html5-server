import symbols from "../../../gamedata/games/cardjitsufire/symbols.json";
import { SenseiScene } from "../cardjitsu/sensei.js";
import { setupQuestions, SuitSenseiWidget } from "../cardjitsu/suitSenseiHelper.js";
import { FIRE_MOVIE } from "./fireHelper.js";
import { createFireSenseiScripts, FIRE_MENUS, FIRE_QUESTIONS, getGreeting } from "./fireSenseiHelper.js";

export class FireSenseiScene extends SenseiScene {
    constructor(key) {
        super(key);
        this.symbols = symbols;
        this.setMovie(FIRE_MOVIE);
    }

    createScripts() {
        return createFireSenseiScripts(this);
    }

    createWidget() {
        return new SuitSenseiWidget(this);
    }

    openMenu(packet) {
        super.openMenu(packet);
        setupQuestions(this.menu, FIRE_QUESTIONS);
    }

    getMenuSettings({ hasFireDeck }) {
        const firstMenu = hasFireDeck ? getGreeting(this.getWornItems()) : "firstWelcome";

        return { menus: FIRE_MENUS, firstMenu, optionPadding: 77.6 };
    }
}
