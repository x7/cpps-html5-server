import { CardJitsuMovieScene } from "./cardjitsuMovieScene.js";
import { GameEngine } from "./cardjitsuEngine.js";
import { playSound } from "./cardjitsuHelper.js";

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
                AWb6: { release: () => this.engine?.onAwardMenuClick() }
            }
        };
        this.sceneManager.stop(this.sceneManager.loadingScene);
        this.hideWorld();
        this.startMovie("root", [], scripts, (movie) => {
            this.engine = new GameEngine(this, movie.root);
            this.music = playSound(this, "music", true);
        });

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    stopMusic() {
        this.music?.stop();
        this.music?.destroy();
        this.music = null;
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
        this.closeMovie();
        this.leaveGame(this.room);
        this.showQuitMessage();
    }

    showQuitMessage() {
        const room = this.sceneManager.get(this.room);
        if(this.quitMessage == null || room == null) {
            return;
        }

        const message = this.quitMessage;
        this.quitMessage = null;
        room.events.once("sceneReady", () => this.showMessage(message, () => {}));
    }
}
