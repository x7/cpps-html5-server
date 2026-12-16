import movieNames from "../../../gamedata/games/cardjitsufire/movieNames.json";
import { startCards } from "../cardjitsu/cardjitsuHelper.js";
import { playSound } from "../movie/movieGameHelper.js";
import { MovieGameScene } from "../movie/movieGameScene.js";
import { FireEngine } from "./fireEngine.js";
import { createFireScripts, FIRE_MOVIE } from "./fireHelper.js";

export class CardJitsuFireScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.movieNames = movieNames;
        this.setMovie(FIRE_MOVIE);
    }

    init(data = {}) {
        super.init(data);
        this.room = data.room;
        this.seat = data.seat;
        this.engine = null;
    }

    createContent() {
        this.sceneManager.stop(this.sceneManager.loadingScene);
        this.hideWorld();
        startCards(this, "root", [], createFireScripts(), (movie) => {
            this.engine = new FireEngine(this, movie.root.child("fire_mc"));
            this.music = playSound(this, "music", { loop: true });
            this.sendReady();
        });

        this.sceneManager.sendToTop(this.sys.settings.key);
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
