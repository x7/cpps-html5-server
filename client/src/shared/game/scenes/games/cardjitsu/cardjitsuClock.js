import { ROUND_SECONDS } from "./cardjitsuLayout.js";

export class Clock {
    constructor(scene, world, onTimeUp) {
        this.scene = scene;
        this.mc = world;
        this.onTimeUp = onTimeUp;
        this.timer = null;
        this.mc.visible = false;
    }

    start() {
        this.end();
        this.left = ROUND_SECONDS;
        this.mc.visible = true;
        this.mc.child("timer_txt").setText(String(this.left));
        this.timer = this.scene.time.addEvent({ delay: 1000, loop: true, callback: () => this.tick() });
    }

    end() {
        this.terminate();
        this.mc.child("timer_txt").setText("");
        this.mc.gotoAndStop(1);
        this.mc.visible = false;
    }

    tick() {
        this.left--;
        this.mc.child("timer_txt").setText(String(this.left));
        this.mc.nextFrame();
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
