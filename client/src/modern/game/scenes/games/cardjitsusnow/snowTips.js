import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { playFrames, STAGE_WIDTH } from "./snowHelper.js";

export class SnowTips {
    constructor(scene, holder, element) {
        const cardTips = { snow: 3, water: 4, fire: 5 };
        this.scene = scene;
        this.holder = holder;
        this.contents = { move: 1, attack: 2, card: cardTips[element], heal: 6, confirm: 7, revive: 8 };
        this.shown = new Set();
        this.waiting = [];
        this.current = null;
    }

    show(name) {
        if(!this.scene.tipMode || this.shown.has(name)) {
            return;
        }

        this.shown.add(name);
        if(this.current != null) {
            this.waiting.push(name);
            return;
        }

        this.open(name);
    }

    showReviveInfo() {
        this.clip?.remove();
        this.open("revive");
    }

    open(name) {
        const isRevive = name === "revive";
        this.current = name;
        this.clip = this.holder.attach("InfoTips", "tip", this.holder.nextLayer);
        this.clip.setPosition(STAGE_WIDTH * 0.1, 0);
        this.clip.gotoAndStop(isRevive ? "memberStart" : "startAnimation");
        this.clip.child("content").gotoAndStop(this.contents[name]);
        playFrames(this.scene, this.clip, this.clip.frame, isRevive ? "memberStop" : "contentShown");
        playSound(this.scene, "tip_popup");
    }

    async hide(...names) {
        this.waiting = this.waiting.filter((name) => !names.includes(name));
        if(!names.includes(this.current)) {
            return;
        }

        const { clip } = this;
        this.current = null;
        await playFrames(this.scene, clip, "contentShown", "endAnimation");
        clip.remove();
        if(this.current == null && this.waiting.length > 0) {
            this.open(this.waiting.shift());
        }
    }

    remove() {
        this.waiting = [];
        this.clip?.remove();
        this.current = null;
    }
}
