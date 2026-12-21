import { MissionRoom } from "../../missionRoom.js";

export class TownRoom extends MissionRoom {
    create() {
        this.width = 1893;
        this.anchors = {
            sad: [
                { frame: 2, x: 2120, y: 582 }
            ]
        };

        // townBackground
        this.add.image(-113, -71, "townBackground");

        // flagPole
        this.add.image(3539, 372, "flagPole");

        // orangeFlag
        this.addLoop(3505, 380, "orangeFlag", 16);

        // snowFort
        this.add.image(3448, 428, "snowFort");

        // coffeeShop
        this.add.image(257, 66, "coffeeShop");

        const giftShopDoor = this.addButton("giftShopDoor", [2496, 455], [2497, 446], [2495, 456]);

        // shopFronts
        this.add.image(843, -5, "shopFronts");

        // nightClubSign
        const nightClubSign = this.add.sprite(1548, 73, "nightClubSign/0001");

        // searchLights
        const searchLights = this.add.sprite(1414, -337, "searchLights/0001");

        const nightClubDoor = this.addButton("nightClubDoor", [1561, 330], [1561, 330], [1682, 519]);

        // flashyMc
        const flashyMc = this.add.sprite(1684, 320, "flashyMc/0001");

        // townTrees
        this.add.image(-82, 117, "townTrees");

        // sad
        const sad = this.add.sprite(2023, 541, "sad/0001");

        const sadButton = this.addHitArea(2052, 541, "sadButtonHit");
        const coffeeShopButton = this.addHitArea(1294, 505, "coffeeShopButtonHit");
        const plazaExit = this.addHitArea(277, 204, "plazaExitHit", false);
        const mapButton = this.addHitArea(3150, 177, "mapButtonHit");

        // Creating animations starts here
        this.createAnimation("searchLights/0001", 70);
        this.createAnimation("flashyMc/0002", 60);
        this.createAnimation("sad/0002", 75);
        this.createAnimation("sad/0003", 75);
        // Creating animations ends here

        sad.labels = { default: 1, sniffleSpeak: 2, happySpeak: 3, depressed: 4 };
        this.characters = { sad: sad };
        this.showOnFrames(sad, sadButton, 1);

        // All interactive events start here
        sadButton.on("pointerup", () => {
            this.scrollTo(-620);
            this.startDialog("sad", 1);
        });

        nightClubDoor.on("pointerover", () => {
            if(this.state.powerOn) {
                this.goto(flashyMc, 2);
            }
        });

        nightClubDoor.on("pointerout", () => this.goto(flashyMc, 1));

        this.exitButton(giftShopDoor, "up", () => this.game.goToRoom("giftshop", -1530));
        this.exitButton(nightClubDoor, "up", () => this.game.goToRoom("nightclub", -570));
        this.exitButton(coffeeShopButton, "up", () => this.showMessage("town", "message1"));
        this.exitButton(plazaExit, "hand", () => this.game.shell.map.open());
        this.exitButton(mapButton, "hand", () => this.game.shell.map.open());
        // All interactive events end here

        const lights = this.state.powerOn ? 1 : 2;
        this.goto(nightClubSign, lights);
        this.goto(searchLights, lights);
        sad.visible = !this.state.powerOn;
        this.refresh(sad);
    }
}
