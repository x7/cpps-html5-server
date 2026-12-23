import { ITEMS } from "../items.js";
import { Mission8Room } from "../mission8Room.js";

export class UndergroundBoilerRoom extends Mission8Room {
    create() {
        this.width = 2047;
        this.loops = true;

        // ugboilerBackground
        this.add.image(-479, -74, "ugboilerBackground");
        this.add.image(3521, -74, "ugboilerBackgroundPart2");

        // ugboilerFront
        this.add.image(1841, 128, "ugboilerFront");

        // gear
        const gear = this.add.sprite(2471, 414, "gear/0001");
        const gearPart2 = this.add.sprite(2471, 414, "gearPart2/0001");

        // gearPart3
        const gearPart3 = this.add.sprite(2471, 414, "gearPart3/0001");

        // gearPart4
        const gearPart4 = this.add.sprite(2471, 414, "gearPart4/0001");

        const caveButton = this.addHitArea(3169, 110, "caveButtonHit");
        const boilerRoomButton = this.addHitArea(915, 76, "boilerRoomButtonHit");
        const gearButton = this.addZone(2512, 466, 127, 107);

        // Creating animations starts here
        this.createAnimation("gear/0002", 72, 0);
        this.createAnimation("gear/0003", 20, 0);
        // Creating animations ends here

        gear.labels = { stuck: 1, wrench: 2, falling: 3, loose: 4, gone: 5 };
        this.followFrames(gear, gearPart2, gearPart3, gearPart4);
        this.showOnFrames(gear, gearButton, 1, 4);
        this.soundOnFrames(gear, "wrench", 2);
        this.onLoopFrame(gear, 2, 72, () => this.goto(gear, "falling"));
        this.onLoopFrame(gear, 3, 20, () => {
            this.game.lockControls(false);
            this.goto(gear, "loose");
        });

        // All interactive events start here
        gearButton.on("pointerup", () => this.clickGear(gear));
        this.exitButton(caveButton, "up", () => this.game.goToRoom("uggift", -1250));
        this.exitButton(boilerRoomButton, "up", () => {
            this.state.endBoiler = true;
            this.game.goToRoom("boilerroom", -1020);
        });
        // All interactive events end here

        const { haveGear, gearLoose } = this.state;
        this.goto(gear, gearLoose ? "loose" : "stuck");
        if(haveGear) {
            this.goto(gear, "gone");
        }
    }

    clickGear(gear) {
        if(this.state.gearLoose) {
            this.takeItem(ITEMS.gear, "haveGear");
            this.goto(gear, this.state.haveGear ? "gone" : "loose");

            return;
        }

        this.useItem(ITEMS.wrench, () => {
            this.game.lockControls(true);
            this.state.gearLoose = true;
            this.goto(gear, "wrench");
        }, () => this.showMessage("underground", "message3"));
    }
}
