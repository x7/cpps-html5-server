import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { isMessy, isShopSunk } from "../mission8Room.js";
import { RescueRoom } from "../rescueRoom.js";

export class TownRoom extends RescueRoom {
    create() {
        this.width = 1893;
        this.height = 500;
        this.giftShopX = -870;
        this.fixedPose = "fixedAbove";
        this.anchors = { townPengs: [{ frame: 1, x: 2765, y: 569 }], greenPeng: [{ frame: 1, x: 2219, y: 620 }] };
        this.rescueSteps = {
            sunk: { item: ITEMS.balloon, next: "balloon", hint: "message1" },
            balloon: { item: ITEMS.net, next: "net", hint: "message3" },
            net: { item: ITEMS.pegs, next: "stakes", hint: "message3" },
            stakes: { item: ITEMS.hammer, next: "hammer", hint: "message3" }
        };

        // townBackground
        this.add.image(-113, -71, "townBackground");

        // giftShop
        const giftShop = this.add.sprite(1983, -93, "giftShop/0001");

        // movingShop
        const movingShop = this.add.sprite(1983, -93, "movingShop/0001");

        // giftShopDoorOpen
        const giftShopDoorOpen = this.add.image(2496, 445, "giftShopDoorOpen");

        // sunkWindowOpen
        const sunkWindowOpen = this.add.image(2443, 487, "sunkWindowOpen");

        // lowDoorOpen
        const lowDoorOpen = this.add.image(2496, 445, "lowDoorOpen");

        // highDoorOpen
        const highDoorOpen = this.add.image(2496, 433, "highDoorOpen");

        // coffeeShop
        this.add.image(3573, 493, "coffeeShop");

        // flagPole
        this.add.image(3539, 372, "flagPole");

        // orangeFlag
        this.addLoop(3505, 380, "orangeFlag", 16);

        // snowFort
        this.add.image(3448, 428, "snowFort");

        // coffeeTables
        this.add.image(257, 1, "coffeeTables");

        // mess
        const mess = this.add.sprite(747, 560, "mess/0001");

        const messButton = this.addHitArea(772, 584, "messButtonHit");

        // nightClubSign
        this.add.sprite(1548, 73, "nightClubSign/0001");

        // spotLight1
        this.addLoop(1414, -290, "spotLight1", 70);

        // spotLight2
        this.addLoop(1604, -337, "spotLight2", 70);

        // townFront
        this.add.image(-82, 117, "townFront");

        const dockButton = this.addHitArea(277, 204, "dockButtonHit");
        const fortsButton = this.addHitArea(3150, 177, "fortsButtonHit");

        const coffeeDoor = this.addButton("coffeeDoor", [1279, 479], [1279, 479], [1279, 479]);

        const nightClubDoor = this.addButton("nightClubDoor", [1585, 329], [1585, 321], [1682, 329]);

        // balloonBox
        const balloonBox = this.add.sprite(2366, 620, "balloonBox/0001");

        // townPengs
        const townPengs = this.add.sprite(2560, 509, "townPengs/0001");
        const townPengsPart2 = this.add.sprite(2560, 509, "townPengsPart2/0001");

        // townPengsPart3
        const townPengsPart3 = this.add.sprite(2560, 509, "townPengsPart3/0001");

        // townPengsPart4
        const townPengsPart4 = this.add.sprite(2560, 509, "townPengsPart4/0001");

        // greenPeng
        const greenPeng = this.add.sprite(2044, 470, "greenPeng/0001");
        const greenPengPart2 = this.add.sprite(2044, 470, "greenPengPart2/0001");

        // greenPengPart3
        const greenPengPart3 = this.add.sprite(2044, 470, "greenPengPart3/0001");

        // greenPengPart4
        const greenPengPart4 = this.add.sprite(2044, 470, "greenPengPart4/0001");

        // puffle
        const puffle = this.add.sprite(790, -206, "puffle/0001/0001");
        const pufflePart2 = this.add.sprite(790, -206, "pufflePart2/0001/0001");

        // pufflePart3
        const pufflePart3 = this.add.sprite(790, -206, "pufflePart3/0001/0001");

        // pufflePart4
        const pufflePart4 = this.add.sprite(790, -206, "pufflePart4/0001/0001");

        // mapPiece
        const mapPiece = this.add.sprite(449, 198, "mapPiece/0001/0001");
        const mapPiecePart2 = this.add.sprite(449, 198, "mapPiecePart2/0001/0001");

        // mapPiecePart3
        const mapPiecePart3 = this.add.sprite(449, 198, "mapPiecePart3/0001/0001");

        // mapPiecePart4
        const mapPiecePart4 = this.add.sprite(449, 198, "mapPiecePart4/0001/0001");
        const giftShopButton = this.addZone(2203, 102, 549, 527);
        const sunkShopButton = this.addZone(2203, 277, 549, 351);
        const highWindowButton = this.addZone(2444, 213, 267, 131);
        const windowButton = this.addZone(2450, 491, 259, 115);
        const giftShopDoor = this.addZone(2495, 417, 109, 226);
        const sunkDoorButton = this.addZone(2495, 721, 109, 188);
        const townPengsButton = this.addZone(2677, 522, 189, 289);
        const greenPengButton = this.addZone(2113, 581, 189, 289);
        const puffleButton = this.addZone(1755, 672, 129, 107);
        const stuckMapButton = this.addZone(1580, 200, 41, 50);
        const droppedMapButton = this.addZone(1796, 758, 67, 67);

        // Creating animations starts here
        this.createLoopWithIntro("giftShop/0003", 112, 168);
        this.createLoopWithIntro("giftShop/0004", 39, 95);
        this.createLoopWithIntro("giftShop/0005", 62, 118);
        this.createFilm("giftShop", 6, 193);
        this.createFilm("giftShop", 7, 71);
        this.createFilm("giftShop", 8, 60);
        this.createFilm("giftShop", 9, 80);
        this.createFilm("giftShop", 10, 60);
        this.createFilm("mapPiece", 1, 280);
        this.createAnimation("mapPiece/0002", 8);
        this.createFilm("mapPiece", 3, 60);
        this.createLoopWithIntro("puffle/0001", 119, 240);
        this.createFilm("puffle", 2, 15);
        this.createFilm("puffle", 3, 330);
        this.createFilm("puffle", 5, 69);
        this.createFilm("puffle", 7, 242);
        this.createPoses("townPengs", 75, [4, 7, 10]);
        this.createPoses("townPengs", 76, [2, 13]);
        this.createAnimation("townPengs/0003", 58);
        this.createLoopWithIntro("townPengs/0005", 32, 107);
        this.createLoopWithIntro("townPengs/0006", 65, 140);
        this.createLoopWithIntro("townPengs/0008", 33, 108);
        this.createLoopWithIntro("townPengs/0009", 33, 108);
        this.createLoopWithIntro("townPengs/0011", 42, 117);
        this.createLoopWithIntro("townPengs/0012", 9, 213);
        this.createPoses("greenPeng", 76, [2, 4, 5]);
        this.createLoopWithIntro("greenPeng/0003", 49, 103);
        // Creating animations ends here

        giftShop.labels = {
            good: 1, sunk: 2, balloon: 3, net: 4, stakes: 5, hammer: 6, catchGood: 7, catchNoStakes: 8, catchStakes: 9,
            fall: 10, fixedBelow: 11, fixedAbove: 12
        };
        mapPiece.labels = { blowingAway: 1, stuck: 2, floating: 3, down: 4, gone: 5 };
        puffle.labels = { sad: 1, hello: 2, eating: 3, happy: 4, givingHat: 5, hat: 6, flying: 7, gone: 8 };
        townPengs.labels = {
            gone: 1, start: 2, default1: 3, warning: 4, explaining: 5, shocked: 6, worrying: 7, wondering: 8, shrugging: 9,
            reporting: 10, excited: 11, start2: 12, impressed: 13
        };
        greenPeng.labels = { gone: 1, start: 2, yay: 3, talking: 4, start2: 5 };
        this.giftShop = giftShop;
        this.puffle = puffle;
        this.mapPiece = mapPiece;
        this.characters = { townPengs: townPengs, greenPeng: greenPeng };
        movingShop.setScale(2);
        this.followFrames(giftShop, movingShop);
        this.followFrames(mapPiece, mapPiecePart2, mapPiecePart3, mapPiecePart4);
        this.followFrames(puffle, pufflePart2, pufflePart3, pufflePart4);
        this.followFrames(townPengs, townPengsPart2, townPengsPart3, townPengsPart4);
        this.followFrames(greenPeng, greenPengPart2, greenPengPart3, greenPengPart4);
        this.showOnFrames(giftShop, sunkShopButton, 2);
        this.showOnFrames(giftShop, windowButton, 2);
        this.showOnFrames(giftShop, sunkDoorButton, 2, 3);
        this.showOnFrames(giftShop, giftShopButton, 3, 5);
        this.showOnFrames(giftShop, highWindowButton, 11, 12);
        this.showOnFrames(townPengs, townPengsButton, 2);
        this.showOnFrames(greenPeng, greenPengButton, 5);
        this.showOnFrames(mapPiece, stuckMapButton, 2);
        this.showOnFrames(mapPiece, droppedMapButton, 4);
        this.showOnFrames(mess, messButton, 2);

        this.soundOnPose(giftShop, "balloon", "balloonTie", 11);
        this.soundOnPose(giftShop, "balloon", "shopRise", 44);
        this.soundOnPose(giftShop, "net", "netThrow", 20);
        this.soundOnPose(giftShop, "stakes", "stakePlace", 3);
        this.soundOnPose(giftShop, "hammer", "hammerHit", 30, 38, 77, 85, 113, 121, 152, 160);
        this.soundOnPose(giftShop, "catchGood", "shopThud", 2);
        this.soundOnPose(giftShop, "catchGood", "shopFixed", 10);
        this.soundOnPose(giftShop, "catchNoStakes", "shopThud", 2);
        this.soundOnPose(giftShop, "catchStakes", "shopThud", 2);
        this.soundOnPose(giftShop, "fall", "shopThud", 2);
        this.soundOnPose(mapPiece, "blowingAway", "mapLand", 106);
        this.soundOnPose(puffle, "eating", "puffleHop", 52);
        this.soundOnPose(puffle, "eating", "puffleChew", 70, 87, 105, 122);
        this.soundOnPose(puffle, "flying", "puffleHop", 57);
        this.soundOnPose(puffle, "flying", "puffleChew", 75, 92, 110, 127);

        this.onPoseEnd(giftShop, "balloon", 112, () => this.finishStep());
        this.onPoseEnd(giftShop, "net", 39, () => this.finishStep());
        this.onPoseEnd(giftShop, "stakes", 62, () => this.finishStep(ITEMS.pegs));
        this.onPoseEnd(giftShop, "hammer", 193, () => this.goto(giftShop, "catchGood"));
        this.onPoseEnd(giftShop, "catchGood", 71, () => this.celebrate());
        this.onPoseEnd(giftShop, "catchNoStakes", 60, () => this.dropGiftShop("message4"));
        this.onPoseEnd(giftShop, "catchStakes", 80, () => this.dropGiftShop("message5"));
        this.onPoseEnd(giftShop, "fall", 60, () => this.dropGiftShop("message2"));
        this.onPoseEnd(mapPiece, "blowingAway", 89, () => this.panScreen(889, 127));
        this.onPoseEnd(mapPiece, "blowingAway", 280, () => {
            this.game.lockControls(false);
            this.goto(mapPiece, "stuck");
        });

        this.onPoseEnd(mapPiece, "floating", 60, () => this.goto(mapPiece, "down"));
        this.onPoseEnd(puffle, "hello", 15, () => this.goto(puffle, "eating"));
        this.onPoseEnd(puffle, "eating", 330, () => {
            this.showMessage("town", "message13");
            this.puffleDone("happy");
        });

        this.onPoseEnd(puffle, "givingHat", 69, () => this.puffleDone("hat"));
        this.onPoseEnd(puffle, "flying", 205, () => {
            if(this.state.haveMap1 !== true) {
                this.goto(mapPiece, "floating");
            }
        });

        this.onPoseEnd(puffle, "flying", 242, () => this.puffleDone("gone"));

        this.onPoseEnd(greenPeng, "yay", 50, () => this.startDialog("greenPeng", 1));

        // All interactive events start here
        this.showOnHover(giftShopDoor, giftShopDoorOpen, () => currentFrame(giftShop) === giftShop.labels.good);
        this.showOnHover(giftShopDoor, lowDoorOpen, () => currentFrame(giftShop) === giftShop.labels.fixedBelow);
        this.showOnHover(giftShopDoor, highDoorOpen, () => currentFrame(giftShop) === giftShop.labels.fixedAbove);
        this.showOnHover(windowButton, sunkWindowOpen);
        giftShopButton.on("pointerup", () => this.clickGiftShop());
        sunkShopButton.on("pointerup", () => this.clickGiftShop());
        highWindowButton.on("pointerup", () => this.showMessage("town", "message16"));
        this.exitButton(windowButton, "up", () => this.game.goToRoom("giftshopoffice", -2730));
        sunkDoorButton.on("pointerup", () => this.showMessage("town", "message1"));
        this.exitButton(giftShopDoor, "up", () => {
            if(isShopSunk(this.state)) {
                this.showMessage("town", "message1");
                return;
            }

            this.game.goToRoom("giftshop", -1530);
        });

        townPengsButton.on("pointerup", () => this.chatTo("townPengs", currentFrame(townPengs) === 2 ? 1 : 3, -850));
        greenPengButton.on("pointerup", () => this.chatTo("greenPeng", 2, -750));
        puffleButton.on("pointerup", () => this.clickPuffle());
        stuckMapButton.on("pointerup", () => this.showMessage("town", "message14"));
        droppedMapButton.on("pointerup", () => {
            this.takeItem(ITEMS.mapPiece1, "haveMap1");
            this.goto(mapPiece, this.state.haveMap1 ? "gone" : "down");
        });

        messButton.on("pointerup", () => this.showMessage("town", "message15"));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -1710));
        this.exitButton(coffeeDoor, "up", () => this.game.goToRoom("coffee", -1040));
        this.exitButton(nightClubDoor, "up", () => this.game.goToRoom("nightclub", -520));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts"));
        // All interactive events end here

        const { drillHole, puffleState, haveMap1, mapState } = this.state;
        this.goto(mess, isMessy(this.state) ? 2 : 1);
        this.goto(balloonBox, drillHole ? 2 : 1);
        this.goto(giftShop, isShopSunk(this.state) ? "sunk" : this.state.giftShopFixed || "good");
        this.goto(puffle, drillHole ? puffleState : "gone");
        this.goto(mapPiece, haveMap1 ? "gone" : mapState);
        this.placePenguins();
        this.refresh(giftShop);
        puffleButton.visible = drillHole && puffleState !== "gone";
        this.puffleButton = puffleButton;
    }

    enter() {
        super.enter();
        const { state } = this;
        if(!state.drillHole || state.mapState !== "gone" || state.haveMap1) {
            return;
        }

        state.mapState = "stuck";
        state.fortsMap = "waiting";
        this.game.lockControls(true);
        this.scrollTo(-170);
        this.goto(this.mapPiece, "blowingAway");
    }

    placePenguins() {
        const { townPengs, greenPeng } = this.characters;
        const { drillHole, giftShopFixed } = this.state;
        const pose = giftShopFixed ? "start2" : "start";
        this.goto(townPengs, drillHole ? pose : "gone");
        this.goto(greenPeng, drillHole ? pose : "gone");
    }

    celebrate() {
        const { townPengs, greenPeng } = this.characters;
        this.finishStep(ITEMS.hammer);
        this.scrollTo(-750);
        this.goto(this.giftShop, "fixedAbove");
        this.goto(townPengs, "start2");
        this.goto(greenPeng, "yay");
    }

    clickPuffle() {
        const { puffleState } = this.state;
        const { heldItem } = this.game;
        if(heldItem === ITEMS.cookie) {
            this.state.haveCookie = puffleState === "hat" && this.state.haveCookie;
            this.feedPuffle({ sad: "hello", happy: "eating", hat: "flying" }[puffleState]);

            return;
        }

        if(heldItem === ITEMS.propellerHat && puffleState !== "hat") {
            this.feedPuffle("givingHat");
            return;
        }

        if(this.emptyHanded) {
            this.showMessage("town", { sad: "message10", happy: "message11", hat: "message12" }[puffleState]);
            return;
        }

        this.showMessage("misc", "message8");
    }

    feedPuffle(pose) {
        if(pose === "flying") {
            this.state.mapState = "down";
        }

        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.scrollTo(-530);
        this.goto(this.puffle, pose);
    }

    puffleDone(pose) {
        this.state.puffleState = pose;
        this.game.lockControls(false);
        this.goto(this.puffle, pose);
        this.puffleButton.visible = pose !== "gone";
    }
}
