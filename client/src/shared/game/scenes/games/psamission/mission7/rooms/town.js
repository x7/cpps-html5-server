import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

const ROOKIE_LINES = { asked: 4, true: 2 };

export class TownRoom extends Mission7Room {
    create() {
        this.width = 1893;
        this.height = 500;
        this.anchors = { rookie: [{ frame: 1, x: 2061, y: 594 }] };

        // townBackground
        this.add.image(-113, -71, "townBackground");

        // flagPole
        this.add.image(3539, 372, "flagPole");

        // orangeFlag
        this.addLoop(3505, 380, "orangeFlag", 16);

        // snowFort
        this.add.image(3448, 428, "snowFort");

        // townHills
        this.add.image(257, 66, "townHills");

        const giftShopDoor = this.addButton("giftShopDoor", [2496, 455], [2497, 446], [2495, 456]);

        // giftShop
        this.add.image(2222, -5, "giftShop");

        // coffeeShop
        this.add.image(883, 1, "coffeeShop");

        const coffeeDoor = this.addButton("coffeeDoor", [1284, 489], [1284, 489], [1280, 487]);

        // coffeeTables
        this.add.image(843, 310, "coffeeTables");

        // nightClubSign
        this.add.sprite(1548, 73, "nightClubSign/0001");

        // spotLight1
        this.addLoop(1414, -290, "spotLight1", 70);

        // spotLight2
        this.addLoop(1604, -337, "spotLight2", 70);

        const nightClubDoor = this.addButton("nightClubDoor", [1561, 330], [1561, 330], [1682, 519]);

        // discoLights
        const discoLights = this.add.sprite(1684, 320, "discoLights/0001");

        // townFront
        this.add.image(-82, 117, "townFront");

        const snowButton = this.addHitArea(208, 664, "snowButtonHit");

        // rookie
        const rookie = this.add.sprite(1910, 521, "rookie/0001");

        const rookieButton = this.addHitArea(1947, 581, "rookieButtonHit");
        const dockButton = this.addHitArea(277, 204, "dockButtonHit");
        const fortsButton = this.addHitArea(3150, 177, "fortsButtonHit");

        // Creating animations starts here
        this.createAnimation("discoLights/0002", 60);
        this.createAnimation("rookie/0001", 41);
        this.createAnimation("rookie/0004", 75);
        this.createAnimation("rookie/0005", 75);
        this.createAnimation("rookie/0006", 45, 0);
        // Creating animations ends here

        rookie.labels = { start: 1, default1: 2, explaining: 3, talking: 4, excited: 5, givingPoster: 6, gone: 7 };
        this.characters = { rookie: rookie };
        this.showOnFrames(rookie, rookieButton, 1);
        this.onLoopFrame(rookie, 6, 45, () => {
            this.game.lockControls(false);
            this.takeItem(ITEMS.poster, "havePoster");
            this.goto(rookie, "start");
        });

        // All interactive events start here
        this.addSnow(snowButton);
        rookieButton.on("pointerup", () => {
            const { havePoster, rookieChat } = this.state;
            this.talkTo("rookie", havePoster ? 5 : ROOKIE_LINES[rookieChat] ?? 1, havePoster ? this.screen.x / 2 : -500);
        });

        nightClubDoor.on("pointerover", () => this.goto(discoLights, 2));
        nightClubDoor.on("pointerout", () => this.goto(discoLights, 1));
        this.exitButton(giftShopDoor, "up", () => this.showMessage("town", "message1"));
        this.exitButton(nightClubDoor, "up", () => this.showMessage("town", "message2"));
        this.exitButton(coffeeDoor, "up", () => this.showMessage("town", "message3"));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -1710));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts"));
        // All interactive events end here

        const { havePoster, videoViewed } = this.state;
        this.goto(rookie, havePoster || !videoViewed ? "gone" : "start");
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "explaining") {
            this.startDialog("rookie", 3);
        }

        if(frame === "givingPoster") {
            this.game.lockControls(true);
        }
    }
}
