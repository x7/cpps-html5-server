import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

const FILM_LENGTH = 144;
const BOB_TICKS = 80;

export class BergRoom extends Mission9Room {
    create() {
        this.width = 3000;
        this.loops = true;

        // bergBackground
        this.add.image(-3, 0, "bergBackground");
        this.add.image(3997, 0, "bergBackgroundPart2");

        // aquaGrabber
        const aquaGrabber = this.add.sprite(4316, 76, "aquaGrabber/0001");

        const grabberButton = this.addHitArea(4303, 68, "grabberButtonHit");
        const grabberButton2 = this.addHitArea(4303, 68, "grabberButton2Hit");

        // iceberg
        this.add.image(0, 226, "iceberg");
        this.add.image(4000, 226, "icebergPart2");

        const waterButton = this.addHitArea(-2, 348, "waterButtonHit");
        waterButton.setScale(2);

        // duck
        const duck = this.add.sprite(0, 350, "duck/0002");
        duck.setDisplayOrigin(225, 209);
        const duckButton = this.addZone(0, 285, 81, 107);

        // Creating animations starts here
        this.createSequence("aquaGrabber", 2, 14);
        this.createSequence("aquaGrabber", 15, 44, { rewind: true });
        this.createSequence("duck", 1, FILM_LENGTH);
        this.createAnimation("duck/0145", 32);
        // Creating animations ends here

        this.ticks = 0;
        this.aquaGrabber = aquaGrabber;
        this.duck = duck;
        this.duckButton = duckButton;
        this.onFrame(duck, FILM_LENGTH, () => {
            this.game.lockControls(false);
            this.showDuck(this.state.duckLaunchX);
            this.reportTransmitters(1000);
        });

        // All interactive events start here
        grabberButton.on("pointerup", () => this.lookAtGrabber(aquaGrabber, 2));
        grabberButton2.on("pointerup", () => this.lookAtGrabber(aquaGrabber, 15));
        waterButton.on("pointerdown", (pointer) => this.launchDuck(pointer));
        duckButton.on("pointerup", () => this.showMessage("berg", "message3"));
        // All interactive events end here

        this.showObjects([duck, duckButton], false);
        if(this.state.duckT) {
            this.showDuck(this.state.duckLaunchX);
        }
    }

    lookAtGrabber(aquaGrabber, frame) {
        this.showMessage("berg", "message2");
        this.play(aquaGrabber, frame);
    }

    launchDuck(pointer) {
        if(!this.holding(ITEMS.trackingDuck)) {
            return;
        }

        const { x } = this.container.getLocalPoint(pointer.x, pointer.y);
        this.state.duckLaunchX = x;
        this.placeTransmitter("duckT");
        this.game.heldItem = ITEMS.nothing;
        this.playSound("pop");
        this.game.lockControls(true);
        this.placeDuck(x);
        this.duck.visible = true;
        this.play(this.duck, 1);
    }

    placeDuck(x) {
        this.moveTo(this.duck, x, this.duck.y);
        this.moveTo(this.duckButton, x + 305, this.duckButton.y);
    }

    showDuck(x) {
        this.placeDuck(x);
        this.goto(this.duck, FILM_LENGTH + 1);
        this.showObjects([this.duck, this.duckButton], true);
    }

    tick() {
        this.ticks = (this.ticks + 1) % BOB_TICKS;
        this.aquaGrabber.y = this.ticks < BOB_TICKS / 2 ? 76 : 78;
    }
}
