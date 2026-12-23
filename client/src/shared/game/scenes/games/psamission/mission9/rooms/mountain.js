import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class MountainRoom extends Mission9Room {
    create() {
        this.width = 1520;
        this.height = 1680;

        // mountainBackground
        this.add.image(-120, 5, "mountainBackground");

        // chairLiftBack
        this.addLoop(1917, 930, "chairLiftBack", 269);

        // chairLiftPoles
        this.add.image(301, 931, "chairLiftPoles");

        // chairLift
        this.addLoop(1911, 922, "chairLift", 269);

        // signPost
        this.add.image(1639, 770, "signPost");

        // kite
        const kite = this.add.sprite(1511, 116, "kite/0001");
        const kitePart2 = this.add.sprite(1511, 116, "kitePart2/0001");

        // kitePart3
        const kitePart3 = this.add.sprite(1511, 116, "kitePart3/0001");

        // kitePart4
        const kitePart4 = this.add.sprite(1511, 116, "kitePart4/0001");

        // kitePart5
        const kitePart5 = this.add.sprite(1511, 116, "kitePart5/0001");

        const penguinRunButton = this.addHitArea(1392, 1358, "penguinRunButtonHit");
        const expressRunButton = this.addHitArea(1840, 1391, "expressRunButtonHit");
        const bunnyHillButton = this.addHitArea(2210, 1298, "bunnyHillButtonHit");
        const ridgeRunButton = this.addHitArea(902, 1219, "ridgeRunButtonHit");
        const liftButton = this.addHitArea(2013, 935, "liftButtonHit");
        const signsButton = this.addHitArea(1642, 767, "signsButtonHit");

        // Creating animations starts here
        this.createAnimation("kite/0003", 74);
        this.createFilm("kite", 2, 172);
        // Creating animations ends here

        kite.labels = { none: 1, launching: 2, flying: 3 };
        this.followFrames(kite, kitePart2, kitePart3, kitePart4, kitePart5);
        this.kite = kite;
        this.onPoseEnd(kite, "launching", 68, () => this.followKite());
        this.onPoseEnd(kite, "launching", 172, () => {
            this.game.lockControls(false);
            this.game.vertscrollable = true;
            this.goto(kite, "flying");
            this.reportTransmitters(1000);
        });

        // All interactive events start here
        this.exitButton(liftButton, "up", () => this.game.goToRoom("skivillage", -460));
        for(const run of [ridgeRunButton, penguinRunButton, expressRunButton, bunnyHillButton]) {
            run.on("pointerup", () => this.showMessage("mtn", "message1"));
        }

        signsButton.on("pointerdown", () => {
            this.useItem(ITEMS.trackingKite, () => this.launchKite(), () => {
                this.showMessage("mtn", this.state.kiteT ? "message3" : "message2");
            });
        });
        // All interactive events end here

        this.goto(kite, this.state.kiteT ? "flying" : "none");
    }

    enter() {
        super.enter();
        this.game.vertscrollable = true;
    }

    launchKite() {
        this.placeTransmitter("kiteT");
        this.playSound("pop");
        this.game.lockControls(true);
        this.game.vertscrollable = false;
        this.screen.setPosition(-1000, -240);
        this.goto(this.kite, "launching");
    }

    followKite() {
        this.scene.tweens.add({ targets: this.screen, y: this.screen.y + 208, duration: 104 * 1000 / 24 });
    }
}
