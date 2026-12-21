import { MissionRoom } from "../../missionRoom.js";

export class BeachRoom extends MissionRoom {
    create() {
        this.width = 2800;
        this.loops = true;
        this.anchors = {
            beachPeng1: [
                { frame: 1, x: 3914, y: 266 }
            ],
            beachPeng2: [
                { frame: 1, x: 4712, y: 300 }
            ]
        };

        // beachBackground
        this.add.image(-58, -38, "beachBackground");
        this.add.image(3942, -38, "beachBackgroundPart2");

        // beachPeng2
        const beachPeng2 = this.add.sprite(4523, 224, "beachPeng2/0001");

        const beachPeng2Button = this.addHitArea(4585, 245, "beachPeng2ButtonHit");

        // beachPeng1
        const beachPeng1 = this.add.sprite(3830, 199, "beachPeng1/0001");

        // leftWing
        const leftWing = this.add.image(3960, 316, "leftWing");

        const beachPeng1Button = this.addHitArea(3827, 203, "beachPeng1ButtonHit");

        // rightWing
        const rightWing = this.add.image(3942, 288, "rightWing");

        const skiVillageButton = this.addHitArea(1292, 277, "skiVillageButtonHit");
        const dockButton = this.addHitArea(2402, 223, "dockButtonHit");

        const lighthouseDoor = this.addButton("lighthouseDoor", [784, 253], [784, 253], [788, 249]);

        const suppliesButton = this.addHitArea(186, 353, "suppliesButtonHit");
        const ropeButton = this.addHitArea(183, 592, "ropeButtonHit");
        const ropeButton2 = this.addHitArea(573, 592, "ropeButton2Hit");

        // Creating animations starts here
        this.createAnimation("beachPeng2/0001", 435);
        this.createAnimation("beachPeng2/0002", 93);
        this.createAnimation("beachPeng1/0001", 21);
        this.createAnimation("beachPeng1/0002", 93);
        // Creating animations ends here

        const labels = { default: 1, talking: 2 };
        beachPeng1.labels = labels;
        beachPeng2.labels = labels;
        this.characters = { beachPeng1: beachPeng1, beachPeng2: beachPeng2 };
        this.showOnFrames(beachPeng1, leftWing, 1);
        this.showOnFrames(beachPeng1, rightWing, 2);
        this.showOnFrames(beachPeng1, beachPeng1Button, 1);
        this.showOnFrames(beachPeng2, beachPeng2Button, 1);

        // All interactive events start here
        beachPeng1Button.on("pointerup", () => this.talkTo("beachPeng1", 1, -1700));
        beachPeng2Button.on("pointerup", () => this.talkTo("beachPeng2", 1, -1970));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -160));
        this.exitButton(dockButton, "up", () => this.showMessage("beach", "message1"));
        this.exitButton(lighthouseDoor, "up", () => this.game.goToRoom("lighthouse", -580));
        suppliesButton.on("pointerup", () => this.showMessage("beach", "message2"));
        ropeButton.on("pointerup", () => this.showMessage("beach", "message3"));
        ropeButton2.on("pointerup", () => this.showMessage("beach", "message3"));
        // All interactive events end here

        this.goto(beachPeng1, 1);
        this.goto(beachPeng2, 1);
    }
}
