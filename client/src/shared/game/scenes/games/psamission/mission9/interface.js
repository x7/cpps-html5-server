import Phaser from "phaser";
import { Mission3Inventory } from "../mission3/interface.js";
import { MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { CHIP_PILES, CHIPS, FULL_CHIP_PILE, ITEMS, TRANSMITTERS } from "./items.js";

const PUMP_DISTANCE = 200;
const PUMP_STEPS = 3;

export class Mission9Map extends MissionMap {
    create() {
        super.create();
        this.marks = [
            this.addMark(this.add.image(524, 114, "allMarks"), "showX"),
            this.addMark(this.add.image(577, 171, "lodgeMark"), "takeBinocs"),
            this.addMark(this.addLoop(616, 148, "cartMark", 40), "cartT"),
            this.addMark(this.addLoop(768, 46, "duckMark", 40), "duckT"),
            this.addMark(this.addLoop(225, 5, "kiteMark", 40), "kiteT")
        ];
    }

    createPlaces() {
        const { game } = this;
        this.addPlace("skiVillageButton", [353, 217], [353, 205], () => game.goToRoom("skivillage", -1140));
        this.addPlace("plazaButton", [963, 393], [886, 362], () => game.goToRoom("plaza", -410));
        this.addPlace("beachButton", [331, 458], [321, 389], () => game.goToRoom("beach", -340));
        this.addPlace("townButton", [650, 397], [625, 359], () => game.goToRoom("town", -550));
        this.addPlace("dockButton", [579, 536], [555, 518], () => game.goToRoom("dock", -2940));
        this.addPlace("fortsButton", [786, 185], [786, 185], () => game.goToRoom("forts", -240));
        this.addPlace("bergButton", [1073, 107], [1073, 107], () => game.goToRoom("berg", -1000));
        this.addPlace("mountainButton", [548, 106], [548, 106], () => game.goToRoom("mountain", -470, -350));
        this.addPlace("forestButton", [1097, 333], [1055, 317], () => game.goToRoom("forest", -1500));
        this.addPlace("mineShackButton", [932, 102], [932, 102], () => game.goToRoom("mineshack", -1620));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }

    addMark(mark, stateKey) {
        mark.visible = false;

        return { mark: mark, stateKey: stateKey };
    }

    open() {
        super.open();
        this.showMarks(true);
    }

    close() {
        super.close();
        this.showMarks(false);
    }

    showMarks(isOpen) {
        for(const { mark, stateKey } of this.marks) {
            mark.visible = isOpen && this.game.state[stateKey];
        }
    }
}

export class Mission9Inventory extends Mission3Inventory {
    useItem(slot, slotItem) {
        const { heldItem } = this.game;
        if(this.isPair(slotItem, ITEMS.patchedDuck, ITEMS.pump)) {
            this.takeBoth(slot);
            this.game.shell.missionLayer.openPump();

            return;
        }

        if(this.isPair(slotItem, ITEMS.flatDuck, ITEMS.pump)) {
            this.game.showMessage("inventory", "message8");
            return;
        }

        const madeItem = this.combine(heldItem, slotItem);
        if(madeItem != null) {
            this.swapWithSlot(slot, ITEMS.nothing, madeItem);
            this.playSound("placeobject");

            return;
        }

        if(CHIPS.includes(heldItem) && CHIPS.includes(slotItem)) {
            this.game.showMessage("inventory", "message7");
            return;
        }

        super.useItem(slot, slotItem);
    }

    combine(heldItem, slotItem) {
        if(this.isPair(slotItem, ITEMS.flatDuck, ITEMS.gum)) {
            return ITEMS.patchedDuck;
        }

        if(this.isPair(slotItem, ITEMS.kitePlans, ITEMS.sticks)) {
            return ITEMS.kiteFrame;
        }

        if(this.isPair(slotItem, ITEMS.kiteFrame, ITEMS.string)) {
            return ITEMS.kite;
        }

        if(this.isPair(slotItem, ITEMS.binoculars, ITEMS.lostPhone)) {
            return ITEMS.camera;
        }

        const target = TRANSMITTERS.includes(heldItem) ? slotItem : heldItem;
        if(TRANSMITTERS.includes(heldItem) || TRANSMITTERS.includes(slotItem)) {
            return { [ITEMS.duck]: ITEMS.trackingDuck, [ITEMS.kite]: ITEMS.trackingKite }[target];
        }

        return this.addToPile(heldItem, slotItem);
    }

    addToPile(heldItem, slotItem) {
        const pile = [heldItem, slotItem].find((item) => CHIP_PILES.includes(item));
        const chips = [heldItem, slotItem].filter((item) => CHIPS.includes(item)).length;
        if(pile != null && chips === 1 && pile !== FULL_CHIP_PILE) {
            return CHIP_PILES[CHIP_PILES.indexOf(pile) + 1];
        }

        const hasPile = CHIP_PILES.some((item) => this.hasItem(item));

        return chips === 2 && !hasPile ? CHIP_PILES[0] : null;
    }
}

export class Mission9ShellLayer extends MissionLayer {
    create() {
        // pumpScreen
        this.pumpScreen = this.addContainer(0, 0);
        this.pumpScreen.visible = false;
        this.target = this.pumpScreen;

        // pumpBackground
        this.add.image(0, 0, "pumpBackground").setInteractive();

        // pumpHandle
        this.pumpHandle = this.add.image(481, 154, "pumpHandle");

        // pumpBody
        this.add.image(472, 397, "pumpBody");

        // pumpHose
        this.add.image(572, 523, "pumpHose");

        // pumpDuck
        this.pumpDuck = this.add.sprite(724, 252, "pumpDuck/0001");
        this.target = null;

        // Creating animations starts here
        this.createAnimation("gPhone/0002", 75);
        this.createSequence("pumpDuck", 1, 45);
        this.createSequence("pumpDuck", 45, 75);
        this.createSequence("pumpDuck", 75, 95);
        // Creating animations ends here

        this.handleTop = this.pumpHandle.y;
        this.pumpHandle.setInteractive({ draggable: true });
        this.pumpHandle.on("drag", (pointer, dragX, dragY) => this.movePump(dragY));
    }

    openPump() {
        this.pumpScreen.visible = true;
        this.pumpHandle.y = this.handleTop + PUMP_DISTANCE;
        this.pumpHandle.input.enabled = true;
        this.pumpSteps = 0;
        this.pumpedDown = 0;
        this.pumpDirection = 0;
        this.goto(this.pumpDuck, 1);
        this.game.invOn = false;
    }

    movePump(dragY) {
        const { pumpHandle, handleTop } = this;
        const newY = Phaser.Math.Clamp(dragY, handleTop, handleTop + PUMP_DISTANCE);
        const moved = newY - pumpHandle.y;
        const direction = Math.sign(moved);
        pumpHandle.y = newY;
        this.pumpedDown += Math.max(moved, 0);
        if(direction !== 0 && direction !== this.pumpDirection) {
            this.pumpDirection = direction;
            this.playSound(direction > 0 ? "pumpUpSound" : "pumpDownSound");
        }

        if(this.pumpedDown >= PUMP_DISTANCE) {
            this.pumpedDown = 0;
            this.inflateDuck();
        }
    }

    inflateDuck() {
        if(this.pumpSteps === PUMP_STEPS) {
            return;
        }

        this.pumpSteps++;
        const isFull = this.pumpSteps === PUMP_STEPS;
        this.pumpHandle.input.enabled = !isFull;
        this.play(this.pumpDuck, [1, 45, 75][this.pumpSteps - 1], () => {
            if(isFull) {
                this.scene.time.delayedCall(500, () => this.finishPump());
            }
        });
    }

    finishPump() {
        const { game } = this;
        const { inventory } = game.shell;
        this.pumpScreen.visible = false;
        game.invOn = true;
        game.heldItem = ITEMS.duck;
        this.playSound("pop");
        inventory.putItem(ITEMS.pump);
        game.inventoryNum += 1;
        this.playSound("getobject");
        game.showMessage("inventory", "message6");
    }
}
