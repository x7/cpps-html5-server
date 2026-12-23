import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

const TRAP_X = -1920;
const CAGE_X = -2120;
const LIGHT_TURN = 8.74;
const LIGHT_GOALS = [
    { min: -54, max: -22 },
    { min: -40, max: -7 },
    { min: -36, max: -5 }
];

const POSE_SOUNDS = [
    ["rope", "ropeTie", 2],
    ["switch", "leverPull", 2],
    ["switch", "gearGrind", 19],
    ["switch", "gearBreak", 42],
    ["herbertStart", "puffleHop", 71],
    ["cageDrop", "cageLand", 15],
    ["cageDrop", "cageThrow", 140],
    ["magnetBreakWall", "magnetHum", 38, 42],
    ["magnetBreakWall", "wallBreak", 25, 64],
    ["magnetBreakWall", "wallCrack", 51],
    ["magnetBreakWall", "wallFall", 59],
    ["cageMagnet", "cagePull", 2],
    ["cageMagnet", "cageLand", 20],
    ["cageJetPack", "jetPackStart", 1, 47],
    ["cageJetPack", "jetPackHit", 10],
    ["cageJetPack", "cageThrow", 19],
    ["opt1", "pageFlip", 6],
    ["opt2", "pageFlip", 6],
    ["opt3", "pageFlip", 6],
    ["opt4", "pageFlip", 6],
    ["joke", "pageFlip", 6],
    ["gWalk", "packetRustle", 35]
];

export class NightClubRoom extends Mission10Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = {
            endScene: [
                { frame: 9, x: 4828, y: 366 }, { frame: 12, x: 4825, y: 359 }, { frame: 14, x: 4917, y: 371 },
                { frame: 15, x: 5493, y: 416 }, { frame: 16, x: 4577, y: 399 }, { frame: 21, x: 5493, y: 416 },
                { frame: 23, x: 4893, y: 373 }, { frame: 24, x: 5493, y: 416 }, { frame: 25, x: 4893, y: 373 },
                { frame: 26, x: 4393, y: 571 }, { frame: 27, x: 4893, y: 366 }, { frame: 29, x: 4893, y: 361 },
                { frame: 30, x: 5350, y: 502 }, { frame: 31, x: 4893, y: 373 }, { frame: 32, x: 5350, y: 502 },
                { frame: 33, x: 4893, y: 373 }, { frame: 35, x: 5350, y: 502 }, { frame: 40, x: 4893, y: 373 },
                { frame: 41, x: 5350, y: 502 }, { frame: 42, x: 4893, y: 373 }, { frame: 43, x: 5350, y: 502 },
                { frame: 44, x: 4893, y: 373 }, { frame: 45, x: 4561, y: 539 }, { frame: 46, x: 5350, y: 502 },
                { frame: 47, x: 4893, y: 373 }, { frame: 49, x: 5350, y: 502 }, { frame: 50, x: 4561, y: 539 },
                { frame: 51, x: 4393, y: 571 }, { frame: 53, x: 5350, y: 502 }, { frame: 56, x: 5194, y: 549 }
            ]
        };

        // nightclubBackground
        this.add.image(-2, -80, "nightclubBackground");
        this.add.image(3998, -80, "nightclubBackgroundPart2");

        // danceFloorLeft
        this.add.image(-892, 687, "danceFloorLeft");

        // danceLightsLeft
        this.addLoop(-880, 742, "danceLightsLeft", 60);

        // danceFloor
        this.add.image(4612, 687, "danceFloor");

        // danceLights
        this.addLoop(4975, 742, "danceLights", 60);

        // clubFurniture
        this.add.image(98, -54, "clubFurniture");

        // loungeDoor
        this.add.image(4098, -54, "loungeDoor");

        // loungeSign
        this.add.sprite(4708, 97, "loungeSign/0001");

        // clubEquipment
        this.add.image(949, -61, "clubEquipment");
        this.add.image(4949, -61, "clubEquipmentPart2");

        // speaker1
        this.addLoop(1068, 439, "speaker1", 10);

        // speaker2
        this.addLoop(1706, 387, "speaker2", 10);

        // speaker3
        this.addLoop(1580, 48, "speaker3", 10);

        // speaker4
        this.addLoop(1739, 74, "speaker4", 10);

        // speaker5
        this.addLoop(6971, 162, "speaker5", 10);

        // speaker6
        this.addLoop(3698, 48, "speaker6", 10);

        // speaker7
        this.addLoop(3532, 74, "speaker7", 10);

        // lampBeam
        this.add.image(4358, 254, "lampBeam");

        // stageBeams
        this.add.image(5264, 89, "stageBeam");
        this.add.image(6602, 89, "stageBeam");

        // wallBeams
        this.add.image(5706, 102, "wallBeams");

        // fanBeam
        this.add.image(3261, 159, "fanBeam");

        // trapGear
        const trapGear = this.add.sprite(3948, -159, "trapGear/0001");

        // endScene
        const endScene = this.add.sprite(3796, -839, "endScene/0001/0001");
        const endScenePart2 = this.add.sprite(3796, -839, "endScenePart2/0001/0001");

        // endScenePart3
        const endScenePart3 = this.add.sprite(3796, -839, "endScenePart3/0001");

        // jetPackGuy
        const jetPackGuy = this.add.sprite(4431, 304, "jetPackGuy/0001");

        // endScenePart4
        const endScenePart4 = this.add.sprite(3796, -839, "endScenePart4/0001/0001");

        // endScenePart5
        const endScenePart5 = this.add.sprite(3796, -839, "endScenePart5/0001");

        // endScenePart6
        const endScenePart6 = this.add.sprite(3796, -839, "endScenePart6/0001");

        // endScenePart7
        const endScenePart7 = this.add.sprite(3796, -839, "endScenePart7/0001");

        // endScenePart8
        const endScenePart8 = this.add.sprite(3796, -839, "endScenePart8/0001");

        // endScenePart9
        const endScenePart9 = this.add.sprite(3796, -839, "endScenePart9/0001");

        // endScenePart10
        const endScenePart10 = this.add.sprite(3796, -839, "endScenePart10/0001");

        // endScenePart11
        const endScenePart11 = this.add.sprite(3796, -839, "endScenePart11/0001");

        // endScenePart12
        const endScenePart12 = this.add.sprite(3796, -839, "endScenePart12/0001");

        // endScenePart13
        const endScenePart13 = this.add.sprite(3796, -839, "endScenePart13/0001");

        // endScenePart14
        const endScenePart14 = this.add.sprite(3796, -839, "endScenePart14/0001");

        // endScenePart15
        const endScenePart15 = this.add.sprite(3796, -839, "endScenePart15/0001");

        // endScenePart16
        const endScenePart16 = this.add.sprite(3796, -839, "endScenePart16/0001");

        // endScenePart17
        const endScenePart17 = this.add.sprite(3796, -839, "endScenePart17/0001");

        // endScenePart18
        const endScenePart18 = this.add.sprite(3796, -839, "endScenePart18/0001");

        // endScenePart19
        const endScenePart19 = this.add.sprite(3796, -839, "endScenePart19/0001");

        // endScenePart20
        const endScenePart20 = this.add.sprite(3796, -839, "endScenePart20/0001");

        // endScenePart21
        const endScenePart21 = this.add.sprite(3796, -839, "endScenePart21/0001");

        // endScenePart22
        const endScenePart22 = this.add.sprite(3796, -839, "endScenePart22/0001");

        // endScenePart23
        const endScenePart23 = this.add.sprite(3796, -839, "endScenePart23/0001");

        // endScenePart24
        const endScenePart24 = this.add.sprite(3796, -839, "endScenePart24/0001");

        // endScenePart25
        const endScenePart25 = this.add.sprite(3796, -839, "endScenePart25/0001");

        // endScenePart26
        const endScenePart26 = this.add.sprite(3796, -839, "endScenePart26/0001");

        // endScenePart27
        const endScenePart27 = this.add.sprite(3796, -839, "endScenePart27/0001");

        // endScenePart28
        const endScenePart28 = this.add.sprite(3796, -839, "endScenePart28/0001");

        // endScenePart29
        const endScenePart29 = this.add.sprite(3796, -839, "endScenePart29/0001");

        // endScenePart30
        const endScenePart30 = this.add.sprite(3796, -839, "endScenePart30/0001");

        // trapWire
        const trapWire = this.add.sprite(4310, 641, "trapWire/0001");

        // light1
        const light1 = this.add.image(4391, 72, "light1");

        // light2
        const light2 = this.add.image(4955, 47, "light2");

        // light3
        const light3 = this.add.image(4969, 90, "light3");

        // seeds
        const seeds = this.add.image(4995, 786, "seeds");

        // gearPanel
        const gearPanel = this.add.sprite(3994, 449, "gearPanel/0001");

        const loungeButton = this.addHitArea(4383, 233, "loungeButtonHit");

        const exitDoor = this.addButton("exitDoor", [1234, 188], [1234, 188], [1261, 203]);

        // speakerDoor
        const speakerDoor = this.add.sprite(3496, 338, "speakerDoor/0001");

        const speakerDoorButton = this.addHitArea(3501, 342, "speakerDoorButtonHit");
        const postersButton = this.addHitArea(5903, 220, "postersButtonHit");
        const curtainsButton = this.addHitArea(119, 65, "curtainsButtonHit");
        const djBoothButton = this.addHitArea(2041, 258, "djBoothButtonHit");
        const cageButton = this.addZone(4539, 195, 597, 623);
        const cageButton2 = this.addZone(3829, 215, 649, 618);
        const stringButton = this.addZone(4328, 659, 471, 134);
        const stringButton2 = this.addZone(4328, 659, 471, 134);
        const spoolButton = this.addZone(4199, 413, 129, 99);
        const pulleyButton = this.addZone(4245, 115, 91, 110);
        const switchButton = this.addZone(4309, 567, 65, 98);
        const switchButton2 = this.addZone(4309, 567, 65, 98);
        const leverButton = this.addZone(4307, 567, 65, 91);
        const ropeButton = this.addZone(4273, 169, 54, 255);
        const panelButton = this.addZone(4065, 508, 225, 189);
        const puffleButton = this.addZone(4786, 500, 181, 326);
        const herbertButton = this.addZone(4691, 290, 273, 494);
        const rookieButton = this.addZone(5393, 351, 194, 176);
        const lightButton1 = this.addZone(4414, 106, 117, 117);
        const lightButton2 = this.addZone(5158, 70, 126, 126);
        const lightButton3 = this.addZone(5339, 125, 117, 117);

        // Creating animations starts here
        this.createAnimation("gearPanel/0002", 173, 0);
        this.createAnimation("trapGear/0002", 32, 0);
        this.createAnimation("trapGear/0003", 38, 0);
        this.createAnimation("trapWire/0002", 21, 0);
        this.createAnimation("trapWire/0003", 21, 0);
        this.createSequence("jetPackGuy", 1, 11);
        this.createAnimation("endScene/0001", 10);
        this.createPoses("endScene", 76, [2, 5, 10, 17, 18, 19, 20, 21, 22, 50, 53, 55, 57, 59, 61]);
        this.createLoopWithIntro("endScene/0007", 3, 76);
        this.createLoopWithIntro("endScene/0024", 10, 76);
        this.createPoses("endScene", 76, [31, 32, 35, 43, 45, 46, 47, 49, 51], 59);
        this.createLoopWithIntro("endScene/0003", 20, 260);
        this.createAnimation("endScene/0009", 60);
        this.createLoopWithIntro("endScene/0012", 7, 17);
        this.createLoopWithIntro("endScene/0013", 3, 83);
        this.createLoopWithIntro("endScene/0015", 30, 106);
        this.createLoopWithIntro("endScene/0016", 20, 77);
        this.createPoses("endScene", 203, [27, 29, 33, 40, 42, 44], 59);
        this.createLoopWithIntro("endScene/0028", 59, 75);
        this.createPoses("endScene", 107, [34, 54, 58, 60, 62], 59);
        this.createPoses("endScene", 83, [36, 37, 38, 39, 41], 59);
        this.createFilm("endScene", 4, 118);
        this.createFilm("endScene", 6, 73);
        this.createFilm("endScene", 8, 169);
        this.createFilm("endScene", 11, 232);
        this.createFilm("endScene", 14, 272);
        this.createFilm("endScene", 23, 123);
        this.createFilm("endScene", 25, 76);
        this.createFilm("endScene", 26, 140);
        this.createFilm("endScene", 30, 110);
        this.createFilm("endScene", 48, 174);
        this.createFilm("endScene", 52, 107);
        this.createFilm("endScene", 56, 107);
        // Creating animations ends here

        endScene.labels = {
            start: 1, start1: 2, rope: 3, switch: 4, gearBroken: 5, lift: 6, setUp: 7, herbertStart: 8,
            herbertLaughPuffle: 9, herbertLaughPuffle2: 10, cageDrop: 11, herbertCageOff: 12, herbertLaughingNoCage: 13,
            magnetBreakWall: 14, herbertPullPuffle: 15, jetPackGuySpeaks: 16, waitingForOrders: 17,
            jetPackGuyTalkingHerbPulling: 18, jetPackGuyTurnAround: 19, placeJetPack: 20, rookieTalkingHerbPulling: 21,
            moveTheLights: 22, cageMagnet: 23, rookieSuccess: 24, cageJetPack: 25, walk: 26, release: 27, response1: 28,
            youThink: 29, gEnter: 30, codeName: 31, gHerbert: 32, iChoose: 33, response2: 34, weHave: 35, opt1: 36,
            opt2: 37, opt3: 38, opt4: 39, iLike: 40, joke: 41, iSee: 42, looking: 43, demand: 44, sure: 45, no: 46,
            niceTry: 47, tapTap: 48, pleaseReport: 49, rookieOk: 50, weHad: 51, leave: 52, wellThat: 53, response3: 54,
            indeed: 55, gWalk: 56, whatsThis: 57, response4: 58, brilliant: 59, response5: 60, seeds: 61, end: 62
        };
        this.followFrames(endScene, endScenePart2, endScenePart3, endScenePart4, endScenePart5, endScenePart6, endScenePart7, endScenePart8, endScenePart9, endScenePart10, endScenePart11, endScenePart12, endScenePart13, endScenePart14, endScenePart15, endScenePart16, endScenePart17, endScenePart18, endScenePart19, endScenePart20, endScenePart21, endScenePart22, endScenePart23, endScenePart24, endScenePart25, endScenePart26, endScenePart27, endScenePart28, endScenePart29, endScenePart30);
        gearPanel.labels = { closed: 1, open: 2, gears: 3 };
        trapGear.labels = { start: 1, ropeCut: 2, wireCut: 3 };
        trapWire.labels = { start: 1, ropeCut: 2, wireCut: 3 };
        this.characters = { endScene: endScene };
        this.endScene = endScene;
        this.gearPanel = gearPanel;
        this.jetPackGuy = jetPackGuy;
        this.trapGear = trapGear;
        this.trapWire = trapWire;
        this.lights = [light1, light2, light3];
        this.lightButtons = [lightButton1, lightButton2, lightButton3];
        this.showOnFrames(endScene, cageButton, 2, 3);
        this.showOnFrames(endScene, cageButton2, 20, 22);
        this.showOnFrames(endScene, stringButton, 2, 7);
        this.showOnFrames(endScene, stringButton2, 9, 10);
        this.showOnFrames(endScene, spoolButton, 2);
        this.showOnFrames(endScene, pulleyButton, 2);
        this.showOnFrames(endScene, switchButton, 2, 3);
        this.showOnFrames(endScene, switchButton2, 7, 8);
        this.showOnFrames(endScene, leverButton, 9, 10);
        this.showOnFrames(endScene, ropeButton, 9, 10);
        this.showOnFrames(endScene, gearPanel, 4, 6);
        this.showOnFrames(endScene, panelButton, 4, 6);
        this.showOnFrames(endScene, puffleButton, 7, 8);
        this.showOnFrames(endScene, herbertButton, 9, 10);
        this.showOnFrames(endScene, rookieButton, 22);
        this.showOnFrames(endScene, trapGear, 9, 12);
        this.showOnFrames(endScene, trapWire, 9, 11);
        this.showOnFrames(endScene, seeds, 49, 56);
        for(const light of this.lights) {
            this.showOnFrames(endScene, light, 2, 62);
        }

        light1.setDisplayOrigin(63, 22).setPosition(4454, 94).setAngle(-18);
        light2.setDisplayOrigin(267, 22).setPosition(5222, 69).setAngle(43.9);
        light3.setDisplayOrigin(450, 28).setPosition(5419, 118).setAngle(43.8);

        this.showOnFrames(endScene, jetPackGuy, 19, 22);
        this.lightButtons.forEach((button) => this.showOnFrames(endScene, button, 22));
        for(const [pose, sound, ...ticks] of POSE_SOUNDS) {
            this.soundOnPose(endScene, pose, sound, ...ticks);
        }

        this.soundOnPose(gearPanel, "open", "boltDrop", 38, 73, 103, 139);
        this.soundOnPose(gearPanel, "open", "panelFall", 168);
        this.soundOnPose(trapGear, "ropeCut", "ropeSnap", 4);
        this.soundOnPose(trapGear, "wireCut", "ropeSnap", 4);
        this.soundOnPose(trapWire, "wireCut", "ropeSnap", 8);
        this.onPoseEnd(endScene, "switch", 73, () => {
            this.state.gearNeedFix = true;
        });

        this.onPoseEnd(endScene, "switch", 93, () => this.showMessage("nightClub", "message42"));
        this.onPoseEnd(endScene, "switch", 118, () => {
            this.game.lockControls(false);
            this.goto(endScene, "gearBroken");
        });

        this.onPoseEnd(endScene, "lift", 73, () => {
            this.state.trapSet = true;
            this.game.lockControls(false);
            this.goto(endScene, "setUp");
        });

        this.onLoopFrame(gearPanel, 2, 173, () => {
            this.game.lockControls(false);
            this.goto(gearPanel, 3);
        });

        this.onPoseEnd(endScene, "herbertStart", 95, () => this.startDialog("endScene", 1));
        this.onPoseEnd(endScene, "cageDrop", 158, () => this.startDialog("endScene", 2));
        this.onPoseEnd(endScene, "magnetBreakWall", 197, () => this.startDialog("endScene", 3));
        this.onPoseEnd(endScene, "herbertPullPuffle", 4, () => this.startDialog("endScene", 4));
        this.onPoseEnd(endScene, "cageMagnet", 48, () => this.startDialog("endScene", 7));
        this.onPoseEnd(endScene, "cageJetPack", 47, () => this.startDialog("endScene", 8));
        this.onPoseEnd(endScene, "walk", 2, () => this.scrollTo(-2115));
        this.onPoseEnd(endScene, "walk", 65, () => this.startDialog("endScene", 9));
        this.onPoseEnd(endScene, "gEnter", 35, () => this.startDialog("endScene", 10));
        this.onPoseEnd(endScene, "tapTap", 127, () => this.startDialog("endScene", 12));
        this.onPoseEnd(endScene, "leave", 36, () => this.startDialog("endScene", 13));
        this.onPoseEnd(endScene, "gWalk", 11, () => {
            seeds.visible = false;
        });

        this.onPoseEnd(endScene, "gWalk", 48, () => this.startDialog("endScene", 15));

        // Setting all interactives sprites starts here
        this.makeClickable(jetPackGuy);
        // Setting all interactives sprites ends here

        // All interactive events start here
        stringButton.on("pointerup", () => this.showHeldMessage({ [ITEMS.scissors]: "message31", [ITEMS.nothing]: "message30" }));
        spoolButton.on("pointerup", () => {
            this.useItem(ITEMS.rope, () => {
                this.showMessage("nightClub", "message41");
                this.hangRope();
            }, () => this.showMessage("nightClub", "message33"));
        });

        pulleyButton.on("pointerup", () => {
            this.useItem(ITEMS.rope, () => this.hangRope(), () => this.showMessage("nightClub", "message34"));
        });

        cageButton.on("pointerup", () => this.tieCage());
        switchButton.on("pointerup", () => this.pullSwitch());
        switchButton2.on("pointerup", () => this.showMessage("nightClub", "message40"));
        panelButton.on("pointerup", () => this.useGearPanel());
        puffleButton.on("pointerup", () => this.showMessage("nightClub", "message39"));
        herbertButton.on("pointerup", () => this.showMessage("nightClub", "message43"));
        stringButton2.on("pointerup", () => {
            this.useItem(ITEMS.scissors, () => this.dropCage(3, 3), () => this.showMessage("nightClub", "message32"));
        });

        ropeButton.on("pointerup", () => {
            this.useItem(ITEMS.scissors, () => this.dropCage(2, 2), () => this.showMessage("nightClub", "message37"));
        });

        leverButton.on("pointerup", () => {
            if(this.emptyHanded) {
                this.dropCage(3, 2);
                return;
            }

            this.showMessage("misc", "message8");
        });

        cageButton2.on("pointerdown", () => {
            this.useItem(ITEMS.jetPack, () => this.launchCage(), () => this.showMessage("nightClub", "message44"));
        });

        rookieButton.on("pointerup", () => this.startDialog("endScene", 19));
        jetPackGuy.on("pointerover", () => this.lookAtJetPack());
        jetPackGuy.on("pointerout", () => this.showJetPackGuy());
        jetPackGuy.on("pointerup", () => this.takeJetPack());
        this.lightButtons.forEach((button, idx) => button.on("pointerdown", () => this.grabLight(idx)));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("town", -600));
        this.exitButton(loungeButton, "up", () => this.showMessage("nightClub", "message3"));
        speakerDoorButton.on("pointerover", () => this.goto(speakerDoor, 2));
        speakerDoorButton.on("pointerout", () => this.goto(speakerDoor, 1));
        this.exitButton(speakerDoorButton, "up", () => this.showMessage("nightClub", "message2"));
        postersButton.on("pointerup", () => this.showMessage("nightClub", "message4"));
        curtainsButton.on("pointerup", () => this.showMessage("nightClub", "message5"));
        djBoothButton.on("pointerup", () => this.showMessage("nightClub", "message6"));
        // All interactive events end here

        this.goto(gearPanel, this.state.gearOpen ? 3 : 1);
        this.showJetPackGuy();
    }

    enter() {
        super.enter();
        this.playSound("danceMusic", 999);
        const { state, endScene } = this;
        if(state.seenKlutzy && state.trapSet && !state.herbHasPuffle) {
            state.herbHasPuffle = true;
            this.startScene("herbertStart", TRAP_X);

            return;
        }

        if(state.liftCage && !state.herbHasPuffle) {
            state.liftCage = false;
            this.startScene("lift", TRAP_X);

            return;
        }

        this.goto(endScene, this.trapPose());
    }

    trapPose() {
        const { trapHerb, herbHasPuffle, gearFixed, gearNeedFix, ropeSet, haveMission } = this.state;
        const poses = [
            [trapHerb, "moveTheLights"],
            [herbHasPuffle, "herbertLaughPuffle"],
            [gearFixed, "setUp"],
            [gearNeedFix, "gearBroken"],
            [ropeSet, "rope"],
            [haveMission, "start1"]
        ];
        const found = poses.find(([reached]) => reached);

        return found == null ? "start" : found[1];
    }

    startScene(pose, screenX) {
        this.game.lockControls(true);
        this.scrollTo(screenX);
        this.goto(this.endScene, pose);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        const actions = {
            customActions1: () => this.pullWithMagnet(),
            herbertLaughingNoCage: () => this.game.ringPhone("gPhone", 1),
            jetPackGuySpeaks: () => this.startDialog("endScene", 18),
            moveTheLights: () => this.showSpotlights(),
            end: () => this.game.goToRoom("conclusion")
        };
        actions[frame]?.();
    }

    showHeldMessage(messages) {
        const message = messages[this.game.heldItem];
        this.showMessage(message == null ? "misc" : "nightClub", message ?? "message8");
    }

    hangRope() {
        this.state.ropeSet = true;
        this.goto(this.endScene, "rope");
    }

    tieCage() {
        if(!this.holding(ITEMS.rope)) {
            this.showMessage("nightClub", "message38");
            return;
        }

        this.game.heldItem = ITEMS.nothing;
        this.hangRope();
    }

    pullSwitch() {
        if(this.state.ropeSet) {
            this.state.gearNeedFix = true;
            this.startScene("switch", TRAP_X);

            return;
        }

        this.showHeldMessage({ [ITEMS.nothing]: "message35" });
    }

    useGearPanel() {
        const { state } = this;
        if(state.gearOpen) {
            this.openGearbox();
            return;
        }

        this.useItem(ITEMS.wrench, () => {
            state.gearOpen = true;
            this.game.lockControls(true);
            this.scrollTo(TRAP_X);
            this.goto(this.gearPanel, 2);
        }, () => this.showMessage("nightClub", "message36"));
    }

    openGearbox() {
        if(this.emptyHanded) {
            this.game.goToRoom("gearbox");
            return;
        }

        this.showMessage("misc", "message8");
    }

    dropCage(gear, wire) {
        this.goto(this.trapGear, gear);
        this.goto(this.trapWire, wire);
        this.startScene("cageDrop", TRAP_X);
    }

    pullWithMagnet() {
        this.state.magnetThroughWall = true;
        this.startScene("magnetBreakWall", CAGE_X);
    }

    showSpotlights() {
        this.state.trapHerb = true;
        this.game.lockControls(false);
    }

    launchCage() {
        this.startScene("cageJetPack", CAGE_X);
    }

    showJetPackGuy() {
        this.goto(this.jetPackGuy, 1);
    }

    lookAtJetPack() {
        if(!this.state.haveJetPack) {
            this.play(this.jetPackGuy, 1);
        }
    }

    takeJetPack() {
        if(this.state.haveJetPack) {
            this.startDialog("endScene", 20);
            return;
        }

        if(this.emptyHanded) {
            this.takeItem(ITEMS.jetPack, "haveJetPack");
            this.showJetPackGuy();
        }
    }

    grabLight(idx) {
        if(this.emptyHanded) {
            this.turningLight = this.lights[idx];
            return;
        }

        this.showMessage("misc", "message8");
    }

    tick(pointer) {
        super.tick(pointer);
        const { turningLight, scene } = this;
        if(turningLight == null) {
            return;
        }

        if(!pointer.isDown) {
            this.turningLight = null;
            return;
        }

        const angle = (turningLight.x - this.container.getLocalPoint(pointer.x, pointer.y).x) / LIGHT_TURN;
        if(Math.abs(angle) < 45) {
            turningLight.setAngle(angle);
        }

        const allOnCage = LIGHT_GOALS.every(({ min, max }, light) => this.lights[light].angle > min && this.lights[light].angle < max);
        if(allOnCage) {
            this.turningLight = null;
            this.game.lockControls(true);
            this.scrollTo(CAGE_X);
            scene.time.delayedCall(200, () => this.goto(this.endScene, "cageMagnet"));
        }
    }
}
