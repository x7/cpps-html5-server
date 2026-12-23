import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

export class BeachRoom extends Mission10Room {
    create() {
        this.width = 2800;
        this.loops = true;
        this.anchors = {
            jetPackPeng: [
                { frame: 2, x: 5204, y: 325 }, { frame: 10, x: 4997, y: 285 }, { frame: 11, x: 5093, y: 338 }
            ]
        };

        // beachBackground
        this.add.image(-58, -38, "beachBackground");
        this.add.image(3942, -38, "beachBackgroundPart2");

        // farDock
        const farDock = this.add.sprite(2548, 310, "farDock/0001");

        // chair
        this.add.image(3833, 309, "chair");

        // bucket
        const bucket = this.add.sprite(3368, 417, "bucket/0001");

        // jetPackPeng
        const jetPackPeng = this.add.sprite(3950, -476, "jetPackPeng/0001/0001");
        const jetPackPengPart2 = this.add.sprite(3950, -476, "jetPackPengPart2/0001/0001");

        // jetPackPengPart3
        const jetPackPengPart3 = this.add.sprite(3950, -476, "jetPackPengPart3/0001/0001");

        // jetPackPengPart4
        const jetPackPengPart4 = this.add.sprite(3950, -476, "jetPackPengPart4/0001/0001");

        const skiVillageButton = this.addHitArea(1292, 277, "skiVillageButtonHit");
        const dockButton = this.addHitArea(2402, 223, "dockButtonHit");

        const lighthouseDoor = this.addButton("lighthouseDoor", [784, 253], [784, 253], [788, 249]);

        const buoyButton = this.addHitArea(184, 315, "buoyButtonHit");
        const suppliesButton = this.addHitArea(370, 297, "suppliesButtonHit");
        const netButton = this.addHitArea(270, 477, "netButtonHit");
        const jetPackPengButton = this.addZone(5037, 231, 267, 424);
        const jetPackPengButton2 = this.addZone(5075, 233, 267, 424);

        // Creating animations starts here
        this.createLoopWithIntro("jetPackPeng/0004", 7, 82);
        this.createLoopWithIntro("jetPackPeng/0005", 25, 100);
        this.createPoses("jetPackPeng", 90, [6, 7], 15);
        this.createLoopWithIntro("jetPackPeng/0009", 27, 102);
        this.createLoopWithIntro("jetPackPeng/0010", 58, 322);
        this.createLoopWithIntro("jetPackPeng/0011", 32, 632);
        this.createFilm("jetPackPeng", 1, 58);
        this.createFilm("jetPackPeng", 2, 11);
        this.createFilm("jetPackPeng", 12, 71);
        // Creating animations ends here

        jetPackPeng.labels = {
            listening: 1, turningAround: 2, waiting: 3, talking: 4, flipperUpTalking: 5, talkingDownFlipper: 6,
            talkingFlippersSide: 7, waitingForSoda: 8, talkingFlipperGesture: 9, jetPackReady: 10, wave: 11, takeOff: 12
        };
        this.followFrames(jetPackPeng, jetPackPengPart2, jetPackPengPart3, jetPackPengPart4);
        this.characters = { jetPackPeng: jetPackPeng };
        this.busyPoses = ["takeOff"];
        this.showOnFrames(jetPackPeng, jetPackPengButton, 1);
        this.showOnFrames(jetPackPeng, jetPackPengButton2, 8);
        this.soundOnPose(jetPackPeng, "wave", "jetPack", 1);
        this.soundOnPose(jetPackPeng, "takeOff", "jetPack", 1);
        this.onPoseEnd(jetPackPeng, "turningAround", 11, () => this.startDialog("jetPackPeng", 1));
        this.onPoseEnd(jetPackPeng, "takeOff", 71, () => {
            this.state.jetPackGuyAirborne = true;
            this.showObjects([jetPackPeng, ...jetPackPeng.followers], false);
            this.game.lockControls(false);
        });

        // Setting all interactives sprites starts here
        this.makeClickable(bucket);
        // Setting all interactives sprites ends here

        // All interactive events start here
        jetPackPengButton.on("pointerdown", () => this.greetJetPackGuy());
        jetPackPengButton2.on("pointerdown", () => this.helpJetPackGuy());
        netButton.on("pointerup", () => this.showMessage("beach", "message1"));
        buoyButton.on("pointerup", () => this.showMessage("beach", "message2"));
        suppliesButton.on("pointerup", () => this.showMessage("beach", "message3"));
        bucket.on("pointerup", () => this.showMessage("beach", "message1"));
        this.exitButton(lighthouseDoor, "up", () => this.game.goToRoom("lighthouse", -250));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -160));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3130));
        // All interactive events end here

        const { jetPackGuyAirborne, haveMission, jetPackGuyIntro, haveRope } = this.state;
        this.jetPackPeng = jetPackPeng;
        this.goto(farDock, haveRope ? 2 : 1);
        this.goto(jetPackPeng, jetPackGuyIntro ? "waitingForSoda" : "listening");
        if(jetPackGuyAirborne || !haveMission) {
            this.showObjects([jetPackPeng, ...jetPackPeng.followers, jetPackPengButton, jetPackPengButton2], false);
        }
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
        const { state } = this;
        if(state.jetPackGuyAirborne || !state.leaveBeakers) {
            return;
        }

        state.leaveBeakers = false;
        this.chatTo("jetPackPeng", state.beakerPuzzleSolved ? 6 : 5, -2060);
    }

    greetJetPackGuy() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.state.needFuel = true;
        this.scrollTo(-2060);
        this.game.lockControls(true);
        this.goto(this.jetPackPeng, "turningAround");
    }

    helpJetPackGuy() {
        const { state } = this;
        if(this.emptyHanded) {
            this.chatTo("jetPackPeng", this.nextLine(), -2060);
            return;
        }

        if(!this.holding(ITEMS.creamSoda)) {
            this.showMessage("misc", "message8");
            return;
        }

        if(!state.readyForSoda) {
            this.showMessage("beach", "message30");
            return;
        }

        this.playSound("pop");
        this.putDown(ITEMS.creamSoda);
        state.attemptedBeakers = true;
        this.game.goToRoom("beakers");
    }

    nextLine() {
        const { attemptedBeakers, readyForSoda, haveBarrel } = this.state;
        if(attemptedBeakers) {
            return 7;
        }

        if(readyForSoda) {
            return 9;
        }

        return haveBarrel ? 4 : 8;
    }
}
