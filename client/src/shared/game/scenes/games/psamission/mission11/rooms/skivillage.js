import Phaser from "phaser";
import { ITEMS } from "../items.js";
import { Mission11Room, SLED_LOOP } from "../mission11Room.js";

const CROWD_X = -1000;
const ROOKIE_X = -1060;
const GLASSES_X = -980;
const LAST_SPEECH = 5;
const LIFT_START = 320;

export class SkiVillageRoom extends Mission11Room {
    create() {
        this.width = 3375;
        this.loops = true;
        this.anchors = {
            screen: [{ frame: 1, x: 2879, y: 322 }],
            sadPeng: [{ frame: 1, x: 2610, y: 557 }],
            marblePengs: [{ frame: 1, x: 2484, y: 599 }, { frame: 3, x: 2444, y: 589 }, { frame: 5, x: 2902, y: 599 }],
            skiRookie: [{ frame: 1, x: 2876, y: 327 }, { frame: 3, x: 2521, y: 546 }, { frame: 4, x: 2905, y: 634 }, { frame: 7, x: 3429, y: 552 }],
            endScene: [
                { frame: 1, x: 3322, y: 555 }, { frame: 5, x: 3142, y: 577 }, { frame: 8, x: 3628, y: 565 },
                { frame: 12, x: 3142, y: 577 }, { frame: 13, x: 3322, y: 555 }, { frame: 14, x: 3142, y: 577 },
                { frame: 15, x: 3628, y: 565 }, { frame: 16, x: 3322, y: 555 }, { frame: 18, x: 3142, y: 577 },
                { frame: 19, x: 3628, y: 565 }, { frame: 22, x: 3142, y: 577 }, { frame: 23, x: 3322, y: 555 },
                { frame: 24, x: 3628, y: 565 }
            ]
        };

        // skivillageBackground
        this.add.image(-41, 0, "skivillageBackground");
        this.add.image(3959, 0, "skivillageBackgroundPart2");

        // shopSign
        const shopSign = this.add.image(3347, 116, "shopSign");

        // shopBuilding
        const shopBuilding = this.add.image(3337, -4, "shopBuilding");

        // closeHills
        this.add.image(1053, 151, "closeHills");
        this.add.image(5053, 151, "closeHillsPart2");

        // projectorScreen
        const projectorScreen = this.add.sprite(2457, 68, "projectorScreen/0001");

        // hills
        this.add.image(-1485, 70, "hills");
        this.add.image(2515, 70, "hillsPart2");

        // hillsPart3
        this.add.image(6515, 70, "hillsPart3");

        // tubes
        const tubes = this.add.sprite(3588, 363, "tubes/0001");

        const tubesButton = this.addHitArea(3639, 470, "tubesButtonHit");

        // projector
        const projector = this.add.sprite(2559, 144, "projector/0001/0001");
        const projectorPart2 = this.add.sprite(2559, 144, "projectorPart2/0001/0001");

        // projectorPart3
        const projectorPart3 = this.add.sprite(2559, 144, "projectorPart3/0001");

        // projectorPart4
        const projectorPart4 = this.add.sprite(2559, 144, "projectorPart4/0001");

        // sledFilm
        const sledFilm = this.add.sprite(2559, 144, "sledFilm/0001");

        // endScene
        const endScene = this.add.sprite(1805, -221, "endScene/0001");
        const endScenePart2 = this.add.sprite(1805, -221, "endScenePart2/0001");

        // endScenePart3
        const endScenePart3 = this.add.sprite(1805, -221, "endScenePart3/0001");

        // endScenePart4
        const endScenePart4 = this.add.sprite(1805, -221, "endScenePart4/0001");

        // endScenePart5
        const endScenePart5 = this.add.sprite(1805, -221, "endScenePart5/0001");

        // sadPeng
        const sadPeng = this.add.sprite(2531, 375, "sadPeng/0001/0001");
        const sadPengPart2 = this.add.sprite(2531, 375, "sadPengPart2/0001/0001");

        // sadPengPart3
        const sadPengPart3 = this.add.sprite(2531, 375, "sadPengPart3/0001");

        // sadPengPart4
        const sadPengPart4 = this.add.sprite(2531, 375, "sadPengPart4/0001");

        // marblePengs
        const marblePengs = this.add.sprite(2305, 498, "marblePengs/0001/0001");
        const marblePengsPart2 = this.add.sprite(2305, 498, "marblePengsPart2/0001/0001");

        // marblePengsPart3
        const marblePengsPart3 = this.add.sprite(2305, 498, "marblePengsPart3/0001/0001");

        // marblePengsPart4
        const marblePengsPart4 = this.add.sprite(2305, 498, "marblePengsPart4/0001/0001");

        // skiRookie
        const skiRookie = this.add.sprite(2316, 468, "skiRookie/0001");
        const skiRookiePart2 = this.add.sprite(2316, 468, "skiRookiePart2/0001");

        // skiRookiePart3
        const skiRookiePart3 = this.add.sprite(2316, 468, "skiRookiePart3/0001");

        // skiRookiePart4
        const skiRookiePart4 = this.add.sprite(2316, 468, "skiRookiePart4/0001");

        // chair1
        this.addLoop(1393, 37, "chair1", 340, LIFT_START);

        // chair2
        this.addLoop(2246, 180, "chair2", 340, LIFT_START);

        // beltBack
        this.addLoop(2045, 281, "beltBack", 340, LIFT_START);

        // skiLift
        this.add.image(1407, 36, "skiLift");

        // belt
        this.addLoop(2052, 285, "belt", 340, LIFT_START);

        // chair3
        this.addLoop(1389, 40, "chair3", 340, LIFT_START);

        // chair4
        this.addLoop(1859, 188, "chair4", 340, LIFT_START);

        // wheel
        this.add.image(1761, 110, "wheel");

        const beachButton = this.addHitArea(241, 222, "beachButtonHit");
        const toursButton = this.addHitArea(2404, 183, "toursButtonHit");
        const dockButton = this.addHitArea(4849, 339, "dockButtonHit");
        const mountainButton = this.addHitArea(1307, 18, "mountainButtonHit");
        const skiLiftButton = this.addHitArea(2062, 273, "skiLiftButtonHit");

        const sportShopDoor = this.addButton("sportShopDoor", [3542, 313], [3553, 314], [3544, 314]);

        const starfishButton = this.addHitArea(63, 460, "starfishButtonHit");
        const officeWindow1 = this.addHitArea(3569, 32, "officeWindow1Hit");
        const officeWindow2 = this.addHitArea(3743, -4, "officeWindow2Hit");
        const projectorButton = this.addHitArea(3172, 343, "projectorButtonHit");
        const screenButton = this.addZone(2566, 147, 575, 351);
        const sadPengButton = this.addZone(2590, 535, 119, 183);
        const marbleButton1 = this.addZone(2384, 539, 119, 245);
        const marbleButton2 = this.addZone(2844, 549, 119, 245);
        const crowdButton1 = this.addZone(2846, 595, 123, 263);
        const crowdButton2 = this.addZone(2374, 571, 133, 263);
        const rookieButton = this.addZone(3296, 513, 123, 263);

        // Creating animations starts here
        this.createSequence("tubes", 2, 34, { rewind: true });
        this.createLoopWithIntro("sledFilm", SLED_LOOP - 1, 949);
        this.createAnimation("projector/0001", 75);
        this.createPoses("projector", 300, [2, 3, 4]);
        this.createLoopWithIntro("sadPeng/0001", 24, 102);
        this.createPoses("sadPeng", 76, [2, 4, 5, 7]);
        this.createLoopWithIntro("sadPeng/0010", 5, 76);
        this.createLoopWithIntro("sadPeng/0003", 71, 76);
        this.createFilm("sadPeng", 9, 120);
        this.createLoopWithIntro("marblePengs/0001", 36, 115);
        this.createLoopWithIntro("marblePengs/0006", 19, 120);
        this.createPoses("marblePengs", 120, [4, 5, 7], 29);
        this.createLoopWithIntro("marblePengs/0002", 71, 120);
        this.createPoses("marblePengs", 108, [3, 8, 10], 29);
        this.createLoopWithIntro("marblePengs/0009", 19, 98);
        this.createLoopWithIntro("skiRookie/0003", 5, 80);
        this.createPoses("skiRookie", 81, [4, 13], 6);
        this.createLoopWithIntro("skiRookie/0008", 17, 92);
        this.createLoopWithIntro("skiRookie/0010", 40, 115);
        this.createLoopWithIntro("skiRookie/0011", 15, 90);
        this.createPoses("skiRookie", 82, [15, 20], 7);
        this.createAnimation("skiRookie/0021", 76);
        this.createFilm("skiRookie", 2, 4);
        this.createFilm("skiRookie", 5, 7);
        this.createFilm("skiRookie", 6, 7);
        this.createFilm("skiRookie", 9, 7);
        this.createFilm("skiRookie", 14, 7);
        this.createFilm("skiRookie", 17, 7);
        this.createFilm("skiRookie", 18, 7);
        this.createFilm("skiRookie", 19, 7);
        this.createFilm("skiRookie", 22, 7);
        this.createFilm("skiRookie", 25, 7);
        this.createFilm("skiRookie", 7, 94);
        this.createFilm("skiRookie", 12, 8);
        this.createFilm("skiRookie", 16, 8);
        this.createFilm("skiRookie", 23, 20);
        this.createFilm("skiRookie", 24, 20);
        this.createPoses("endScene", 76, [7, 8, 9, 10, 11, 13, 16, 17, 19, 20, 21, 24]);
        this.createPoses("endScene", 76, [5, 14, 15, 18, 22, 25], 7);
        this.createLoopWithIntro("endScene/0012", 20, 76);
        this.createLoopWithIntro("endScene/0023", 29, 76);
        this.createLoopWithIntro("endScene/0004", 71, 76);
        this.createFilm("endScene", 3, 241);
        this.createFilm("endScene", 6, 127);
        this.createLoopWithIntro("sadPeng/0008", 21, 76);
        // Creating animations ends here

        projector.labels = {
            noSignal: 1, herbert: 2, herbertTalking: 3, sled: 5
        };
        this.followFrames(projector, projectorPart2, projectorPart3, projectorPart4);
        sadPeng.labels = {
            start1: 1, listening1: 2, ohNo: 3, does: 4, listening2: 5, start2: 6, stillBroken: 7, fix: 9, thanks: 10,
            happy: 11, watching: 12, empty: 13
        };
        this.followFrames(sadPeng, sadPengPart2, sadPengPart3, sadPengPart4);
        marblePengs.labels = {
            start1: 1, loveThisGame: 2, listening1: 3, allKinds: 4, weird: 5, heyDude: 6, loads: 7, listening2: 8, end: 9,
            empty: 11
        };
        this.followFrames(marblePengs, marblePengsPart2, marblePengsPart3, marblePengsPart4);
        skiRookie.labels = {
            start1: 1, penguinTalking2: 3, penguinTalking1: 4, rookieTurn: 7, rookieOhNo: 8, listening1: 9, rookieClose: 10,
            rookieHey: 11, noResponse: 12, rookieNotWork: 13, listening2: 14, rookieTalking1: 15, basicListening: 16,
            rookiePoint: 21, turnBack: 23, rookieGone: 25, empty: 26
        };
        this.followFrames(skiRookie, skiRookiePart2, skiRookiePart3, skiRookiePart4);
        endScene.labels = {
            start1: 1, explosion: 3, rookieOhNo: 4, gYes: 5, ringRing: 6, gPhone: 7, dotImpressed: 8, allListening1: 9,
            dotListening: 10, allListening2: 11, gExcuse: 12, rookieMeans: 13, gOut: 14, dotUnderstood: 15, rookieBadge: 16,
            allListening3: 17, gStanding: 18, dotWell: 19, dotFuture: 21, gDig: 22, rookiePopcorn: 23, dotVeryEnd: 24,
            end: 25, empty: 26
        };
        this.followFrames(endScene, endScenePart2, endScenePart3, endScenePart4, endScenePart5);
        this.characters = { screen: projector, sadPeng: sadPeng, marblePengs: marblePengs, skiRookie: skiRookie, endScene: endScene };
        this.busyPoses = ["ringRing"];
        this.showOnFrames(marblePengs, marbleButton1, 1);
        this.showOnFrames(marblePengs, marbleButton2, 1);
        this.showOnFrames(skiRookie, crowdButton1, 1);
        this.showOnFrames(skiRookie, crowdButton2, 1);
        this.showOnFrames(skiRookie, rookieButton, 1);
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);
        this.soundOnPose(sadPeng, "fix", "pop", 2);
        this.soundOnPose(endScene, "explosion", "beamDown", 16);
        this.soundOnPose(endScene, "rookiePopcorn", "glassesClick", 13);
        this.onPoseEnd(sadPeng, "fix", 65, () => this.startDialog("sadPeng", 3));
        this.onPoseEnd(skiRookie, "rookieTurn", 20, () => this.startDialog("skiRookie", this.rookieLine()));
        this.onPoseEnd(skiRookie, "turnBack", 20, () => this.goto(skiRookie, "start1"));
        this.onPoseEnd(endScene, "explosion", 166, () => this.startDialog("endScene", 1));
        this.onPoseEnd(endScene, "ringRing", 52, () => this.startDialog("endScene", 2));

        // All interactive events start here
        screenButton.on("pointerup", () => this.clickScreen());
        sadPengButton.on("pointerup", () => this.clickSadPeng());
        for(const button of [marbleButton1, marbleButton2]) {
            button.on("pointerup", () => this.talkTo("marblePengs", this.state.sadPeng ? 2 : 1, CROWD_X));
        }

        for(const button of [crowdButton1, crowdButton2]) {
            button.on("pointerup", () => this.clickCrowd());
        }

        rookieButton.on("pointerup", () => this.clickRookie());
        projectorButton.on("pointerup", () => this.game.goToRoom("dvddevice"));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach", -1110));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3140));
        this.exitButton(mountainButton, "up", () => this.showMessage("skiVillage", "message3"));
        skiLiftButton.on("pointerup", () => this.showMessage("skiVillage", "message4"));
        toursButton.on("pointerup", () => this.showMessage("skiVillage", "message1"));
        starfishButton.on("pointerup", () => this.showMessage("skiVillage", "message5"));
        officeWindow1.on("pointerup", () => this.showMessage("skiVillage", "message6"));
        officeWindow2.on("pointerup", () => this.showMessage("skiVillage", "message6"));
        // All interactive events end here

        const { stopHerb, endScene: isEnding } = this.state;
        this.projectorScreen = projectorScreen;
        this.sledFilm = sledFilm;
        sledFilm.setScale(1.5);
        sledFilm.visible = false;
        this.sportShopParts = [tubes, tubesButton, shopSign, shopBuilding, sportShopDoor, sportShopDoor.picture];
        this.goto(endScene, "empty");
        this.goto(projectorScreen, stopHerb || isEnding ? 2 : 1);
        projectorButton.visible = stopHerb;
        if(isEnding) {
            this.showRuins();
            return;
        }

        this.placeCrowd();
    }

    enter() {
        super.enter();
        const { stopHerb, endScene, rookieHQ, skiRookie, discPlay, trackHerb } = this.state;
        if(endScene) {
            this.scrollTo(-1210);
            this.game.lockControls(true);

            return;
        }

        if(!stopHerb || rookieHQ) {
            return;
        }

        if(!skiRookie) {
            this.startRookie(1);
            return;
        }

        if(discPlay && !trackHerb) {
            this.startRookie(6);
        }
    }

    startRookie(line) {
        this.scrollTo(ROOKIE_X);
        this.startDialogAfter(500, "skiRookie", line);
    }

    showRuins() {
        const { marblePengs, sadPeng, skiRookie, endScene } = this.characters;
        this.goto(marblePengs, "empty");
        this.goto(sadPeng, "empty");
        this.goto(skiRookie, "empty");
        this.goto(endScene, "explosion");
        this.showObjects(this.sportShopParts, false);
        this.playFilm(600);
    }

    placeCrowd() {
        const { screen, marblePengs, sadPeng, skiRookie } = this.characters;
        const { state } = this;
        if(state.stopHerb) {
            this.goto(marblePengs, "empty");
            this.goto(skiRookie, state.rookieHQ ? "rookieGone" : "start1");
            this.goto(screen, "herbert");
        }

        if(!state.stopHerb) {
            this.goto(marblePengs, state.marblePengs ? "listening2" : "start1");
            this.goto(skiRookie, "empty");
            this.goto(screen, "noSignal");
        }

        if(state.stopHerb && state.discPlay) {
            this.playFilm(Phaser.Math.Between(200, 899));
        }

        this.goto(sadPeng, state.sadPeng ? "start2" : "start1");
        if(state.glassesFixed) {
            this.goto(sadPeng, "watching");
        }
    }

    playFilm(startFrame) {
        this.goto(this.characters.screen, "sled");
        this.sledFilm.visible = true;
        this.playSledFilm(this.sledFilm, "sledFilm", startFrame);
    }

    clickScreen() {
        const { state } = this;
        if(state.stopHerb && !state.discPlay) {
            this.startDialog("screen", state.herbCon);
            state.herbCon = state.herbCon % LAST_SPEECH + 1;

            return;
        }

        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.showMessage("skiVillage", state.discPlay ? "message9" : "message7");
    }

    clickSadPeng() {
        const { state } = this;
        const { sadPeng } = this.characters;
        if(!state.sadPeng || this.emptyHanded) {
            this.talkTo("sadPeng", state.sadPeng ? 2 : 1, GLASSES_X);
            return;
        }

        this.useItem(ITEMS.lens, () => {
            this.scrollTo(GLASSES_X);
            this.game.lockControls(true);
            state.glassesFixed = true;
            this.goto(sadPeng, "fix");
        });
    }

    clickCrowd() {
        if(this.emptyHanded && this.state.discPlay) {
            this.showMessage("skiVillage", "message8");
            return;
        }

        if(this.emptyHanded) {
            this.state.dvdConvo = true;
        }

        this.talkTo("skiRookie", 5, CROWD_X);
    }

    clickRookie() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(ROOKIE_X);
        this.game.lockControls(true);
        this.goto(this.characters.skiRookie, "rookieTurn");
    }

    rookieLine() {
        const { trackHerb, tracedLocation, dvdConvo } = this.state;
        if(trackHerb) {
            return tracedLocation ? 8 : 7;
        }

        return dvdConvo ? 4 : 3;
    }
}
