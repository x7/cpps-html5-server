import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class CoffeeMachineRoom extends MissionRoom {
    create() {
        this.still = true;

        const downExit = this.addHitArea(210, 860, "downExitHit", false);
        const rightExit = this.addHitArea(1314, 130, "rightExitHit", false);
        const leftExit = this.addHitArea(0, 130, "leftExitHit", false);

        // coffeemachineBackground
        this.add.image(-2, 18, "coffeemachineBackground");

        // milkPipe
        const milkPipe = this.add.sprite(67, 261, "milkPipe/0001");

        const milkButton = this.addHitArea(78, 414, "milkButtonHit");

        // machine
        this.add.image(78, -1, "machine");

        // sauceHole
        const sauceHole = this.add.sprite(712, -12, "sauceHole/0001");

        const mugButton = this.addHitArea(855, 87, "mugButtonHit");
        const sauceHoleButton = this.addHitArea(828, 149, "sauceHoleButtonHit");

        // spoon
        this.add.image(883, 763, "spoon");

        // heatSwitch
        const heatSwitch = this.add.sprite(1155, 578, "heatSwitch/0001");

        const heatButton = this.addHitArea(1120, 512, "heatButtonHit");
        const coolButton = this.addHitArea(1120, 512, "coolButtonHit");

        // spout
        const spout = this.add.sprite(340, 310, "spout/0001");

        const coffeeButton = this.addHitArea(463, 313, "coffeeButtonHit");
        const spoutButton = this.addHitArea(647, 585, "spoutButtonHit");
        const pourButton = this.addHitArea(790, 304, "pourButtonHit");
        const placedMugButton = this.addHitArea(647, 585, "placedMugButtonHit");
        const cocoaButton = this.addHitArea(647, 585, "cocoaButtonHit");
        // pressedButton
        const pressedButton = this.add.image(796, 311, "pourButtonDown");

        // Creating animations starts here
        this.createSequence("milkPipe", 5, 75);
        this.createSequence("sauceHole", 2, 35);
        this.createSequence("sauceHole", 40, 155);
        this.createSequence("heatSwitch", 2, 7);
        this.createSequence("heatSwitch", 8, 12, { rewind: true });
        this.createSequence("spout", 5, 70);
        this.createAnimation("spout/0070", 24);
        // Creating animations ends here

        this.milkPipe = milkPipe;
        this.sauceHole = sauceHole;
        this.spout = spout;
        this.showOnFrames(milkPipe, milkButton, 1);
        this.showOnFrames(sauceHole, mugButton, 1);
        this.showOnFrames(sauceHole, sauceHoleButton, 35);
        this.showOnFrames(heatSwitch, heatButton, 1);
        this.showOnFrames(heatSwitch, coolButton, 7);
        this.showOnFrames(spout, spoutButton, 1);
        this.showOnFrames(spout, placedMugButton, 2);
        this.showOnFrames(spout, cocoaButton, 70);
        this.soundOnFrames(milkPipe, "milkPipe", 5);
        this.soundOnFrames(sauceHole, "boing", 31);
        this.soundOnFrames(sauceHole, "squirt", 60);
        this.soundOnFrames(sauceHole, "pop", 110);
        this.soundOnFrames(heatSwitch, "heatSwitch", 2, 8);
        this.soundOnFrames(spout, "mugDown", 2);
        this.onFrame(sauceHole, 115, () => this.game.lockControls(false));
        this.onFrame(milkPipe, 73, () => {
            this.game.heldItem = ITEMS.wrench;
        });

        // All interactive events start here
        milkButton.on("pointerup", () => {
            this.heldAction("coffeeMachine", {
                [ITEMS.wrench]: () => this.connectMilk(),
                [ITEMS.nothing]: "message2"
            }, "message1");
        });

        mugButton.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("coffeeMachine", "message3");
                return;
            }

            this.takeItem(ITEMS.mug, "haveMug");
            this.play(sauceHole, 2);
        });

        sauceHoleButton.on("pointerup", () => {
            this.heldAction("coffeeMachine", {
                [ITEMS.chocolateSauce]: () => this.addSauce()
            }, "message4");
        });

        heatButton.on("pointerup", () => {
            this.state.machineHot = true;
            this.play(heatSwitch, 2);
        });

        coolButton.on("pointerup", () => {
            this.state.machineHot = false;
            this.play(heatSwitch, 8);
        });

        spoutButton.on("pointerup", () => {
            if(!this.holding(ITEMS.mug)) {
                this.showMessage("coffeeMachine", "message7");
                return;
            }

            this.game.swapItem(ITEMS.mug, ITEMS.nothing);
            this.state.mugInMachine = true;
            this.goto(spout, 2);
        });

        placedMugButton.on("pointerup", () => this.takeMug(ITEMS.mug));
        cocoaButton.on("pointerup", () => {
            this.takeMug(ITEMS.hotCocoa);
            this.state.haveCocoa = !this.state.mugInMachine;
        });

        coffeeButton.on("pointerup", () => this.showMessage("coffeeMachine", "message9"));

        pourButton.on("pointerdown", () => pressedButton.setVisible(true));
        pourButton.on("pointerout", () => pressedButton.setVisible(false));
        pourButton.on("pointerup", () => {
            pressedButton.visible = false;
            this.pour();
        });

        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("coffee", -1090));
        this.exitButton(downExit, "down", () => this.game.goToRoom("coffee", -1090));
        // All interactive events end here

        const { milkConnected, haveMug, machineHot } = this.state;
        pressedButton.visible = false;
        this.goto(milkPipe, milkConnected ? 75 : 1);
        this.goto(sauceHole, haveMug ? 35 : 1);
        this.goto(heatSwitch, machineHot ? 7 : 1);
        this.goto(spout, this.pickSpoutFrame());
    }

    pickSpoutFrame() {
        const { mugInMachine, cocoaPoured } = this.state;
        if(!mugInMachine) {
            return 1;
        }

        return cocoaPoured ? 70 : 2;
    }

    connectMilk() {
        const { game } = this;
        game.lockControls(true);
        game.heldItem = ITEMS.nothing;
        this.play(this.milkPipe, 5, () => {
            game.lockControls(false);
            this.state.milkConnected = true;
        });
    }

    addSauce() {
        const { game } = this;
        game.lockControls(true);
        game.heldItem = ITEMS.nothing;
        this.playSound("pop");
        this.state.sauceAdded = true;
        this.play(this.sauceHole, 40);
    }

    pour() {
        const problem = this.findProblem();
        if(problem != null) {
            this.showMessage("coffeeMachine", problem);
            return;
        }

        this.game.lockControls(true);
        this.state.cocoaFixed = true;
        this.state.cocoaPoured = true;
        this.play(this.spout, 5, () => this.game.lockControls(false));
    }

    findProblem() {
        const { mugInMachine, cocoaPoured, milkConnected, sauceAdded, machineHot } = this.state;
        if(!mugInMachine) {
            return "message6";
        }

        if(cocoaPoured) {
            return "message5";
        }

        if(!milkConnected) {
            return "message11";
        }

        if(!sauceAdded) {
            return "message10";
        }

        return machineHot ? null : "message8";
    }

    takeMug(item) {
        if(!this.emptyHanded) {
            this.showMessage("coffeeMachine", "message3");
            return;
        }

        if(!this.game.swapItem(ITEMS.nothing, item)) {
            return;
        }

        this.state.mugInMachine = false;
        this.goto(this.spout, 1);
    }
}
