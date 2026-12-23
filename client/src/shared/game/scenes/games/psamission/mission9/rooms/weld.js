import Phaser from "phaser";
import { Mission9Room } from "../mission9Room.js";

const HEAT_TIME = 3000;
const POINT_STEP = 8;
const MARK_RADIUS = 30;
const MARK_SPACING = 6;

export class WeldRoom extends Mission9Room {
    create() {
        this.width = 760;
        this.still = true;

        // weldBackground
        this.add.image(-28, -24, "weldBackground");

        // cartSide
        const cartSide = this.addHitArea(360, 120, "cartSide");

        // cracks
        const cracks = this.add.image(490, 257, "cracks");

        // crackDetails
        this.add.image(485, 252, "crackDetails");

        this.weldMarks = this.addContainer(0, 0);
        this.heatMarks = this.addContainer(0, 0);

        // cartEdge
        this.add.image(312, 72, "cartEdge");

        // cartShade
        this.add.image(120, 86, "cartShade");

        // sparks
        const sparks = this.addLoop(0, 0, "sparks", 6);
        sparks.setDisplayOrigin(136, 137);

        // torch
        const torch = this.add.image(0, 0, "torch");
        torch.setDisplayOrigin(448, 8);

        // weldFront
        this.add.image(-64, -60, "weldFront");

        this.cartSide = cartSide;
        this.sparks = sparks;
        this.torch = torch;
        this.crackPoints = this.solidPoints(cracks, POINT_STEP);

        // All interactive events start here
        cartSide.on("pointerdown", () => this.startWelding());
        cartSide.on("pointerup", () => this.stopWelding());
        // All interactive events end here

        sparks.visible = false;
    }

    tick(pointer) {
        const { x, y } = pointer;
        this.torch.setPosition(x, y);
        this.sparks.setPosition(x, y);
        if(this.weldSound == null) {
            return;
        }

        if(!this.isPointerOver(pointer, this.cartSide)) {
            this.stopWelding();
            return;
        }

        this.sparks.angle = Math.random() * 360;
        this.addWeld(x, y);
        this.addHeat(x, y);
    }

    startWelding() {
        if(this.state.cartFixed || this.weldSound != null) {
            return;
        }

        this.sparks.visible = true;
        this.weldSound = this.scene.playSound("weldingSound", 9999);
    }

    stopWelding() {
        if(this.weldSound == null) {
            return;
        }

        this.sparks.visible = false;
        this.weldSound.stop();
        this.weldSound = null;
        if(this.crackPoints.length === 0) {
            this.finishCart();
        }
    }

    addWeld(x, y) {
        const last = this.weldMarks.list.at(-1);
        if(last != null && Phaser.Math.Distance.Between(last.x, last.y, x, y) < MARK_SPACING) {
            return;
        }

        this.target = this.weldMarks;
        this.add.image(x, y, "weldMark").setOrigin(0.5).setAngle(Math.random() * 360);
        this.target = null;
        this.crackPoints = this.crackPoints.filter((point) => Phaser.Math.Distance.Between(point.x, point.y, x, y) > MARK_RADIUS);
    }

    addHeat(x, y) {
        this.target = this.heatMarks;
        const heat = this.add.image(x, y, "heat").setOrigin(0.5);
        this.target = null;
        this.scene.tweens.add({ targets: heat, alpha: 0, duration: HEAT_TIME, onComplete: () => heat.destroy() });
    }

    finishCart() {
        this.showMessage("mineShack", "message7");
        this.state.cartFixed = true;
        this.state.mineCart = "fixed";
        this.game.lockControls(true);
        this.scene.time.delayedCall(2000, () => {
            this.game.goToRoom("mineshack", -1640);
            this.game.talkOnArrival(1000, "rory", 6);
        });
    }
}
