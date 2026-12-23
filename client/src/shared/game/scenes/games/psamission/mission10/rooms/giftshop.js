import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

export class GiftShopRoom extends Mission10Room {
    create() {
        this.width = 3791;
        this.loops = true;
        this.anchors = {
            giftShopPeng: [{ frame: 1, x: 4225, y: 386 }],
            rookiePeng: [{ frame: 1, x: 4939, y: 507 }, { frame: 3, x: 4886, y: 511 }]
        };

        // giftshopBackground
        this.add.image(0, -105, "giftshopBackground");
        this.add.image(4000, -105, "giftshopBackgroundPart2");

        // speaker
        const speaker = this.add.sprite(658, 22, "speaker/0001");

        const speakerButton = this.addHitArea(658, 74, "speakerButtonHit");

        // shelves
        this.add.image(70, -42, "shelves");
        this.add.image(4070, -42, "shelvesPart2");

        // hangingLight
        const hangingLight = this.add.sprite(4128, -64, "hangingLight/0001");

        const lightButton = this.addHitArea(4248, 177, "lightButtonHit");

        // ceiling
        this.add.image(42, -83, "ceiling");
        this.add.image(4042, -83, "ceilingPart2");

        // officeDoor
        this.add.sprite(7245, 74, "officeDoor/0001");

        // table
        const table = this.add.sprite(3534, 99, "table/0001");

        // box
        const box = this.add.sprite(3667, 508, "box/0001");

        // clothes
        const clothes = this.add.sprite(3816, 492, "clothes/0001");

        // giftShopPeng
        const giftShopPeng = this.add.sprite(4054, 161, "giftShopPeng/0001/0001");
        const giftShopPengPart2 = this.add.sprite(4054, 161, "giftShopPengPart2/0001/0001");

        // giftShopPengPart3
        const giftShopPengPart3 = this.add.sprite(4054, 161, "giftShopPengPart3/0001/0001");

        // giftShopPengPart4
        const giftShopPengPart4 = this.add.sprite(4054, 161, "giftShopPengPart4/0001/0001");

        // vaultWall
        const vaultWall = this.add.image(6156, -24, "vaultWall");

        // cashRegister
        const cashRegister = this.add.sprite(4080, 334, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(4127, 432, "cashRegisterButtonHit");

        // phone
        const phone = this.add.sprite(4412, 442, "phone/0001");

        const phoneButton = this.addHitArea(4426, 499, "phoneButtonHit");

        // townDoor
        const townDoor = this.add.sprite(3162, 92, "townDoor/0001");

        // rookiePeng
        const rookiePeng = this.add.sprite(4610, -269, "rookiePeng/0001/0001");
        const rookiePengPart2 = this.add.sprite(4610, -269, "rookiePengPart2/0001/0001");

        // rookiePengPart3
        const rookiePengPart3 = this.add.sprite(4610, -269, "rookiePengPart3/0001/0001");

        // rookiePengPart4
        const rookiePengPart4 = this.add.sprite(4610, -269, "rookiePengPart4/0001/0001");

        const townDoorButton = this.addHitArea(3197, 182, "townDoorButtonHit");
        const officeDoorButton = this.addHitArea(7298, 182, "officeDoorButtonHit");
        const changeRoomButton = this.addHitArea(799, 337, "changeRoomButtonHit");
        const bootsButton = this.addHitArea(5816, 179, "bootsButtonHit");
        const giftShopPengButton = this.addZone(4100, 331, 166, 220);
        const giftShopPengButton2 = this.addZone(4166, 318, 166, 226);
        const magnetButton = this.addZone(5127, 95, 507, 538);
        const rookieButton = this.addZone(4826, 421, 236, 374);
        const rookieButton2 = this.addZone(4738, 421, 236, 374);
        const solarButton = this.addZone(5461, 639, 192, 156);
        const holeButton = this.addZone(4937, 121, 557, 502);

        // Creating animations starts here
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("cashRegister", 2, 27);
        this.createSequence("cashRegister", 28, 53, { rewind: true });
        this.createSequence("phone", 2, 55, { rewind: true });
        this.createAnimation("giftShopPeng/0001", 45);
        this.createPoses("giftShopPeng", 102, [3, 7], 23);
        this.createPoses("giftShopPeng", 92, [4, 11], 17);
        this.createPoses("giftShopPeng", 96, [5, 10, 12, 14, 16], 17);
        this.createLoopWithIntro("giftShopPeng/0006", 17, 81);
        this.createPoses("giftShopPeng", 75, [8, 9, 13, 15, 17], 17);
        this.createFilm("giftShopPeng", 2, 81);
        this.createAnimation("rookiePeng/0001", 75);
        this.createLoopWithIntro("rookiePeng/0002", 21, 96);
        this.createPoses("rookiePeng", 76, [3, 8, 12]);
        this.createLoopWithIntro("rookiePeng/0004", 16, 91);
        this.createPoses("rookiePeng", 82, [6, 15], 7);
        this.createLoopWithIntro("rookiePeng/0007", 32, 107);
        this.createLoopWithIntro("rookiePeng/0009", 65, 140);
        this.createLoopWithIntro("rookiePeng/0010", 46, 121);
        this.createLoopWithIntro("rookiePeng/0014", 6, 81);
        this.createPoses("rookiePeng", 160, [16, 20], 10);
        this.createPoses("rookiePeng", 169, [17, 18], 167);
        this.createLoopWithIntro("rookiePeng/0019", 24, 174);
        this.createFilm("rookiePeng", 11, 7);
        this.createFilm("rookiePeng", 13, 168);
        // Creating animations ends here

        giftShopPeng.labels = {
            start1: 1, turning: 2, listening1: 3, permit: 4, listening2: 5, alright: 6, listening3: 7, thanks: 8,
            goodEnough: 9, start2: 10, stinks: 11, grab: 13, start3: 14, friend: 15, listening6: 16, either: 17, gone: 18
        };
        this.followFrames(giftShopPeng, giftShopPengPart2, giftShopPengPart3, giftShopPengPart4);
        rookiePeng.labels = {
            start1: 1, ohNo: 2, listening1: 3, sir: 4, listening2: 5, ohRight: 6, anyways: 7, listening3: 8, oh: 9, can: 10,
            end: 11, start2: 12, solarPanel: 13, wow: 14, that: 15, wellDone: 16, start3: 17, listening4: 18, aye: 19,
            thisMagnet: 20, wall: 21, gone: 22
        };
        this.followFrames(rookiePeng, rookiePengPart2, rookiePengPart3, rookiePengPart4);
        this.characters = { giftShopPeng: giftShopPeng, rookiePeng: rookiePeng };
        this.giftShopPeng = giftShopPeng;
        this.showOnFrames(giftShopPeng, giftShopPengButton, 1);
        this.showOnFrames(giftShopPeng, giftShopPengButton2, 10, 14);
        this.showOnFrames(rookiePeng, magnetButton, 1, 20);
        this.showOnFrames(rookiePeng, rookieButton, 1);
        this.showOnFrames(rookiePeng, rookieButton2, 12, 17);
        this.showOnFrames(rookiePeng, solarButton, 12);
        this.showOnFrames(rookiePeng, holeButton, 21, 22);
        this.soundOnFrames(speaker, "bump", 3, 15, 27);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 31);
        this.soundOnPose(rookiePeng, "wellDone", "giftMagnet", 2);
        this.onPoseEnd(rookiePeng, "wellDone", 8, () => {
            this.state.solarInstalled = true;
        });
        this.onPoseEnd(giftShopPeng, "turning", 17, () => this.startDialog("giftShopPeng", 1));

        // Setting all interactives sprites starts here
        this.makeClickable(table);
        this.makeClickable(clothes);
        this.makeClickable(box);
        this.makeClickable(vaultWall);
        // Setting all interactives sprites ends here

        // All interactive events start here
        giftShopPengButton.on("pointerup", () => this.greetShopKeeper());
        giftShopPengButton2.on("pointerup", () => this.talkTo("giftShopPeng", this.state.setSale ? 6 : 4, -1640));
        rookieButton.on("pointerup", () => this.talkTo("rookiePeng", 1, -2200));
        rookieButton2.on("pointerup", () => this.talkTo("rookiePeng", this.rookieLine(), -2200));
        magnetButton.on("pointerup", () => this.showMessage("giftShop", this.magnetMessage()));
        holeButton.on("pointerup", () => this.enterHole());
        solarButton.on("pointerup", () => {
            const showHint = () => this.showMessage("giftShop", "message30");
            this.useItem(ITEMS.solarPanel, () => this.game.goToRoom("circuitboard"), showHint);
        });

        table.on("pointerup", () => this.takeForSale(ITEMS.table, "haveTable", table));
        clothes.on("pointerup", () => this.takeForSale(ITEMS.clothes, "haveClothes", clothes));
        box.on("pointerup", () => this.takeForSale(ITEMS.box, "haveBox", box));
        speakerButton.on("pointerup", () => this.play(speaker, 2));
        phoneButton.on("pointerup", () => this.play(phone, 2));
        cashRegisterButton.on("pointerup", () => this.pressCashRegister(cashRegister));
        lightButton.on("pointerup", () => {
            this.playSound("switch");
            this.goto(hangingLight, 3 - currentFrame(hangingLight));
        });

        townDoorButton.on("pointerover", () => this.goto(townDoor, 2));
        townDoorButton.on("pointerout", () => this.goto(townDoor, 1));
        this.exitButton(townDoorButton, "up", () => this.game.goToRoom("town", -750));
        this.exitButton(officeDoorButton, "up", () => this.showMessage("giftShop", "message4"));
        changeRoomButton.on("pointerup", () => this.showMessage("giftShop", "message1"));
        bootsButton.on("pointerup", () => this.showMessage("giftShop", "message2"));
        vaultWall.on("pointerup", () => this.showMessage("giftShop", "message3"));
        // All interactive events end here

        const { haveTable, haveClothes, haveBox } = this.state;
        table.visible = !haveTable;
        clothes.visible = !haveClothes;
        box.visible = !haveBox;
        this.goto(giftShopPeng, this.shopKeeperPose());
        this.goto(rookiePeng, this.rookiePose());
    }

    enter() {
        super.enter();
        const { state } = this;
        if(state.solarSolved) {
            state.solarSolved = false;
            this.chatTo("rookiePeng", 8, -2200);
        }

        if(state.solarFailed) {
            state.solarFailed = false;
            state.solarFailedConvo = true;
            this.chatTo("rookiePeng", 7, -2200);
            this.game.heldItem = ITEMS.solarPanel;
        }
    }

    shopKeeperPose() {
        const { haveMission, setSale, giftIntro } = this.state;
        if(!haveMission) {
            return "gone";
        }

        if(setSale) {
            return "start3";
        }

        return giftIntro ? "start2" : "start1";
    }

    rookiePose() {
        const { haveMission, magnetThroughWall, solarInstalled, needSolar } = this.state;
        if(!haveMission) {
            return "gone";
        }

        if(magnetThroughWall) {
            return "wall";
        }

        if(solarInstalled) {
            return "start3";
        }

        return needSolar ? "start2" : "start1";
    }

    rookieLine() {
        const { solarInstalled, solarFailedConvo, haveSolar } = this.state;
        if(solarInstalled) {
            return 9;
        }

        if(solarFailedConvo) {
            return 7;
        }

        return haveSolar ? 6 : 5;
    }

    magnetMessage() {
        const { solarInstalled, needSolar } = this.state;
        if(solarInstalled) {
            return "message34";
        }

        return needSolar ? "message33" : "message32";
    }

    greetShopKeeper() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(-1640);
        this.game.lockControls(true);
        this.goto(this.giftShopPeng, "turning");
    }

    takeForSale(item, stateKey, object) {
        if(this.state.giftIntro) {
            this.takeItem(item, stateKey, object);
        }
    }

    enterHole() {
        if(this.state.magnetThroughWall) {
            this.game.goToRoom("nightclub", -2220);
            return;
        }

        this.showMessage("giftShop", "message31");
    }

    pressCashRegister(cashRegister) {
        const frame = currentFrame(cashRegister);
        if(frame === 1 || frame === 27) {
            this.play(cashRegister, frame + 1);
        }
    }
}
