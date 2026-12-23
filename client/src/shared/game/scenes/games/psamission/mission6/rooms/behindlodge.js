import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

const PIZZA_LINES = { veggie: 6, meat: 7, candy: 8 };

export class BehindLodgeRoom extends MissionRoom {
    create() {
        this.still = true;
        this.anchors = {
            bearEnd: [
                { frame: 1, x: 916, y: 431 },
                { frame: 6, x: 1406, y: 439 },
                { frame: 11, x: 914, y: 437 },
                { frame: 12, x: 1228, y: 273 }
            ],
            gEnd: [
                { frame: 3, x: 1864, y: 489 },
                { frame: 7, x: 1980, y: 655 },
                { frame: 8, x: 1866, y: 491 },
                { frame: 9, x: 1832, y: 491 },
                { frame: 12, x: 1862, y: 491 },
                { frame: 13, x: 1832, y: 491 }
            ]
        };

        // behindlodgeBackground
        this.add.image(15, 23, "behindlodgeBackground");

        // lodge
        this.add.image(5, 9, "lodge");

        const lodgeDoor = this.addButton("lodgeDoor", [42, 257], [42, 257], [51, 252]);

        // behindLodgeFront
        this.add.image(-11, 15, "behindLodgeFront");

        // chopper
        const chopper = this.addLoop(470, 255, "chopper", 700);

        // chopperOpen
        const chopperOpen = this.add.sprite(470, 255, "chopperOpen/0009/0001");

        // lever
        const lever = this.add.sprite(768, 500, "lever/0001");

        // herbert
        const herbert = this.add.sprite(636, 171, "herbert/0001/0001");
        const herbertPart2 = this.add.sprite(636, 171, "herbertPart2/0001/0001");

        // herbertPart3
        const herbertPart3 = this.add.sprite(636, 171, "herbertPart3/0001/0001");

        // herbertPart4
        const herbertPart4 = this.add.sprite(636, 171, "herbertPart4/0001/0001");

        // meatPizza
        const meatPizza = this.add.sprite(1183, 513, "meatPizza/0001");

        // candyPizza
        const candyPizza = this.add.sprite(1183, 513, "candyPizza/0001");

        // slidingAway
        const slidingAway = this.add.sprite(466, -31, "slidingAway/0013/0001");
        const slidingAwayPart2 = this.add.sprite(466, -31, "slidingAwayPart2/0013/0001");

        // slidingAwayPart3
        const slidingAwayPart3 = this.add.sprite(466, -31, "slidingAwayPart3/0013/0001");

        // slidingAwayPart4
        const slidingAwayPart4 = this.add.sprite(466, -31, "slidingAwayPart4/0013/0001");

        // garyCalling
        const garyCalling = this.add.sprite(2715, 326, "garyCalling/0014/0001");

        // g
        const g = this.add.sprite(1190, -50, "g/0002/0001");
        const gPart2 = this.add.sprite(1190, -50, "gPart2/0002/0001");

        // gPart3
        const gPart3 = this.add.sprite(1190, -50, "gPart3/0002/0001");

        // gPart4
        const gPart4 = this.add.sprite(1190, -50, "gPart4/0002/0001");
        const herbertButton = this.addZone(759, 354, 319, 484);
        const chopperButton = this.addZone(820, 377, 271, 178);
        const leverButton = this.addZone(762, 562, 218, 134);
        const plansButton = this.addZone(1743, 423, 233, 359);

        // Creating animations starts here
        this.createAnimation("chopperOpen/0009", 202);
        this.createSequence("lever", 2, 16);
        this.createAnimation("herbert/0001", 60);
        this.createAnimation("herbert/0002", 8);
        this.createAnimation("herbert/0003", 12);
        this.createAnimation("herbert/0004", 283);
        this.createLoopWithIntro("herbert/0005", 12, 76);
        this.createAnimation("herbert/0008", 34, 0);
        this.createAnimation("herbert/0009", 127, 0);
        this.createAnimation("herbert/0010", 10);
        this.createAnimation("herbert/0011", 12);
        this.createAnimation("herbert/0012", 18);
        this.createAnimation("meatPizza", 8, 0);
        this.createAnimation("candyPizza", 8, 0);
        this.createAnimation("slidingAway/0013", 140, 0);
        this.createAnimation("garyCalling/0014", 50, 0);
        this.createAnimation("garyCalling/0015", 140);
        this.createAnimation("garyCalling/0016", 140);
        this.createAnimation("garyCalling/0017", 140);
        this.createAnimation("garyCalling/0018", 50, 0);
        this.createAnimation("g/0002", 46, 0);
        this.createAnimation("g/0003", 75);
        this.createAnimation("g/0004", 85, 0);
        this.createAnimation("g/0005", 16, 0);
        this.createAnimation("g/0006", 32, 0);
        this.createAnimation("g/0008", 28, 0);
        this.createAnimation("g/0009", 75);
        this.createAnimation("g/0012", 75);
        this.createAnimation("g/0013", 75);
        this.createAnimation("g/0015", 82, 0);
        this.createAnimation("g/0016", 80, 0);
        this.createAnimation("g/0017", 25, 0);
        // Creating animations ends here

        herbert.labels = {
            start: 1, grumbling: 2, default1: 3, smellingPizza: 4, findingPizza: 5, eating: 6, talking: 7,
            complaining: 8, finishedPizza: 9, thinking: 10, fixing: 11, cheering: 12
        };
        garyCalling.labels = { landing: 14, watching: 15, listening: 16, holding: 17, puttingAway: 18 };
        g.labels = {
            arriving: 2, greeting: 3, hearingPhone: 4, answeringPhone: 5, handingPhone: 6, holdingPhone: 7, puttingAwayPhone: 8,
            talking: 9, default1: 10, waiting: 11, askingForPlans: 12, thanking: 13, leavingWithPlans: 15, leaving: 16, fadingOut: 17
        };
        this.characters = { bearEnd: herbert, gEnd: g };
        this.pizzas = { meat: meatPizza, candy: candyPizza };
        this.chopperOpen = chopperOpen;
        this.lever = lever;
        this.garyCalling = garyCalling;
        this.herbertParts = [herbert, herbertPart2, herbertPart3, herbertPart4];
        this.slidingParts = [slidingAway, slidingAwayPart2, slidingAwayPart3, slidingAwayPart4];
        this.gParts = [g, gPart2, gPart3, gPart4];
        this.followFrames(...this.herbertParts);
        this.followFrames(...this.slidingParts);
        this.followFrames(...this.gParts);
        this.showOnFrames(herbert, herbertButton, 1);
        this.showOnFrames(herbert, chopperButton, 6, 8);
        this.showOnFrames(herbert, leverButton, 9);
        this.showOnFrames(herbert, chopper, 1, 8);
        this.showOnFrames(herbert, chopperOpen, 9, 12);
        this.showOnFrames(herbert, lever, 9, 12);
        this.showOnFrames(g, plansButton, 11);
        for(const [pose, frame] of [[1, 12], [1, 24], [1, 36], [1, 48], [1, 60], [3, 12], [11, 12]]) {
            this.onLoopFrame(herbert, pose, frame, () => this.playSound("wrench"));
        }

        this.onLoopFrame(herbert, 9, 2, () => this.playSound("herbertBurp", 3));
        for(const [frame, sound] of [[33, "chopperStart"], [45, "chopperStart"], [57, "chopperStart"], [61, "chopperBump"], [64, "chopperBump"], [72, "chopperSlide"], [90, "chopperAway"]]) {
            this.onLoopFrame(slidingAway, 13, frame, () => this.playSound(sound));
        }

        this.onLoopFrame(g, 2, 5, () => this.playSound("stepSnow1"));
        this.onLoopFrame(g, 2, 11, () => this.playSound("stepSnow2"));
        this.onLoopFrame(g, 2, 35, () => this.startDialog("gEnd", 1));
        this.onLoopFrame(g, 4, 25, () => this.playSound("phone", 1, 70));

        // All interactive events start here
        this.exitButton(lodgeDoor, "up", () => this.game.goToRoom("lodge", -640));
        chopperButton.on("pointerup", () => this.showMessage("behindLodge", "message4"));
        leverButton.on("pointerup", () => this.pullLever());

        herbertButton.on("pointerup", () => {
            this.heldAction("behindLodge", {
                [ITEMS.nothing]: "message1",
                [ITEMS.pizza]: () => this.givePizza(),
                [ITEMS.berry]: "message2",
                [ITEMS.spicyBerry]: "message3"
            }, () => this.showMessage("misc", "message8"));
        });

        plansButton.on("pointerup", () => {
            this.heldAction("gadget", {
                [ITEMS.nothing]: () => this.startDialog("gEnd", 5),
                [ITEMS.plans]: () => this.givePlans()
            }, "message24");
        });
        // All interactive events end here

        this.showObjects([meatPizza, candyPizza, garyCalling, ...this.slidingParts, ...this.gParts], false);
        this.goto(chopperOpen, 9);
        this.goto(herbert, "start");
        this.waitTick = 0;
        if(!this.state.wilderness) {
            this.showObjects(this.herbertParts, false);
            this.showObjects([herbertButton, chopper], false);
        }
    }

    tick() {
        const herbert = this.characters.bearEnd;
        if(!herbert.visible || currentFrame(herbert) !== 1) {
            return;
        }

        this.waitTick++;
        if(this.waitTick === 2) {
            this.state.needPizza = true;
        }

        if(this.waitTick === 20) {
            this.waitTick = Math.floor(Math.random() * 25) + 1;
            return;
        }

        if(this.waitTick === 30) {
            this.startDialog("bearEnd", Math.floor(Math.random() * 4) + 1);
        }
    }

    gotoCharacter(name, target) {
        super.gotoCharacter(name, target);
        const actions = {
            start: () => {
                this.waitTick = 0;
            },
            smellingPizza: () => this.showPizza(),
            findingPizza: () => this.showPizza(),
            eating: () => this.eatPizza(),
            complaining: () => this.afterPose(name, () => this.gotoCharacter(name, "start")),
            finishedPizza: () => this.afterPose(name, () => this.startDialog(name, this.state.leverFlipped ? 10 : 9)),
            slidingAway: () => this.slideAway(),
            hearingPhone: () => this.hearPhone(),
            holdingPhone: () => this.goto(this.garyCalling, "holding"),
            puttingAwayPhone: () => this.putAwayPhone(),
            leavingWithPlans: () => this.leave(),
            leaving: () => this.leave()
        };
        actions[target]?.();
    }

    afterPose(name, callback) {
        this.characters[name].once("animationcomplete", callback);
    }

    givePizza() {
        this.playSound("pop", 1, 60);
        this.state.havePizza = false;
        this.game.heldItem = ITEMS.nothing;
        this.startDialog("bearEnd", 5);
    }

    showPizza() {
        const pizza = this.pizzas[this.state.pizzaType];
        if(pizza == null || pizza.visible) {
            return;
        }

        this.showOnFrames(this.characters.bearEnd, pizza, 4, 5);
        pizza.play(`behindlodge/${this.state.pizzaType}Pizza`);
    }

    eatPizza() {
        this.startDialog("bearEnd", PIZZA_LINES[this.state.pizzaType] ?? 7);
    }

    pullLever() {
        this.game.lockControls(true);
        this.state.leverFlipped = true;
        this.play(this.lever, 2);
    }

    slideAway() {
        this.game.lockControls(true);
        this.showObjects([this.chopperOpen, this.lever, ...this.herbertParts], false);
        this.showObjects(this.slidingParts, true);
        const [slidingAway] = this.slidingParts;
        this.goto(slidingAway, 13);
        slidingAway.on("animationupdate", () => this.followChopper(slidingAway));
        slidingAway.once("animationcomplete", () => {
            this.garyCalling.visible = true;
            this.goto(this.garyCalling, "landing");
            this.garyCalling.once("animationcomplete", () => {
                this.goto(this.garyCalling, "watching");
                this.showObjects(this.gParts, true);
                this.gotoCharacter("gEnd", "arriving");
            });
        });
    }

    followChopper(slidingAway) {
        const tick = Number(slidingAway.frame.name.split("/")[2]);
        this.scrollTo(-22 * Math.min(Math.max(tick - 8, 0), 33));
    }

    hearPhone() {
        this.game.lockControls(true);
        this.goto(this.garyCalling, "listening");
        this.afterPose("gEnd", () => this.startDialog("gEnd", 2));
    }

    putAwayPhone() {
        this.game.lockControls(true);
        this.goto(this.garyCalling, "puttingAway");
        this.afterPose("gEnd", () => this.startDialog("gEnd", this.state.havePlans ? 3 : 4));
    }

    givePlans() {
        this.game.heldItem = ITEMS.nothing;
        this.startDialog("gEnd", 6);
    }

    leave() {
        this.game.lockControls(true);
        this.afterPose("gEnd", () => {
            this.goto(this.characters.gEnd, "fadingOut");
            this.afterPose("gEnd", () => this.game.goToRoom("conclusion"));
        });
    }
}
