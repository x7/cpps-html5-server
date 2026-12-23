import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission8Room } from "../mission8Room.js";

export class CoffeeRoom extends Mission8Room {
    create() {
        this.width = 2670;
        this.loops = true;
        this.anchors = { coffee: [{ frame: 1, x: 3205, y: 485 }, { frame: 14, x: 2920, y: 440 }] };

        // coffeeBackground
        this.add.image(-1, -41, "coffeeBackground");
        this.add.image(3999, -41, "coffeeBackgroundPart2");

        // coffeeTable
        const coffeeTable = this.add.sprite(1083, 586, "coffeeTable/0001");

        const cupsButton = this.addHitArea(1116, 714, "cupsButtonHit");

        // paperPile
        const paperPile = this.add.sprite(1745, 530, "paperPile/0001");

        const papersButton = this.addHitArea(1799, 603, "papersButtonHit");

        // books
        this.add.image(3682, 406, "books");

        // wallLamp
        const wallLamp = this.add.sprite(4071, -9, "wallLamp/0001");

        const lampButton = this.addHitArea(4198, 120, "lampButtonHit");

        // couch
        const couch = this.add.sprite(4139, 332, "couch/0001");

        // plant
        this.add.image(4747, 305, "plant");

        // bin
        const bin = this.add.sprite(-74, 382, "bin/0001");

        // deskThings
        const deskThings = this.add.sprite(-48, 325, "deskThings/0001");

        const ketchupButton = this.addHitArea(207, 370, "ketchupButtonHit");
        const binButton = this.addHitArea(223, 504, "binButtonHit");

        // menuBoard
        const menuBoard = this.add.sprite(2844, 77, "menuBoard/0001");

        // bookRoomSign
        this.add.sprite(3552, 119, "bookRoomSign/0001");

        // lampLight
        this.add.image(-149, -56, "lampLight");
        this.add.image(3851, -56, "lampLightPart2");

        const exitDoor = this.addButton("exitDoor", [2289, 100], [2289, 100], [2278, 150]);

        // barista
        const barista = this.add.sprite(2818, 372, "barista/0001/0001");
        const baristaPart2 = this.add.sprite(2818, 372, "baristaPart2/0001/0001");

        // baristaPart3
        const baristaPart3 = this.add.sprite(2818, 372, "baristaPart3/0001/0001");

        // baristaPart4
        const baristaPart4 = this.add.sprite(2818, 372, "baristaPart4/0001/0001");

        // counter
        const counter = this.add.sprite(2569, 340, "counter/0001");

        const counterMessButton = this.addHitArea(2596, 500, "counterMessButtonHit");

        // cookieJar
        const cookieJar = this.add.sprite(3007, 434, "cookieJar/0001");

        const employeesButton = this.addHitArea(5072, 160, "employeesButtonHit");
        const stairsButton = this.addHitArea(3296, 224, "stairsButtonHit");
        const cookiesButton = this.addHitArea(3165, 713, "cookiesButtonHit");
        const paintingButton = this.addHitArea(4771, 117, "paintingButtonHit");
        const baristaButton = this.addZone(3149, 410, 128, 261);
        const thankfulButton = this.addZone(3149, 410, 128, 261);
        const counterButton = this.addZone(2871, 376, 128, 138);
        const floorMessButton = this.addZone(472, 592, 171, 98);

        // Creating animations starts here
        this.createSequence("wallLamp", 2, 8);
        this.createSequence("wallLamp", 9, 14, { rewind: true });
        this.createPoses("barista", 61, [1, 3, 5, 7, 8, 11, 12, 14, 15]);
        this.createPoses("barista", 76, [4, 6, 10, 16]);
        this.createAnimation("barista/0002", 91, 0);
        this.createLoopWithIntro("barista/0009", 36, 97);
        this.createLoopWithIntro("barista/0013", 21, 82);
        this.createLoopWithIntro("barista/0017", 35, 96);
        // Creating animations ends here

        barista.labels = {
            start1: 1, lookUp: 2, start: 3, talking: 4, default1: 5, thankful: 6, default2: 7, waitPickUp: 8, pickUp: 9,
            offering: 10, cleanedUp: 11, default3: 12, givingCookie: 13, finished: 14, default4: 15, chatting: 16, givingCookie2: 17
        };
        this.characters = { coffee: barista };
        this.busyPoses = ["givingCookie", "givingCookie2"];
        this.followFrames(barista, baristaPart2, baristaPart3, baristaPart4);
        this.showOnFrames(barista, baristaButton, 1, 3);
        this.showOnFrames(barista, thankfulButton, 11);
        this.showOnFrames(barista, counterButton, 14);
        this.soundOnFrames(wallLamp, "switch", 5, 11);
        this.onLoopFrame(barista, 2, 16, () => this.startDialog("coffee", 1));
        this.onLoopFrame(barista, 9, 37, () => {
            this.state.pickedUpJar = true;
            this.startDialog("coffee", 2);
        });

        this.onLoopFrame(barista, 13, 22, () => this.giveCookie("cleanedUp"));
        this.onLoopFrame(barista, 17, 36, () => this.giveCookie("finished"));

        // All interactive events start here
        baristaButton.on("pointerup", () => {
            this.scrollTo(-1110);
            if(currentFrame(barista) === 1) {
                this.goto(barista, "lookUp");
                return;
            }

            this.startDialog("coffee", 1);
        });

        thankfulButton.on("pointerup", () => this.talkTo("coffee", this.state.haveCookie ? 3 : 2, -1110));
        counterButton.on("pointerup", () => {
            const { haveCookie, drillHole } = this.state;
            this.talkTo("coffee", haveCookie || !drillHole ? 5 : 4, -1030);
        });

        cookiesButton.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("coffee", "message13");
                return;
            }

            this.game.goToRoom("floorcookies");
        });

        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));
        lampButton.on("pointerup", () => this.play(wallLamp, currentFrame(wallLamp) < 8 ? 2 : 9));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("town", -410));
        this.exitButton(stairsButton, "left", () => this.showMessage("coffee", "message1"));
        this.exitButton(employeesButton, "up", () => this.showMessage("coffee", "message2"));
        ketchupButton.on("pointerup", () => this.showMessage("coffee", "message4"));
        paintingButton.on("pointerup", () => this.showMessage("coffee", "message12"));
        for(const mess of [cupsButton, papersButton, counterMessButton, floorMessButton]) {
            mess.on("pointerup", () => this.showMessage("coffee", "message11"));
        }

        // All interactive events end here

        this.cookiesButton = cookiesButton;
        this.barista = barista;
        this.setMessy(coffeeTable, paperPile, couch, deskThings, counter);
        this.showObjects([cupsButton, papersButton, counterMessButton, floorMessButton], currentFrame(counter) === 2);
        this.goto(menuBoard, !this.state.herbInBoiler && this.state.drillHole ? 2 : 1);
        this.placeBarista(cookieJar);
    }

    enter() {
        super.enter();
        const { cookiesCollected, pickedUpJar } = this.state;
        if(!cookiesCollected || pickedUpJar) {
            return;
        }

        this.scrollTo(-1110);
        this.game.lockControls(true);
        this.scene.time.delayedCall(500, () => this.goto(this.barista, "pickUp"));
    }

    placeBarista(cookieJar) {
        const { needToCleanCookies, cookiesCollected, pickedUpJar, drillHole } = this.state;
        this.cookiesButton.visible = needToCleanCookies && !cookiesCollected;
        if(pickedUpJar || !drillHole) {
            this.goto(cookieJar, pickedUpJar ? 2 : 3);
            this.goto(this.barista, "finished");

            return;
        }

        this.goto(cookieJar, 1);
        this.goto(this.barista, cookiesCollected ? "waitPickUp" : "start1");
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "start") {
            this.cookiesButton.visible = this.state.needToCleanCookies;
        }
    }

    giveCookie(pose) {
        this.state.haveCookie = true;
        this.game.lockControls(false);
        this.game.heldItem = ITEMS.cookie;
        this.playSound("pop", 1, 50);
        this.goto(this.barista, pose);
    }
}
