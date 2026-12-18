import { playSound } from "../movie/movieGameHelper.js";
import { showStone } from "./waterBoard.js";

const LAUNCHERS = 7;
const FILL_FRAMES = 95;
const SPIT_FRAME = 81;

export class WaterBridge {
    constructor(game, clip) {
        this.game = game;
        this.launchers = Array.from({ length: LAUNCHERS }, (empty, index) => clip.child(`launch${index}`));
        this.gongStone = clip.child("winnerCell");
        this.gongStone.child("player").visible = false;
        this.gongStone.child("player").setColorTransform([1, 1, 1, 1, 0, 0, 0, 0]);
        this.launches = [];
        for(const launcher of this.launchers) {
            showStone(launcher.child("cellFillable.cell"), Math.ceil(Math.random() * 3), false);
        }
    }

    launch(cells) {
        const firstLauncher = (LAUNCHERS - cells.length) / 2;
        this.launches = cells.map((cell, index) => ({ clip: this.launchers[firstLauncher + index], element: cell.element }));
        this.hasSpat = false;
        this.update(0);
    }

    update(progress) {
        const frame = Math.min(FILL_FRAMES, Math.round(progress * FILL_FRAMES));
        for(const { clip } of this.launches) {
            clip.child("cellFillable").gotoAndStop(frame);
        }

        if(frame >= SPIT_FRAME && !this.hasSpat) {
            this.hasSpat = true;
            this.spitElements();
        }
    }

    spitElements() {
        for(const { clip, element } of this.launches) {
            clip.child("fishy").gotoAndPlay(element);
        }
    }

    stop() {
        this.launches = [];
    }

    hideLaunchers() {
        for(const launcher of this.launchers) {
            launcher.child("cellFillable").visible = false;
        }
    }

    getPlace() {
        const { x, y } = this.gongStone.child("player");

        return { x, y };
    }

    get clip() {
        return this.gongStone;
    }

    kickGong() {
        this.gongStone.child("gong").gotoAndPlay("kicked");
    }

    startWave() {
        this.gongStone.child("fg_tsunami").gotoAndPlay(2);
        this.gongStone.child("bg_tsunami").gotoAndPlay(2);
        playSound(this.game.scene, "sfx_bigwave");
    }
}
