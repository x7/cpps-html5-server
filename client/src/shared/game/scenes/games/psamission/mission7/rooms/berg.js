import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

const BOB_TICKS = 80;

export class BergRoom extends Mission7Room {
    create() {
        this.width = 3000;
        this.loops = true;
        this.ticks = 0;

        // bergBackground
        this.add.image(-3, 0, "bergBackground");
        this.add.image(3997, 0, "bergBackgroundPart2");

        // aquaGrabber
        const aquaGrabber = this.add.sprite(4316, 76, "aquaGrabber/0001");

        const aquaGrabberButton = this.addHitArea(4303, 68, "aquaGrabberButtonHit");
        const openGrabberButton = this.addHitArea(4303, 68, "openGrabberButtonHit");

        // iceberg
        this.add.image(0, 226, "iceberg");
        this.add.image(4000, 226, "icebergPart2");

        const snowButton = this.addHitArea(0, 454, "snowButtonHit");

        // spring
        const spring = this.add.sprite(586, 323, "spring/0001");

        const springButton = this.addHitArea(904, 347, "springButtonHit");
        snowButton.setScale(2);

        // Creating animations starts here
        this.createAnimation("spring/0001", 45);
        this.createSequence("aquaGrabber", 2, 14);
        this.createSequence("aquaGrabber", 15, 44, { rewind: true });
        this.createSequence("spring", 2, 105);
        // Creating animations ends here

        this.aquaGrabber = aquaGrabber;
        this.showOnFrames(aquaGrabber, aquaGrabberButton, 1);
        this.showOnFrames(aquaGrabber, openGrabberButton, 14);
        this.showOnFrames(spring, springButton, 1);
        this.soundOnFrames(spring, "magnetPull", 19);
        this.soundOnFrames(spring, "iceBreak", 83);

        // All interactive events start here
        this.addSnow(snowButton);
        aquaGrabberButton.on("pointerup", () => {
            this.showMessage("berg", "message2");
            this.play(aquaGrabber, 2);
        });

        openGrabberButton.on("pointerup", () => {
            this.showMessage("berg", "message2");
            this.play(aquaGrabber, 15);
        });

        springButton.on("pointerup", () => {
            if(this.holding(ITEMS.magnet)) {
                this.pullOutSpring(spring);
                return;
            }

            if(this.emptyHanded) {
                this.showMessage("berg", "message1");
                return;
            }

            this.showMessage("misc", "message8");
        });
        // All interactive events end here

        const { haveIceSpring, videoViewed } = this.state;
        this.goto(spring, 1);
        spring.visible = videoViewed && !haveIceSpring;
        this.refresh(spring);
    }

    pullOutSpring(spring) {
        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.play(spring, 2, () => {
            this.game.lockControls(false);
            this.takeItem(ITEMS.iceSpringMagnet, "haveIceSpring", spring);
        });
    }

    tick() {
        this.ticks = (this.ticks + 1) % BOB_TICKS;
        this.aquaGrabber.y = this.ticks < BOB_TICKS / 2 ? 76 : 78;
    }
}
