import { getChild, gotoAndStop, nextFrame, setText } from "./cardjitsuMovie.js";
import { TIME_OUT } from "./cardjitsuLayout.js";

export class Clock {
    constructor(scene, mc, onTimeUp) {
        this.scene = scene;
        this.mc = mc;
        this.onTimeUp = onTimeUp;
        this.timer = null;
        this.mc.visible = false;
    }

    start() {
        this.end();
        this.left = TIME_OUT;
        this.mc.visible = true;
        setText(getChild(this.mc, "timer_txt"), String(this.left));
        this.timer = this.scene.time.addEvent({ delay: 1000, loop: true, callback: () => this.tick() });
    }

    end() {
        this.terminate();
        setText(getChild(this.mc, "timer_txt"), "");
        gotoAndStop(this.mc, 1);
        this.mc.visible = false;
    }

    tick() {
        this.left--;
        setText(getChild(this.mc, "timer_txt"), String(this.left));
        nextFrame(this.mc);
        if(this.left > 0) {
            return;
        }

        this.end();
        this.onTimeUp();
    }

    terminate() {
        this.timer?.remove();
        this.timer = null;
    }
}
