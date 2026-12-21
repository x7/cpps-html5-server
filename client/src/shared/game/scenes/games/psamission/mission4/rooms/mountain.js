import { MissionRoom } from "../../missionRoom.js";
import { enterNextMaze } from "./cliff.js";
import { ITEMS } from "../items.js";

export class MountainRoom extends MissionRoom {
    create() {
        this.width = 1114;
        this.anchors = {
            peng1: [
                { frame: 1, x: 949, y: 404 }
            ],
            peng2: [
                { frame: 1, x: 1048, y: 350 }
            ],
            peng3: [
                { frame: 1, x: 1393, y: 309 }
            ],
            peng4: [
                { frame: 1, x: 1564, y: 512 }
            ],
            boss: [
                { frame: 1, x: 570, y: 338 }
            ],
            gEnd: [
                { frame: 1, x: 1260, y: 414 }
            ]
        };

        // mountainBackground
        this.add.image(-2, -64, "mountainBackground");

        // chairsBack
        const chairsBack = this.addLoop(1194, 194, "chairsBack", 538);

        // skiLiftPole
        this.add.image(1335, 198, "skiLiftPole");

        // chairsFront
        const chairsFront = this.addLoop(1194, 189, "chairsFront", 538);

        // mountainFront
        this.add.image(1190, 382, "mountainFront");

        const mazeButton = this.addHitArea(4, 593, "mazeButtonHit");
        const skiLiftButton = this.addHitArea(1355, 203, "skiLiftButtonHit");
        const footprintsButton = this.addHitArea(645, 490, "footprintsButtonHit");
        const footprintsButton2 = this.addHitArea(807, 442, "footprintsButton2Hit");
        const footprintsButton3 = this.addHitArea(1010, 485, "footprintsButton3Hit");
        const closedRunsButton = this.addHitArea(1452, 662, "closedRunsButtonHit");
        const closedRunsButton2 = this.addHitArea(1709, 526, "closedRunsButton2Hit");

        // diggers
        const diggers = this.add.sprite(306, 230, "diggers/0001");

        // peng2
        const peng2 = this.add.sprite(1054, 219, "peng2/0001");

        const peng2Button = this.addHitArea(1059, 220, "peng2ButtonHit");

        // peng1
        const peng1 = this.add.sprite(897, 345, "peng1/0001");

        const peng1Button = this.addHitArea(916, 349, "peng1ButtonHit");

        // peng3
        const peng3 = this.add.sprite(1351, 268, "peng3/0001");

        const peng3Button = this.addHitArea(1396, 264, "peng3ButtonHit");

        // boss
        const boss = this.add.sprite(532, 262, "boss/0001");

        const bossButton = this.addHitArea(547, 261, "bossButtonHit");

        // peng4
        const peng4 = this.add.sprite(1514, 433, "peng4/0001");

        const peng4Button = this.addHitArea(1515, 428, "peng4ButtonHit");

        // gEnd
        const gEnd = this.add.sprite(1175, 346, "gEnd/0001");

        const gStartButton = this.addHitArea(1231, 353, "gStartButtonHit");
        const gFurButton = this.addHitArea(1231, 353, "gFurButtonHit");
        const gGoodbyeButton = this.addHitArea(1231, 353, "gGoodbyeButtonHit");

        // Creating animations starts here
        this.createAnimation("diggers/0001", 55);
        this.createAnimation("peng2/0001", 200);
        this.createAnimation("peng2/0002", 600);
        this.createAnimation("peng1/0001", 87);
        this.createAnimation("peng1/0002", 600);
        this.createAnimation("peng3/0001", 135);
        this.createAnimation("peng3/0002", 600);
        this.createAnimation("boss/0001", 100);
        this.createAnimation("boss/0002", 75);
        this.createAnimation("peng4/0001", 104);
        this.createAnimation("peng4/0002", 600);
        this.createAnimation("gEnd/0005", 75);
        this.createAnimation("gEnd/0006", 75);
        this.createAnimation("gEnd/0007", 75);
        // Creating animations ends here

        const labels = { default: 1, talking: 2 };
        this.characters = { peng1: peng1, peng2: peng2, peng3: peng3, peng4: peng4, boss: boss, gEnd: gEnd };
        for(const penguin of [peng1, peng2, peng3, peng4, boss]) {
            penguin.labels = labels;
        }

        gEnd.labels = { start: 1, default1: 2, default2: 3, default3: 4, talking: 5, holdingFur: 6, end: 7 };
        this.showOnFrames(peng1, peng1Button, 1);
        this.showOnFrames(peng2, peng2Button, 1);
        this.showOnFrames(peng3, peng3Button, 1);
        this.showOnFrames(peng4, peng4Button, 1);
        this.showOnFrames(boss, bossButton, 1);
        this.showOnFrames(gEnd, gStartButton, 1);
        this.showOnFrames(gEnd, gFurButton, 3);
        this.showOnFrames(gEnd, gGoodbyeButton, 4);

        // All interactive events start here
        peng1Button.on("pointerup", () => this.talkTo("peng1", 1, -100));
        peng2Button.on("pointerup", () => this.talkTo("peng2", 1, -150));
        peng3Button.on("pointerup", () => this.talkTo("peng3", 1, -210));
        peng4Button.on("pointerup", () => this.talkTo("peng4", 1, -250));
        bossButton.on("pointerup", () => this.talkTo("boss", 1, -50));
        gStartButton.on("pointerup", () => this.talkTo("gEnd", this.state.haveFur ? 1 : 2, -100));
        gFurButton.on("pointerup", () => this.giveFur());
        gGoodbyeButton.on("pointerup", () => this.talkTo("gEnd", this.state.haveFur ? 4 : 6, -100));
        this.exitButton(mazeButton, "downLeft", () => enterNextMaze(this.game));
        this.exitButton(skiLiftButton, "up", () => this.rideLift());
        footprintsButton.on("pointerup", () => this.showMessage("mountain", "message2"));
        footprintsButton2.on("pointerup", () => this.showMessage("mountain", "message2"));
        footprintsButton3.on("pointerup", () => this.showMessage("mountain", "message2"));
        closedRunsButton.on("pointerup", () => this.showMessage("mountain", "message3"));
        closedRunsButton2.on("pointerup", () => this.showMessage("mountain", "message3"));
        // All interactive events end here

        const { liftFixed, penguinsRescued } = this.state;
        chairsBack.visible = liftFixed;
        chairsFront.visible = liftFixed;
        mazeButton.visible = !penguinsRescued;
        diggers.visible = penguinsRescued;
        for(const [name, character] of Object.entries(this.characters)) {
            character.visible = penguinsRescued;
            this.goto(character, this.game.lastFrames[name] ?? 1);
        }

        this.goto(diggers, 1);
    }

    enter() {
        super.enter();
        this.state.mazeRoomNum = 0;
        if(this.state.penguinsRescued) {
            this.playSound("digging", 999);
        }
    }

    rideLift() {
        if(this.state.liftFixed) {
            this.game.goToRoom("skivillage", -770);
            return;
        }

        this.showMessage("mountain", "message1");
    }

    giveFur() {
        if(!this.holding(ITEMS.fur)) {
            this.talkTo("gEnd", 3, -100);
            return;
        }

        this.game.heldItem = ITEMS.nothing;
        this.talkTo("gEnd", 5, -100);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "end") {
            this.game.goToRoom("conclusion");
        }
    }
}
