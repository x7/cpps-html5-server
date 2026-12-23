import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

export class BeachRoom extends Mission7Room {
    create() {
        this.width = 2800;
        this.loops = true;
        this.anchors = { beach: [{ frame: 1, x: 4769, y: 352 }] };

        // beachBackground
        this.add.image(-58, -38, "beachBackground");
        this.add.image(3942, -38, "beachBackgroundPart2");

        const snowButton = this.addHitArea(-13, 321, "snowButtonHit");

        // lounger
        const lounger = this.add.sprite(4485, 196, "lounger/0001");

        const loungerButton = this.addHitArea(4540, 252, "loungerButtonHit");

        // sleeper
        this.add.image(3879, 271, "sleeper");

        // snores
        const snores = this.add.sprite(3967, 195, "snores/0001");

        const sleeperButton = this.addHitArea(3845, 248, "sleeperButtonHit");

        // deckChair
        this.add.image(3833, 309, "deckChair");

        // bucket
        const bucket = this.add.sprite(4226, 435, "bucket/0001");

        const skiVillageButton = this.addHitArea(1292, 277, "skiVillageButtonHit");
        const dockButton = this.addHitArea(2402, 223, "dockButtonHit");

        const lighthouseDoor = this.addButton("lighthouseDoor", [784, 253], [784, 253], [788, 249]);

        const suppliesButton = this.addHitArea(184, 315, "suppliesButtonHit");
        const suppliesButton2 = this.addHitArea(370, 297, "suppliesButton2Hit");
        const netButton = this.addHitArea(322, 491, "netButtonHit");
        snowButton.setScale(2);

        // Creating animations starts here
        this.createAnimation("lounger/0001", 24);
        this.createAnimation("lounger/0002", 24);
        this.createAnimation("lounger/0006", 24);
        this.createSequence("snores", 2, 59, { rewind: true });
        this.createPoses("lounger", 75, [3, 4, 5]);
        // Creating animations ends here

        lounger.labels = { start: 1, default1: 2, relaxing: 3, talking: 4, proud: 5, default2: 6 };
        this.characters = { beach: lounger };
        this.showOnFrames(lounger, loungerButton, 1);
        this.soundOnFrames(snores, "snoreIn", 2);
        this.soundOnFrames(snores, "snoreOut", 36);

        // Setting all interactives sprites starts here
        this.makeClickable(bucket);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.addSnow(snowButton);
        loungerButton.on("pointerup", () => {
            this.scrollTo(-1840);
            this.startDialog("beach", this.state.beachChat ? 7 : 1);
        });

        bucket.on("pointerup", () => this.takeItem(ITEMS.bucket, "haveBucket", bucket));
        sleeperButton.on("pointerup", () => this.play(snores, 2));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -160));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3130));
        this.exitButton(lighthouseDoor, "up", () => this.showMessage("beach", "message1"));
        suppliesButton.on("pointerup", () => this.showMessage("beach", "message4"));
        suppliesButton2.on("pointerup", () => this.showMessage("beach", "message3"));
        netButton.on("pointerup", () => this.showMessage("beach", "message2"));
        // All interactive events end here

        this.goto(lounger, "start");
        bucket.visible = !this.state.haveBucket;
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }
}
