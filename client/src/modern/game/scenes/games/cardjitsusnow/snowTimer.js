import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { addButton, playFrames, removeButton, STAGE_WIDTH, tween } from "./snowHelper.js";

export class SnowTimer {
    constructor(scene, holder, element, onConfirm) {
        this.scene = scene;
        this.onConfirm = onConfirm;
        this.clip = holder.attach(`${element}_timer`, "timer", holder.nextLayer);
        this.clip.setPosition(STAGE_WIDTH / 2, -400);
        this.clock = this.clip.child("timer_view");
        this.button = this.clip.child("confirm_view");
        this.clock.gotoAndStop(1);
        this.button.gotoAndStop("deactive");
        this.isRunning = false;
    }

    start(canConfirm) {
        this.isRunning = true;
        this.clip.y = -200;
        tween(this.scene, this.clip, 750, { y: 0 }, "Quad.Out");
        playSound(this.scene, "clock_slide");
        playFrames(this.scene, this.clock, "startAnimation", "tick9");
        if(canConfirm) {
            addButton(this.scene, this.button, () => this.confirm());
        }
    }

    tick(seconds) {
        if(!this.isRunning) {
            return;
        }

        const next = seconds === 0 ? "endAnimation" : `tick${seconds - 1}`;
        const sounds = ["countdown_end", "countdown_last", "countdown_last", "countdown_last"];
        playSound(this.scene, sounds[seconds] ?? "countdown_tick");
        playFrames(this.scene, this.clock, `tick${seconds}`, next, { duration: 1200 });
    }

    confirm() {
        removeButton(this.button);
        this.button.gotoAndStop("selected");
        playSound(this.scene, "player_ready");
        this.onConfirm();
    }

    stop() {
        if(!this.isRunning) {
            return;
        }

        this.isRunning = false;
        removeButton(this.button);
        this.button.gotoAndStop("deactive");
        playSound(this.scene, "clock_slide");
        playFrames(this.scene, this.clock, 114, "endAnimation");
        tween(this.scene, this.clip, 750, { y: -400 }, "Quad.In");
    }

    remove() {
        this.clip.remove();
    }
}
