import { gotoAndPlay, gotoAndStop } from "./cardjitsuMovie.js";

export class Sequence {
    constructor(scene) {
        this.scene = scene;
        this.queue = [];
        this.running = false;
        this.timer = null;
    }

    addFunction(fn) {
        this.queue.push({ type: "function", fn: fn });
        this.start();
    }

    addDelay(ms) {
        this.queue.push({ type: "delay", ms: ms });
        this.start();
    }

    addMovie(clip, frame, playing) {
        this.queue.push({ type: "movie", clip: clip, frame: frame, playing: playing });
        this.start();
    }

    start() {
        if(this.running) {
            return;
        }

        this.running = true;
        this.execute();
    }

    cancel() {
        this.running = false;
        this.queue = [];
        this.timer?.remove();
        this.timer = null;
    }

    execute() {
        this.timer = null;
        while(this.queue.length > 0 && this.running) {
            const entry = this.queue.shift();
            if(entry.type === "delay") {
                this.timer = this.scene.time.delayedCall(entry.ms, () => this.execute());
                return;
            }

            this.run(entry);
        }

        this.running = false;
    }

    run(entry) {
        if(entry.type === "function") {
            entry.fn();
            return;
        }

        if(entry.playing) {
            gotoAndPlay(entry.clip, entry.frame);
            return;
        }

        gotoAndStop(entry.clip, entry.frame);
    }
}
