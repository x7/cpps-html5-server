
export class Sequence {
    constructor(scene) {
        this.scene = scene;
        this.queue = [];
        this.running = false;
        this.timer = null;
    }

    addFunction(callback) {
        this.queue.push({ type: "function", fn: callback });
        this.start();
    }

    addDelay(milliseconds) {
        this.queue.push({ type: "delay", ms: milliseconds });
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
            entry.clip?.gotoAndPlay(entry.frame);
            return;
        }

        entry.clip?.gotoAndStop(entry.frame);
    }
}
