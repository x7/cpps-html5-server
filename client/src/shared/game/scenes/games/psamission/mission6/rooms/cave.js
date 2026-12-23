import { currentFrame, frameNumber } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

const CAGE_UP = -1591;
const CAGE_LANDING = [-1517, -1400, -1238, -1033, -783, -489, -151, -147, -143, -149, -155, -152, -149, -150, -151];
const CHART_PAGES = [13, 14, 18, 19, 21, 22, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 42, 43, 44, 45, 46, 47, 48, 51, 52, 53, 56, 57, 58];
const NEXT_LINES = { boasting: 2, chapter1: 5, chapter2: 7, chapter3: 9, chapter4: 12 };

export class CaveRoom extends MissionRoom {
    static extraLayers({ bearGone }) {
        return [bearGone ? "cavedoor" : "cavebear"];
    }

    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = {
            bear: [
                { frame: 1, x: 4448, y: 323 },
                { frame: 3, x: 4320, y: 363 },
                { frame: 4, x: 4210, y: 352 },
                { frame: 12, x: 3633, y: 361 }
            ]
        };

        // caveBackground
        this.add.image(0, -19, "caveBackground");
        this.add.image(4000, -19, "caveBackgroundPart2");

        // cannon
        const cannon = this.add.sprite(1915, 472, "cannon/0001");

        const cannonButton = this.addHitArea(1916, 472, "cannonButtonHit");

        // toolPile
        this.add.image(2622, 440, "toolPile");

        // spring
        const spring = this.add.sprite(2737, 536, "spring/0001");

        const springButton = this.addHitArea(2732, 568, "springButtonHit");

        // caveWall
        this.add.image(0, -26, "caveWall");
        this.add.image(4000, -26, "caveWallPart2");

        const generatorButton = this.addHitArea(2766, 445, "generatorButtonHit");
        const malletButton = this.addHitArea(2492, 313, "malletButtonHit");
        const telephoneButton = this.addHitArea(1779, 434, "telephoneButtonHit");
        const wheelButton = this.addHitArea(1661, 422, "wheelButtonHit");
        const bedButton = this.addHitArea(1303, 461, "bedButtonHit");
        const sawBladeButton = this.addHitArea(2940, 479, "sawBladeButtonHit");
        const islandMapButton = this.addHitArea(1429, 135, "islandMapButtonHit");

        // liftBack
        this.add.image(4698, 173, "liftBack");

        // liftWheel
        const liftWheel = this.add.sprite(4676, -26, "liftWheel/0001");
        const liftWheelPart2 = this.add.sprite(4676, -26, "liftWheelPart2/0001");

        // liftWheelPart3
        const liftWheelPart3 = this.add.sprite(4676, -26, "liftWheelPart3/0001");

        // liftWheelPart4
        const liftWheelPart4 = this.add.sprite(4676, -26, "liftWheelPart4/0001");

        // drain
        this.add.image(5784, 522, "drain");

        // water
        const water = this.add.sprite(4884, -124, "water/0001");
        const waterPart2 = this.add.sprite(4884, -124, "waterPart2/0001");

        // waterPart3
        const waterPart3 = this.add.sprite(4884, -124, "waterPart3/0001");

        // waterPart4
        const waterPart4 = this.add.sprite(4884, -124, "waterPart4/0001");

        // gutter
        this.add.image(4912, 529, "gutter");

        // gate
        const gate = this.add.sprite(4912, 13, "gate/0001");
        const gatePart2 = this.add.sprite(4912, 13, "gatePart2/0001");

        // gatePart3
        const gatePart3 = this.add.sprite(4912, 13, "gatePart3/0001");

        // gatePart4
        const gatePart4 = this.add.sprite(4912, 13, "gatePart4/0001");

        const gateButton = this.addHitArea(5305, 251, "gateButtonHit");
        const openGateButton = this.addHitArea(5500, 430, "openGateButtonHit");

        // flipper
        const flipper = this.add.sprite(5450, 117, "flipper/0001");
        const flipperPart2 = this.add.sprite(5450, 117, "flipperPart2/0001");

        // flipperPart3
        const flipperPart3 = this.add.sprite(5450, 117, "flipperPart3/0001");

        // flipperPart4
        const flipperPart4 = this.add.sprite(5450, 117, "flipperPart4/0001");

        const flipperButton = this.addHitArea(5618, 234, "flipperButtonHit");

        // pipe
        this.add.image(5736, 40, "pipe");

        // lever
        const lever = this.add.sprite(5696, 2, "lever/0001");
        const leverPart2 = this.add.sprite(5696, 2, "leverPart2/0001");

        // leverPart3
        const leverPart3 = this.add.sprite(5696, 2, "leverPart3/0001");

        // leverPart4
        const leverPart4 = this.add.sprite(5696, 2, "leverPart4/0001");

        const leverButton = this.addHitArea(6010, 294, "leverButtonHit");
        const pulledLeverButton = this.addHitArea(5996, 362, "pulledLeverButtonHit");

        // icicles
        this.add.image(4738, -24, "icicles");

        // closedDoor
        const closedDoor = this.add.image(0, -333, "closedDoor");

        const doorButton = this.addHitArea(598, 184, "doorButtonHit");
        const blockedDoorButton = this.addHitArea(598, 184, "blockedDoorButtonHit");
        const caveExit = this.addHitArea(598, 184, "caveExitHit", false);

        // plans
        const plans = this.add.image(2198, 125, "plans");

        // hotSauce
        const hotSauce = this.add.image(2222, 319, "hotSauce");

        // rope
        const rope = this.add.image(3071, 255, "rope");

        // anchor
        const anchor = this.add.image(3422, 382, "anchor");

        // cavePuffle
        const cavePuffle = this.add.sprite(4086, 271, "cavePuffle/0001/0001");

        // cageBars
        const cageBars = this.add.image(-59, -1591, "cageBars");
        const cageBarsPart2 = this.add.image(3941, -1591, "cageBarsPart2");

        // Creating animations starts here
        this.createLoopWithIntro("water/0002", 31, 37);
        this.createLoopWithIntro("water/0003", 55, 61);
        this.createLoopWithIntro("water/0004", 48, 54);
        this.createLoopWithIntro("water/0005", 176, 182);
        this.createAnimation("water/0006", 13);
        this.createSequence("cannon", 2, 16);
        this.createSequence("spring", 2, 16, { rewind: true });
        this.createSequence("liftWheel", 2, 150, { rewind: true });
        this.createSequence("gate", 2, 108);
        this.createSequence("gate", 109, 260);
        this.createSequence("gate", 185, 260);
        this.createSequence("lever", 2, 225);
        this.createAnimation("flipper/0002", 175, 0);
        this.createAnimation("flipper/0003", 175, 0);
        this.createAnimation("cavePuffle/0001", 75);
        this.createAnimation("cavePuffle/0004", 130, 0);
        this.createAnimation("cavePuffle/0005", 75);
        this.createAnimation("cavePuffle/0006", 75);
        // Creating animations ends here

        cavePuffle.labels = { stay: 1, eating: 4, hopLeft: 5, hopRight: 6 };
        this.cage = [cageBars, cageBarsPart2];
        this.cavePuffle = cavePuffle;
        this.closedDoor = closedDoor;
        this.doorButtons = [doorButton, blockedDoorButton, caveExit];
        this.liftWheel = liftWheel;
        this.water = water;
        this.gate = gate;
        this.flipper = flipper;
        this.flipperParts = [flipper, flipperPart2, flipperPart3, flipperPart4];
        this.lever = lever;
        this.followFrames(liftWheel, liftWheelPart2, liftWheelPart3, liftWheelPart4);
        this.followFrames(water, waterPart2, waterPart3, waterPart4);
        this.followFrames(gate, gatePart2, gatePart3, gatePart4);
        this.followFrames(flipper, flipperPart2, flipperPart3, flipperPart4);
        this.followFrames(lever, leverPart2, leverPart3, leverPart4);
        this.showOnFrames(gate, gateButton, 1);
        this.showOnFrames(gate, openGateButton, 261);
        this.showOnFrames(flipper, flipperButton, 1);
        this.showOnFrames(lever, leverButton, 1);
        this.showOnFrames(lever, pulledLeverButton, 226);
        this.addMachineSounds();

        // Setting all interactives sprites starts here
        this.makeClickable(cavePuffle);
        this.makeClickable(plans);
        this.makeClickable(hotSauce);
        this.makeClickable(rope);
        this.makeClickable(anchor);
        // Setting all interactives sprites ends here

        // All interactive events start here
        cannonButton.on("pointerup", () => this.reach(() => this.tryToy(cannon)));
        springButton.on("pointerup", () => this.reach(() => this.tryToy(spring)));
        bedButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message2")));
        wheelButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message3")));
        telephoneButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message4")));
        malletButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message5")));
        generatorButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message6")));
        sawBladeButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message7")));
        islandMapButton.on("pointerup", () => this.reach(() => this.showMessage("cave", "message11")));
        hotSauce.on("pointerup", () => this.reach(() => this.takeItem(ITEMS.hotSauce, "haveSauce", hotSauce)));
        rope.on("pointerup", () => this.reach(() => this.takeItem(ITEMS.rope, "haveRope", rope)));
        anchor.on("pointerup", () => this.reach(() => this.takeItem(ITEMS.anchor, "haveAnchor", anchor)));

        plans.on("pointerup", () => this.reach(() => {
            this.takeItem(ITEMS.plans, "havePlans", plans);
            if(this.state.havePlans) {
                this.showMessage("cave", "message9");
            }
        }));

        cavePuffle.on("pointerup", () => {
            this.heldAction("misc", {
                [ITEMS.berry]: () => this.feedCavePuffle(),
                [ITEMS.nothing]: () => this.showMessage("cave", "message17")
            }, "message8");
        });

        gateButton.on("pointerup", () => this.throwBerry(() => this.pushGate()));
        flipperButton.on("pointerup", () => this.throwBerry(() => this.turnFlipper()));
        leverButton.on("pointerup", () => this.throwBerry(() => this.pullLever()));
        openGateButton.on("pointerup", () => this.showMessage("cave", "message8"));
        pulledLeverButton.on("pointerup", () => this.showMessage("cave", "message8"));

        this.exitButton(doorButton, "up", () => this.openDoor());
        this.exitButton(blockedDoorButton, "up", () => this.touchSnow());
        this.exitButton(caveExit, "up", () => this.game.goToRoom("outsidecave", -530));
        // All interactive events end here

        const { havePlans, haveSauce, haveRope, haveAnchor, bearGone, cageLifted } = this.state;
        plans.visible = !havePlans;
        hotSauce.visible = !haveSauce;
        rope.visible = !haveRope;
        anchor.visible = !haveAnchor;
        cavePuffle.visible = false;
        this.game.shell.missionLayer.showPuffle(false);
        this.showDoorButton();
        if(!bearGone) {
            this.addBear();
        }

        if(cageLifted) {
            this.showObjects(this.cage, false);
            this.goto(water, 6);
            this.goto(gate, 261);
            this.goto(flipper, 4);
            this.goto(lever, 226);
            this.addDoor();
        }
    }

    enter() {
        super.enter();
        this.dripTick = 1;
        this.playSound("caveStream", 999);
        if(this.state.cageLifted) {
            return;
        }

        this.game.lockControls(true);
        this.cageTick = 0;
        this.play(this.fallingPhone, 1);
        this.goto(this.puffleScare, 1);
        this.puffleScare.once("animationcomplete", () => this.startHerbertTalk());
    }

    addMachineSounds() {
        const { liftWheel, water, gate, flipper, lever, cavePuffle } = this;
        this.onFrame(liftWheel, 2, () => {
            this.liftTick = 0;
            this.playSound("wheelTurn", 5);
        });

        this.onFrame(liftWheel, 3, () => {
            this.playSound("wheelChain", 20);
            this.playSound("wheelCreak");
        });
        this.onLoopFrame(water, 2, 8, () => this.playSound("waterSplash"));
        this.onLoopFrame(water, 2, 23, () => this.playSound("waterThump"));
        this.onLoopFrame(water, 3, 8, () => this.playSound("waterSplash"));
        this.onLoopFrame(water, 3, 23, () => this.playSound("waterSplash"));
        this.onLoopFrame(water, 5, 18, () => this.play(liftWheel, 2));
        this.soundOnFrames(gate, "puffleHop", 2);
        this.soundOnFrames(gate, "puffleChew", 12);
        this.soundOnFrames(gate, "waterThump", 57);
        this.soundOnFrames(gate, "gateOpen", 64, 198);
        this.onFrame(gate, 60, () => this.pourWater(5));
        this.onFrame(gate, 195, () => this.pourWater(6));
        for(const pose of [2, 3]) {
            this.onLoopFrame(flipper, pose, 2, () => this.playSound("puffleHop"));
            this.onLoopFrame(flipper, pose, 8, () => this.playSound("puffleChew"));
            this.onLoopFrame(flipper, pose, 57, () => this.playSound("gulp"));
            this.onLoopFrame(flipper, pose, 60, () => this.playSound("waterThump"));
        }

        this.onLoopFrame(flipper, 2, 55, () => this.goto(water, 4));
        this.soundOnFrames(lever, "puffleHop", 2);
        this.soundOnFrames(lever, "puffleChew", 8);
        this.soundOnFrames(lever, "gulp", 58);
        this.onFrame(lever, 113, () => {
            this.playSound("wheelChain");
            this.showWater(this.flipped ? 3 : 2);
        });

        this.onLoopFrame(cavePuffle, 4, 2, () => this.playSound("puffleHop"));
        this.onLoopFrame(cavePuffle, 4, 12, () => this.playSound("puffleChew"));
        this.onLoopFrame(cavePuffle, 4, 63, () => this.playSound("gulp"));
    }

    addBear() {
        // chartBoard
        const chartBoard = this.add.image(3769, 245, "chartBoard");

        // flipChart
        const flipChart = this.add.sprite(3820, 294, "flipChart/0001");

        // herbert
        const herbert = this.add.sprite(3298, 109, "herbert/0002/0001");
        const herbertPart2 = this.add.sprite(3298, 109, "herbertPart2/0002/0001");

        // herbertPart3
        const herbertPart3 = this.add.sprite(3298, 109, "herbertPart3/0002/0001");

        // herbertPart4
        const herbertPart4 = this.add.sprite(3298, 109, "herbertPart4/0002/0001");

        // puffleScare
        const puffleScare = this.add.sprite(3922, 411, "puffleScare/0001/0001");

        // fallingPhone
        const fallingPhone = this.add.sprite(3556, 574, "fallingPhone/0001");

        // herbertCrash
        const herbertCrash = this.add.sprite(2569, 312, "herbertCrash/0001");

        // crabMachine
        const crabMachine = this.add.sprite(2423, 329, "crabMachine/0001");

        // chartBreaking
        const chartBreaking = this.add.sprite(3520, 222, "chartBreaking/0001");

        // Creating animations starts here
        for(const pose of [6, 8, 20, 33, 37, 50, 59]) {
            this.createAnimation(`herbert/${frameNumber(pose)}`, 55);
        }

        for(const pose of [7, 9, 40, 41, 55]) {
            this.createAnimation(`herbert/${frameNumber(pose)}`, 76);
        }

        for(const pose of [16, 17, 24, 25, 38, 39, 49, 60, 61]) {
            this.createAnimation(`herbert/${frameNumber(pose)}`, 18);
        }

        for(const pose of CHART_PAGES) {
            const frame = `herbert/${frameNumber(pose)}`;
            this.createLoopWithIntro(frame, 17, herbert.texture.has(`${frame}/0093`) ? 93 : 35);
        }

        this.createLoopWithIntro("herbert/0002", 13, 89);
        this.createLoopWithIntro("herbert/0003", 19, 325);
        this.createLoopWithIntro("herbert/0004", 32, 158);
        this.createLoopWithIntro("herbert/0005", 21, 39);
        this.createAnimation("herbert/0010", 19, 0);
        this.createAnimation("herbert/0011", 16, 0);
        this.createLoopWithIntro("herbert/0012", 42, 60);
        this.createAnimation("herbert/0023", 51);
        this.createAnimation("herbert/0062", 51);
        this.createAnimation("herbert/0063", 24, 0);
        this.createSequence("herbertCrash", 1, 166);
        this.createSequence("fallingPhone", 1, 28);
        this.createAnimation("puffleScare/0001", 107, 0);
        this.createAnimation("puffleScare/0002", 131, 0);
        // Creating animations ends here

        herbert.labels = {
            laughing: 2, lookingBack: 3, callingKlutzy: 4, holdingKlutzy: 5, default1: 6, talking: 7, default2: 8, boasting: 9,
            fetchingChart: 10, showingChart: 11, titlePage: 12, northPage: 13, southPage: 14, default3: 15, pointingAtSelf: 16,
            chapter1: 17, igloosPage: 18, ideaPage: 19, default4: 20, beachPage: 21, leavingPage: 22, default5: 23, pointingAtChart: 24,
            chapter2: 25, cardsPage: 26, boredPage: 27, sleepingPage: 28, lookoutPage: 29, islandPage: 30, rowingPage: 31,
            mountainPage: 32, default6: 33, slippingPage: 34, tippingPage: 35, drowningPage: 36, default7: 37, angry: 38, sulking: 39,
            chapter3: 40, remembering: 41, rescuePage: 42, driftingPage: 43, strandedPage: 44, walkingPage: 45, penguinsPage: 46,
            noisePage: 47, warningPage: 48, planning: 49, default8: 50, machinePage: 51, lodgePage: 52, bonfirePage: 53, default9: 54,
            annoyed: 55, relaxingPage: 56, dancingPage: 57, endPage: 58, default10: 59, farewell: 60, gloating: 61, chapter4: 62, leaving: 63
        };
        this.characters = { bear: herbert };
        this.flipChart = flipChart;
        this.chartParts = [chartBoard, flipChart];
        this.herbertCrash = herbertCrash;
        this.fallingPhone = fallingPhone;
        this.puffleScare = puffleScare;
        this.herbertParts = [herbert, herbertPart2, herbertPart3, herbertPart4];
        this.hitParts = [herbertCrash, crabMachine, chartBreaking];
        this.followFrames(...this.herbertParts);
        this.followFrames(...this.hitParts);
        this.showObjects([...this.chartParts, ...this.herbertParts, ...this.hitParts], false);
        this.liftToTop([this.cavePuffle, ...this.cage, fallingPhone]);
        this.onLoopFrame(herbert, 2, 4, () => this.playSound("herbertLaugh"));
        this.onLoopFrame(herbert, 3, 19, () => this.playSound("crabClack"));
        this.onLoopFrame(herbert, 5, 17, () => this.playSound("klutzyWave"));
        this.onLoopFrame(herbert, 11, 2, () => this.playSound("crabClack"));
        this.onLoopFrame(herbert, 11, 11, () => this.playSound("chartSet"));
        this.onLoopFrame(puffleScare, 1, 88, () => this.playSound("puffleChew"));
        this.onLoopFrame(puffleScare, 1, 101, () => this.playSound("klutzyWave"));
        for(const frame of [2, 104]) {
            this.onFrame(herbertCrash, frame, () => {
                this.playSound("machineFall");
                this.playSound("machineCrash");
            });
        }

        this.soundOnFrames(herbertCrash, "chartBreak", 41);
        this.soundOnFrames(herbertCrash, "crabClack", 100);
    }

    addDoor() {
        const door = this.add.sprite(0, -333, "door/0001");
        const doorParts = [
            this.add.sprite(0, -333, "doorPart2/0001"),
            this.add.sprite(0, -333, "doorPart3/0001"),
            this.add.sprite(0, -333, "doorPart4/0001")
        ];

        // Creating animations starts here
        this.createSequence("door", 2, 75);
        this.createSequence("door", 76, 497);
        // Creating animations ends here

        this.followFrames(door, ...doorParts);
        this.soundOnFrames(door, "doorCreak", 3);
        this.soundOnFrames(door, "doorPush", 31);
        this.soundOnFrames(door, "snowFall", 64);
        this.soundOnFrames(door, "snowThud", 67);
        this.soundOnFrames(door, "puffleHop", 77);
        this.soundOnFrames(door, "puffleChew", 88);
        this.soundOnFrames(door, "gulp", 116);
        this.soundOnFrames(door, "puffleFlame", 217);
        this.soundOnFrames(door, "fireBlast", 222, 278, 313, 347, 382, 417, 452);
        this.soundOnFrames(door, "steam", 394);
        this.onFrame(door, 496, () => this.showMessage("cave", "message14"));

        this.door = door;
        this.closedDoor.visible = false;
        this.goto(door, this.state.caveMelted ? 497 : 1);
        this.liftToTop([...this.doorButtons, this.cavePuffle, ...this.cage]);
    }

    liftToTop(objects) {
        for(const object of objects) {
            this.container.bringToTop(object);
        }
    }

    showDoorButton() {
        const { doorBlocked, caveMelted } = this.state;
        const [doorButton, blockedDoorButton, caveExit] = this.doorButtons;
        doorButton.visible = !doorBlocked;
        blockedDoorButton.visible = doorBlocked && !caveMelted;
        caveExit.visible = caveMelted;
    }

    tick() {
        this.tickDrips();
        this.tickCage();
        this.tickLift();
        this.tickPage();
        this.movePuffle();
    }

    tickDrips() {
        const drips = { 40: "drip1", 122: "drip2", 203: "drip3" };
        this.dripTick++;
        if(drips[this.dripTick] != null) {
            this.playSound(drips[this.dripTick]);
        }

        if([85, 155, 214].includes(this.dripTick)) {
            this.dripTick = Math.floor(Math.random() * 240) + 1;
        }
    }

    tickCage() {
        if(this.cageTick == null) {
            return;
        }

        this.cageTick++;
        this.moveCage(CAGE_LANDING[this.cageTick - 14] ?? CAGE_UP);
        if(this.cageTick === 20) {
            this.game.shell.inventory.losePhone();
        }

        if(this.cageTick === 21) {
            this.playSound("cageLand");
        }

        if(this.cageTick === 28) {
            this.cageTick = null;
        }
    }

    tickLift() {
        if(this.liftTick == null) {
            return;
        }

        this.liftTick++;
        const speed = this.liftTick < 40 ? 6.4 + this.liftTick * 0.32 : 22.85;
        this.moveCage(this.cage[0].y - speed);
        if(this.liftTick === 2) {
            this.playSound("cageLift");
        }

        if(this.liftTick === 82) {
            this.liftTick = null;
            this.state.cageLifted = true;
            this.showObjects(this.cage, false);
        }
    }

    moveCage(y) {
        for(const bars of this.cage) {
            bars.y = Math.round(y);
        }
    }

    tickPage() {
        if(this.pageTick == null) {
            return;
        }

        this.pageTick++;
        if(this.pageTick === 5) {
            this.goto(this.flipChart, CHART_PAGES.indexOf(this.pose) + 2);
        }

        if(this.pageTick === 6) {
            this.playSound("map", 1, 55);
        }

        if(this.pageTick === 18) {
            this.pageTick = null;
            this.game.shell.speech.container.visible = this.game.talk.havingConv;
        }
    }

    movePuffle() {
        const { cavePuffle, game } = this;
        cavePuffle.homeX = 945 - this.screen.x;
        if(currentFrame(cavePuffle) === 4) {
            return;
        }

        const pose = game.rightscroll ? "hopRight" : "hopLeft";
        const target = game.rightscroll || game.leftscroll ? pose : "stay";
        if(currentFrame(cavePuffle) !== cavePuffle.labels[target]) {
            this.goto(cavePuffle, target);
        }
    }

    startHerbertTalk() {
        if(!this.state.bearConStarted) {
            this.state.bearConStarted = true;
            this.startDialogAfter(450, "bear", 1);
        }
    }

    gotoCharacter(name, target) {
        const herbert = this.characters.bear;
        const pose = this.findFrame(herbert, target);
        if(target == null || pose === this.pose) {
            return;
        }

        this.pose = pose;
        this.pageTick = null;
        this.showObjects(this.herbertParts, true);
        this.goto(herbert, pose);
        if(CHART_PAGES.includes(pose)) {
            this.pageTick = 0;
            this.game.shell.speech.container.visible = false;
        }

        if(target === "default10") {
            this.goto(this.flipChart, 31);
        }

        if(NEXT_LINES[target] != null) {
            this.startDialog(name, NEXT_LINES[target]);
        }

        if(target === "fetchingChart") {
            this.fetchChart();
        }

        if(target === "leaving") {
            this.game.lockControls(true);
            herbert.once("animationcomplete", () => this.hitHerbert());
        }
    }

    fetchChart() {
        const herbert = this.characters.bear;
        this.game.lockControls(true);
        herbert.once("animationcomplete", () => {
            this.goto(herbert, "showingChart");
            herbert.once("animationcomplete", () => {
                this.showObjects(this.chartParts, true);
                this.gotoCharacter("bear", "titlePage");
                herbert.once("animationcomplete", () => this.startDialog("bear", 4));
            });
        });
    }

    hitHerbert() {
        this.showObjects([...this.chartParts, ...this.herbertParts], false);
        this.showObjects(this.hitParts, true);
        this.play(this.herbertCrash, 1, () => {
            this.state.bearGone = true;
            this.showObjects(this.hitParts, false);
            this.goto(this.puffleScare, 2);
            this.puffleScare.once("animationcomplete", () => this.leaveWithPuffle());
        });
    }

    leaveWithPuffle() {
        this.puffleScare.visible = false;
        this.cavePuffle.visible = true;
        this.game.lockControls(false);
        this.swapLayers(["cavedoor"], () => {
            for(const part of [...this.chartParts, this.fallingPhone, this.puffleScare, ...this.herbertParts, ...this.hitParts]) {
                part.destroy();
            }

            this.addDoor();
        });
    }

    reach(action) {
        if(!this.state.cageLifted) {
            this.showMessage("cave", "message10");
            return;
        }

        action();
    }

    tryToy(toy) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message7");
            return;
        }

        this.play(toy, 2);
    }

    feedCavePuffle() {
        const { cavePuffle, game } = this;
        game.heldItem = ITEMS.nothing;
        game.lockControls(true);
        this.goto(cavePuffle, "eating");
        cavePuffle.once("animationcomplete", () => {
            game.lockControls(false);
            this.goto(cavePuffle, "stay");
        });
    }

    throwBerry(action) {
        if(!this.holding(ITEMS.berry)) {
            this.showMessage("cave", "message1");
            return;
        }

        this.game.heldItem = ITEMS.nothing;
        this.scrollTo(-2355);
        this.cavePuffle.visible = false;
        this.game.lockControls(true);
        action();
    }

    puffleReturns() {
        this.cavePuffle.visible = true;
        this.game.lockControls(false);
    }

    pullLever() {
        this.play(this.lever, 2, () => {
            this.waterFlowing = true;
            this.puffleReturns();
        });
    }

    turnFlipper() {
        const { flipper } = this;
        this.flipped = true;
        this.showFlipper(true);
        this.goto(flipper, this.waterFlowing ? 2 : 3);
        flipper.once("animationcomplete", () => {
            this.goto(flipper, 4);
            this.puffleReturns();
        });
    }

    pushGate() {
        this.play(this.gate, 2, () => {
            this.play(this.gate, this.waterFlowing ? 109 : 185, () => this.finishGate());
        });
    }

    finishGate() {
        if(!this.waterFlowing || !this.flipped) {
            this.goto(this.gate, 1);
            this.puffleReturns();

            return;
        }

        this.goto(this.gate, 261);
        this.game.shell.missionLayer.joinAgent(948, 268);
        this.game.lockControls(false);
    }

    pourWater(pose) {
        if(this.waterFlowing && this.flipped) {
            this.goto(this.water, pose);
        }
    }

    showWater(pose) {
        this.goto(this.water, pose);
        this.playSound("waterRush");
        this.showFlipper(pose !== 2);
    }

    showFlipper(shown) {
        for(const part of this.flipperParts) {
            part.alpha = shown ? 1 : 0;
        }
    }

    openDoor() {
        if(!this.state.cageLifted) {
            this.showMessage("cave", "message1");
            return;
        }

        if(this.door == null) {
            return;
        }

        this.game.lockControls(true);
        this.play(this.door, 2, () => {
            this.state.doorBlocked = true;
            this.showDoorButton();
            this.game.lockControls(false);
        });
    }

    touchSnow() {
        this.heldAction("misc", {
            [ITEMS.spicyBerry]: () => this.meltSnow(),
            [ITEMS.nothing]: () => this.showMessage("cave", "message12")
        }, "message8");
    }

    meltSnow() {
        const { game } = this;
        game.heldItem = ITEMS.nothing;
        game.shell.missionLayer.showPuffle(false);
        game.lockControls(true);
        this.scrollTo(0);
        this.play(this.door, 76, () => {
            this.state.caveMelted = true;
            this.showDoorButton();
            game.lockControls(false);
        });
    }
}
