import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class MountainRoom extends MissionRoom {
    create() {
        this.width = 1528;
        this.height = 609;
        this.brokenMsg = 0;
        this.anchors = {
            tboy: [
                { frame: 2, x: 1668, y: 456 },
                { frame: 5, x: 1748, y: 464 },
                { frame: 8, x: 1748, y: 454 }
            ]
        };

        // mountainBackground
        this.add.image(-2, 0, "mountainBackground");

        // chairLiftBack
        this.addLoop(2036, 289, "chairLiftBack", 269);

        // mountainClip59Layer
        this.add.image(421, 128, "chairLiftPoles");

        // chairLift
        this.addLoop(2030, 282, "chairLift", 269);

        // tboyLooking
        const tboyLooking = this.add.image(1628, 396, "tboyLooking");

        // telescope
        this.telescope = this.add.sprite(1603, 430, "telescope/0001");

        // tboyHappy
        const tboyHappy = this.add.image(1692, 388, "tboyHappy");

        // tripod
        const tripod = this.add.image(1778, 455, "tripod");

        // fixedScope
        const fixedScope = this.add.image(1605, 439, "fixedScope");
        const tboyButton = this.addHitArea(1620, 374, "tboyButtonHit");

        // fixedTripod
        const fixedTripod = this.add.sprite(1603, 430, "fixedTripod/0001");

        // tboyCrying
        const tboyCrying = this.add.image(1725, 409, "tboyCrying");

        // tboyWaiting
        const tboyWaiting = this.add.image(1727, 409, "tboyWaiting");

        // brokenScope
        const brokenScope = this.add.image(1587, 552, "brokenScope");
        const fixButton = this.addHitArea(1558, 374, "fixButtonHit");
        const pleadButton = this.addHitArea(1714, 374, "pleadButtonHit");
        const thanksButton = this.addHitArea(1699, 363, "thanksButtonHit");
        const brokenButton = this.addHitArea(1566, 416, "brokenButtonHit");
        const telescopeButton = this.addHitArea(1605, 389, "telescopeButtonHit");

        // Creating animations starts here
        this.createSequence("telescope", 2, 41);
        // Creating animations ends here

        this.scenes = {
            start1: [tboyLooking, tripod, tboyButton],
            warning: [tboyLooking, tripod],
            start2: [this.telescope, tboyCrying, brokenScope, fixButton],
            start3: [this.telescope, tboyCrying, brokenScope, pleadButton, brokenButton],
            crying: [this.telescope, tboyCrying, brokenScope],
            beingfixed: [this.telescope, tboyWaiting, telescopeButton],
            start4: [tboyHappy, fixedScope, fixedTripod, telescopeButton, thanksButton],
            thanking: [tboyHappy, fixedScope, fixedTripod]
        };
        this.onFrame(this.telescope, 41, () => this.telescopeFixed());

        // All interactive events start here
        tboyButton.on("pointerup", () => this.talkToTboy(1));

        fixButton.on("pointerup", () => {
            this.state.spyNeedFixTelescope = true;
            if(this.holding(ITEMS.wrench)) {
                this.fixTelescope();
                return;
            }

            this.talkToTboy(2);
        });

        pleadButton.on("pointerup", () => this.talkToTboy(3));

        brokenButton.on("pointerup", () => {
            if(this.holding(ITEMS.wrench)) {
                this.fixTelescope();
                return;
            }

            this.brokenMsg++;
            this.showMessage("mountain", this.brokenMessage());
        });

        thanksButton.on("pointerup", () => this.talkToTboy(4));
        telescopeButton.on("pointerup", () => this.game.goToRoom("telescope"));
        // All interactive events end here

        this.showScene("start1");
    }

    gotoCharacter(name, frame) {
        if(name === "tboy" && this.scenes[frame] != null) {
            this.showScene(frame);
        }
    }

    anchorOf(name) {
        return this.anchorAt(name, Object.keys(this.scenes).indexOf(this.sceneName) + 1);
    }

    sceneEntered(scene) {
        if(scene === "start3") {
            this.brokenMsg = 0;
        }

        if(scene === "start1" && this.state.spySavedPenguins) {
            this.showScene(this.startScene());
        }
    }

    startScene() {
        if(!this.state.spyNeedFixTelescope) {
            return "start2";
        }

        return this.state.telescopeFixed ? "start4" : "start3";
    }

    talkToTboy(line) {
        this.startDialog("tboy", line);
        this.scrollTo(-375);
    }

    fixTelescope() {
        this.game.heldItem = ITEMS.nothing;
        this.play(this.telescope, 2);
        this.showScene("beingfixed");
        this.game.lockControls(true);
        this.scrollTo(-375);
    }

    telescopeFixed() {
        this.game.lockControls(false);
        this.state.telescopeFixed = true;
        this.startDialog("tboy", 4);
    }

    brokenMessage() {
        if(this.brokenMsg < 4) {
            return "message1";
        }

        if(this.brokenMsg < 6) {
            return "message2";
        }

        return this.brokenMsg < 150 ? "message3" : "message4";
    }
}
