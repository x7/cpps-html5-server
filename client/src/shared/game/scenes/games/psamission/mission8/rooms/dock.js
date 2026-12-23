import { ITEMS } from "../items.js";
import { isShopSunk, Mission8Room } from "../mission8Room.js";

export class DockRoom extends Mission8Room {
    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = { herb: [{ frame: 1, x: 3272, y: 355 }, { frame: 14, x: 3898, y: 708 }] };

        // dockBackground
        this.add.image(-2, 20, "dockBackground");
        this.add.image(3998, 20, "dockBackgroundPart2");

        // boat
        this.addLoop(640, 348, "boat", 80);

        // dockFront
        this.add.image(0, 80, "dockFront");
        this.add.image(4000, 80, "dockFrontPart2");

        // searchLight1
        this.addLoop(4504, 87, "searchLight1", 69);

        // searchLight2
        this.addLoop(4672, 124, "searchLight2", 69);

        // coffeeShop
        this.add.image(4495, 262, "coffeeShop");

        // giftShop
        const giftShop = this.add.sprite(4763, 267, "giftShop/0001");

        // town
        this.add.image(1939, 199, "town");

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");
        const skiVillageButton = this.addHitArea(2403, 292, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1585, 292, "beachButtonHit");
        const townButton = this.addHitArea(4309, 254, "townButtonHit");
        const boatButton = this.addHitArea(625, 332, "boatButtonHit");

        // herbert
        const herbert = this.add.sprite(1587, -51, "herbert/0001");
        const herbertPart2 = this.add.sprite(1587, -51, "herbertPart2/0001");

        // herbertPart3
        const herbertPart3 = this.add.sprite(1587, -51, "herbertPart3/0001");

        // herbertPart4
        const herbertPart4 = this.add.sprite(1587, -51, "herbertPart4/0001");

        // lantern
        const lantern = this.add.image(3587, 706, "lantern");
        const drillHoleButton = this.addZone(3682, 699, 527, 103);

        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        this.createFilm("herbert", 2, 67);
        this.createAnimation("herbert/0003", 700);
        this.createPoses("herbert", 76, [4, 5, 6, 8, 9, 11, 12]);
        this.createAnimation("herbert/0007", 51);
        this.createFilm("herbert", 10, 250);
        this.createFilm("herbert", 13, 66);
        this.createFilm("herbert", 14, 161);
        // Creating animations ends here

        herbert.labels = {
            start: 1, drillThru: 2, waving: 3, talking: 4, laughing: 5, boasting: 6, default1: 7, showingMap: 8,
            laughingWithMap: 9, losingMap: 10, stuttering: 11, leaving: 12, closingDoor: 13, drillingAway: 14, gone: 15
        };
        this.herbert = herbert;
        this.giftShop = giftShop;
        this.characters = { herb: herbert };
        this.busyPoses = ["losingMap", "closingDoor"];
        this.followFrames(herbert, herbertPart2, herbertPart3, herbertPart4);
        this.showOnFrames(herbert, drillHoleButton, 15);
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);
        this.soundOnPose(herbert, "drillThru", "drillRumble", 2);
        this.soundOnPose(herbert, "drillThru", "iceCrack", 23, 56);
        this.soundOnPose(herbert, "drillThru", "iceBurst", 23);
        this.soundOnPose(herbert, "drillThru", "crabStep", 48, 54, 60);
        this.soundOnPose(herbert, "drillThru", "clank", 49);
        this.soundOnPose(herbert, "waving", "hatch", 26);
        this.soundOnPose(herbert, "losingMap", "windGust", 19);
        this.soundOnPose(herbert, "losingMap", "mapBlow", 25);
        this.soundOnPose(herbert, "closingDoor", "hatch", 13);
        this.soundOnPose(herbert, "drillingAway", "iceCrack", 15, 48, 81, 114, 146);
        this.soundOnPose(herbert, "drillingAway", "crabStep", 31);
        this.soundOnPose(herbert, "drillingAway", "drillStart", 63);

        this.onPoseEnd(herbert, "drillThru", 67, () => {
            this.state.gCon = "herb";
            this.goto(herbert, "waving");
        });

        this.onPoseEnd(herbert, "waving", 71, () => this.startDialog("herb", 1));
        this.onPoseEnd(herbert, "losingMap", 35, () => this.startDialog("herb", 5));
        this.onPoseEnd(herbert, "losingMap", 123, () => this.startDialog("herb", 6));
        this.onPoseEnd(herbert, "losingMap", 216, () => this.startDialog("herb", 7));
        this.onPoseEnd(herbert, "closingDoor", 66, () => {
            lantern.visible = true;
            this.goto(herbert, "drillingAway");
        });

        this.onPoseEnd(herbert, "drillingAway", 148, () => this.startDialog("herb", 8));
        this.onPoseEnd(herbert, "drillingAway", 161, () => this.goto(herbert, "gone"));

        // Setting all interactives sprites starts here
        this.makeClickable(lantern);
        // Setting all interactives sprites ends here

        // All interactive events start here
        lantern.on("pointerup", () => this.takeItem(ITEMS.flashLight, "haveLantern", lantern));
        this.exitButton(drillHoleButton, "up", () => this.game.goToRoom("mazebegin", -310));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1410));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach"));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -80));
        this.exitButton(boatButton, "up", () => this.showMessage("dock", "message1"));
        // All interactive events end here

        const { drillHole, haveLantern } = this.state;
        this.goto(giftShop, isShopSunk(this.state) ? 2 : 1);
        this.goto(herbert, drillHole ? "gone" : "start");
        lantern.visible = drillHole && !haveLantern;
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
        if(this.state.gCon !== "dock" || this.state.drillHole) {
            return;
        }

        this.state.drillHole = true;
        this.goto(this.giftShop, 2);
        this.scrollTo(-1370);
        this.shakeScreen(() => {
            this.game.lockControls(true);
            this.goto(this.herbert, "drillThru");
        });
    }
}
