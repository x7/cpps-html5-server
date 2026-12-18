import { playSound } from "../movie/movieGameHelper.js";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { startCards } from "./cardjitsuHelper.js";

export function createSuitMovie(name) {
    return {
        assetKey: `${name}_`,
        assetPath: `/shared/assets/games/${name}`,
        atlasPrefix: `${name}-`,
        options: { masks: "groups", tints: "folded", exactLabels: true, firstNameWins: true, keepFieldText: true, masksText: true }
    };
}

export class SuitGameScene extends MovieGameScene {
    init(data = {}) {
        super.init(data);
        this.room = data.room;
        this.seat = data.seat;
        this.engine = null;
    }

    // hooks each suit fills in

    createScripts() {
        return {};
    }

    createEngine() {}

    createContent() {
        this.sceneManager.stop(this.sceneManager.loadingScene);
        startCards(this, "root", [], this.createScripts(), (movie) => {
            this.engine = this.createEngine(movie);
            this.sendReady();
        });

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    startMusic(name, volume = 1) {
        this.music = playSound(this, name, { loop: true, volume });
    }

    tick() {
        super.tick();
        this.engine.update();
    }

    getGroupFolder(group) {
        if(group.startsWith("icon_")) {
            return { path: "/shared/assets/games/cardjitsu", prefix: "cardjitsu-" };
        }

        return super.getGroupFolder(group);
    }

    receive(packet) {
        if(!this.closed) {
            this.engine?.receive(packet);
        }
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        super.closeGame();
        this.leaveGame(this.room);
    }
}
