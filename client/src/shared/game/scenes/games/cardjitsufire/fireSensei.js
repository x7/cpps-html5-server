import movieNames from "../../../gamedata/games/cardjitsufire/movieNames.json";
import { SenseiScene } from "../cardjitsu/sensei.js";
import { FIRE_MOVIE } from "./fireHelper.js";
import { createFireSenseiScripts, FIRE_MENUS, FireSenseiWidget, getGreeting, setupQuestions } from "./fireSenseiHelper.js";

export class FireSenseiScene extends SenseiScene {
    constructor(key) {
        super(key);
        this.movieNames = movieNames;
        this.setMovie(FIRE_MOVIE);
    }

    createScripts() {
        return createFireSenseiScripts(this);
    }

    createWidget() {
        return new FireSenseiWidget(this);
    }

    onNinjaData(packet) {
        const hadMenu = this.menu != null;
        super.onNinjaData(packet);
        if(this.menu != null && !hadMenu) {
            setupQuestions(this.menu);
        }
    }

    getMenuSettings({ hasFireDeck }) {
        const firstMenu = hasFireDeck ? getGreeting(this.getWornItems()) : "firstWelcome";

        return { menus: FIRE_MENUS, firstMenu, optionPadding: 77.6 };
    }
}
