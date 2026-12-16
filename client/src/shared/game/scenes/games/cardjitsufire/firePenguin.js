import Phaser from "phaser";

const BOARD_MIDDLE = 380;

export class FirePenguin {
    constructor(clip, player, stand) {
        this.clip = clip;
        this.player = player;
        this.jump = null;
        this.moveTo(stand);
        this.lookAt(BOARD_MIDDLE);
        this.paintBody();
        this.highlight(false);
    }

    moveTo({ x, y }) {
        this.clip.setPosition(x, y);
        this.clip.setLayer(Math.round(y) * 10 + this.player.seat);
    }

    lookAt(x) {
        const width = Math.abs(this.clip.scaleX);
        this.clip.scaleX = this.clip.x < x ? width : -width;
    }

    paintBody() {
        for(const part of ["body_mc", "frontArm_mc", "backArm_mc"]) {
            this.clip.child(`art.${part}`).setTint(this.player.colour);
        }
    }

    highlight(isActive) {
        const { active, waiting } = this.player.glow;
        const ring = this.clip.child("highlight");
        ring.setTint(isActive ? active : waiting);
        ring.alpha = isActive ? 1 : 0.75;
    }

    animate(pose, part) {
        this.clip.gotoAndStop(pose);
        this.paintBody();
        for(const bodyPart of this.clip.child("art").children) {
            bodyPart.gotoAndPlay(part);
        }
    }

    jumpTo(stand, { facing, reacts, onLand }) {
        const from = new Phaser.Math.Vector2(this.clip.x, this.clip.y);
        const to = new Phaser.Math.Vector2(stand.x, stand.y);
        const distance = from.distance(to);
        const top = from.clone().lerp(to, 0.5);
        top.y -= Phaser.Math.Clamp(50 + distance / 2, 50, 200);

        this.jump = {
            curve: new Phaser.Curves.QuadraticBezier(from, top, to),
            progress: 0,
            step: distance > 240 ? 0.08 : 0.1,
            target: facing?.x ?? BOARD_MIDDLE,
            landing: false,
            reacts,
            onLand
        };
        this.clip.child("highlight").visible = false;
        this.lookAt(this.jump.target);
        this.animate("jump_land", "jump");
    }

    update() {
        const { jump } = this;
        if(jump == null) {
            return;
        }

        jump.progress = Math.min(1, jump.progress + jump.step);
        if(jump.progress >= 0.8 && !jump.landing) {
            jump.landing = true;
            this.animate("jump_land", "land");
        }

        this.moveTo(jump.curve.getPoint(jump.progress));
        this.lookAt(jump.target);
        if(jump.progress === 1) {
            this.land();
        }
    }

    land() {
        const { reacts, onLand } = this.jump;
        this.jump = null;
        this.clip.child("highlight").visible = true;
        this.animate("idle_react", reacts ? "react" : "start");
        onLand();
    }

    hide() {
        this.clip.visible = false;
        if(this.jump != null) {
            this.land();
        }
    }
}
