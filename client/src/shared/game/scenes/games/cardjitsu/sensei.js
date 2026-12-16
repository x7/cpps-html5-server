import { CardJitsuMovieScene, startCards } from "./cardjitsuHelper.js";
import { createSenseiScripts, hideWidget, leaveMatch, updateMatch, SenseiWidget } from "./senseiHelper.js";
import { MENU_CHOOSE_MODE, SenseiMenu } from "./senseiMenu.js";
import { MENUS } from "./senseiMenus.js";

export class SenseiScene extends CardJitsuMovieScene {
    constructor(key) {
        super(key);
    }

    createScripts() {
        return createSenseiScripts(this);
    }

    createWidget() {
        return new SenseiWidget(this);
    }

    getMenuSettings({ hasDeck }) {
        return { menus: MENUS, firstMenu: hasDeck ? MENU_CHOOSE_MODE : "welcome", optionPadding: 42.6 };
    }

    createContent() {
        this.widget = null;
        this.matching = false;
        this.menu = null;
        this.rank = 0;
        this.gameClip = null;

        startCards(this, "sensei", ["sensei"], this.createScripts(), (movie) => {
            this.gameClip = movie.root.child("gameMC");
            this.gameClip.child("closeBtn").onRelease = () => this.closeGame();
            this.requestNinja();
        });

        this.leaveRoom();
        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    onNinjaData(packet) {
        this.rank = packet.rank;
        if(this.closed || this.gameClip == null || this.menu != null) {
            return;
        }

        this.menu = new SenseiMenu(this, this.gameClip.child("menus"), this.getMenuSettings(packet));
    }

    receiveMatch(packet) {
        if(this.closed || this.menu == null) {
            return;
        }

        if(packet.type === "start") {
            this.matching = false;
            hideWidget(this);
            super.closeGame();
            return;
        }

        updateMatch(this, packet);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        leaveMatch(this);
        super.closeGame();
        this.rejoinRoom();
    }
}
