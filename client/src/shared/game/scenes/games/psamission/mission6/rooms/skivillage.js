import { CrabRoom } from "../crabRoom.js";

const PENG_LINES = { 6: 6, 5: 5, 4: 4 };
const NEXT_CONVO = { 6: 3, 5: 6, 4: 5 };
const LIFT_START = 320;

export class SkiVillageRoom extends CrabRoom {
    create() {
        this.width = 3375;
        this.loops = true;
        this.anchors = {
            pengs: [
                { frame: 2, x: 2759, y: 438 },
                { frame: 3, x: 3038, y: 449 },
                { frame: 4, x: 3057, y: 461 },
                { frame: 6, x: 3028, y: 460 },
                { frame: 7, x: 2738, y: 453 },
                { frame: 8, x: 3039, y: 447 },
                { frame: 9, x: 2771, y: 459 },
                { frame: 10, x: 3014, y: 448 },
                { frame: 11, x: 2759, y: 462 },
                { frame: 12, x: 3041, y: 443 },
                { frame: 13, x: 2770, y: 462 }
            ]
        };

        // skivillageBackground
        this.add.image(-41, 0, "skivillageBackground");
        this.add.image(3959, 0, "skivillageBackgroundPart2");

        const lodgeDoor = this.addButton("lodgeDoor", [3014, 251], [3015, 245], [3003, 237]);

        // village
        this.add.image(-1485, -4, "village");
        this.add.image(2515, -4, "villagePart2");

        // villagePart3
        this.add.image(6515, -4, "villagePart3");

        // tubes
        const tubes = this.add.sprite(3588, 363, "tubes/0001");

        const tubesButton = this.addHitArea(3639, 470, "tubesButtonHit");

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
        const skiLiftButton = this.addHitArea(2404, 183, "skiLiftButtonHit");
        const dockButton = this.addHitArea(4849, 338, "dockButtonHit");
        const mountainButton = this.addHitArea(1307, 18, "mountainButtonHit");
        const skiHillButton = this.addHitArea(2062, 273, "skiHillButtonHit");

        const sportShopDoor = this.addButton("sportShopDoor", [3542, 313], [3553, 314], [3544, 314]);

        // pengs
        const pengs = this.add.sprite(2590, 373, "pengs/0001");

        const pengsButton = this.addHitArea(2683, 378, "pengsButtonHit");

        // runningCrab
        const runningCrab = this.add.sprite(2061, 174, "runningCrab/0001");

        // Creating animations starts here
        this.createAnimation("pengs/0001", 445);
        this.createAnimation("pengs/0002", 75);
        this.createAnimation("pengs/0003", 75);
        this.createAnimation("pengs/0004", 75);
        this.createAnimation("pengs/0006", 75);
        this.createAnimation("pengs/0007", 75);
        this.createAnimation("pengs/0008", 75);
        this.createAnimation("pengs/0009", 75);
        this.createAnimation("pengs/0010", 75);
        this.createAnimation("pengs/0011", 75);
        this.createAnimation("pengs/0012", 75);
        this.createAnimation("pengs/0013", 75);
        this.createAnimation("runningCrab/0001", 102);
        this.createSequence("tubes", 2, 34, { rewind: true });
        this.createSequence("runningCrab", 2, 56);
        // Creating animations ends here

        pengs.labels = {
            start: 1, asking: 2, agreeing: 3, greeting: 4, default1: 5, pointing: 6, shrugging: 7, wondering: 8,
            calming: 9, joking: 10, laughing: 11, telling: 12, answering: 13, watching: 14
        };
        this.characters = { pengs: pengs };
        this.showOnFrames(pengs, pengsButton, 1);
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);
        this.soundOnFrames(runningCrab, "crabPeek", 25);
        this.soundOnFrames(runningCrab, "crabScuttle", 36);

        // All interactive events start here
        this.exitButton(lodgeDoor, "up", () => this.game.goToRoom("lodge", -310));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(skiLiftButton, "up", () => this.showMessage("skiVillage", "message1"));
        this.exitButton(mountainButton, "up", () => this.game.goToRoom("mountain", -460));
        this.exitButton(beachButton, "up", () => this.showMessage("skiVillage", this.pickExitMessage("message7", "message2")));

        this.exitButton(dockButton, "up", () => {
            if(this.state.needPizza) {
                this.game.goToRoom("dock", -1110);
                return;
            }

            this.showMessage("skiVillage", this.pickExitMessage(null, "message3"));
        });

        tubesButton.on("pointerup", () => this.play(tubes, 2));
        skiHillButton.on("pointerup", () => this.showMessage("skiVillage", "message4"));
        pengsButton.on("pointerup", () => this.talkToPengs());
        // All interactive events end here

        const { wilderness, crabEscaped } = this.state;
        this.goto(pengs, "start");
        pengs.visible = !wilderness;
        this.refresh(pengs);
        runningCrab.visible = false;
        if(!crabEscaped) {
            return;
        }

        this.watchForCrab(runningCrab, {
            screenX: -710, seenFrame: 56, seenIn: ["crabVillage", "crabShop", "crabHQ"],
            onSeen: () => this.goto(pengs, "start")
        });
        this.onFrame(runningCrab, 2, () => this.goto(pengs, "watching"));
    }

    pickExitMessage(pizzaKey, crabKey) {
        const { needPizza, wilderness, crabEscaped } = this.state;
        if(needPizza) {
            return pizzaKey;
        }

        if(wilderness) {
            return "message6";
        }

        return crabEscaped ? crabKey : "message5";
    }

    talkToPengs() {
        const { crabEscaped, crabConvo, pengsConvo } = this.state;
        this.scrollTo(-1080);
        if(crabEscaped && !crabConvo) {
            this.startDialog("pengs", pengsConvo === 2 ? 2 : 1);
            return;
        }

        this.state.pengsConvo = NEXT_CONVO[pengsConvo] ?? 4;
        this.startDialog("pengs", PENG_LINES[pengsConvo] ?? 3);
    }
}
