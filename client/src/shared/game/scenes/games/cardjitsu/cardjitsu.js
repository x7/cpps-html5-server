import { CardJitsuMovieScene } from "./cardjitsuMovieScene.js";
import { GameEngine } from "./cardjitsuEngine.js";
import { showQuitMessage, startCards } from "./cardjitsuHelper.js";
import { playSound } from "../movie/movieGameHelper.js";

export class CardJitsuScene extends CardJitsuMovieScene {
    constructor(key) {
        super(key);
    }

    init(data = {}) {
        super.init(data);
        this.room = data.room;
        this.waddle = data.waddle;
        this.seat = data.seat;
        this.mode = data.mode;
        this.quitMessage = null;
        this.music = null;
    }

    createContent() {
        const scripts = {
            buttons: {
                awardMenu: { release: () => this.engine?.onAwardMenuClick() }
            }
        };
        this.sceneManager.stop(this.sceneManager.loadingScene);
        this.hideWorld();
        startCards(this, "root", [], scripts, (movie) => {
            this.engine = new GameEngine(this, movie.root);
            this.music = playSound(this, "music", { loop: true });
        });

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    receive(packet) {
        if(this.closed || this.engine == null) {
            return;
        }

        this.engine.receive(packet);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        this.engine.clock.terminate();
        this.engine.sequence.cancel();
        super.closeGame();
        this.leaveGame(this.room);
        showQuitMessage(this);
    }
}
