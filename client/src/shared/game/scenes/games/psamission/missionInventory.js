import { COMMON_ITEMS } from "./missionItems.js";
import { currentFrame, MissionLayer } from "./missionLayer.js";

const ROWS = 3;
const COLUMNS = 6;
const SLOT_STEP = 150;
const CLOSED_Y = 910;
const OPEN_Y = 750;

export class MissionInventory extends MissionLayer {
    create() {
        this.container.setPosition(20, CLOSED_Y);

        // inventory
        this.background = this.add.image(-3, -2, "inventory/0001");
        this.background.setInteractive();

        this.slots = [];
        for(let idx = 0; idx < ROWS * COLUMNS; idx++) {
            this.slots.push(this.createSlot(idx));
        }
    }

    createSlot(idx) {
        const x = (idx % COLUMNS) * SLOT_STEP + 20;
        const y = Math.floor(idx / COLUMNS) * SLOT_STEP + 64;

        // slot
        const slot = this.add.sprite(x - 1, y - 1, "slot/0001");
        slot.gridItem = 1;

        // highlight
        const highlight = this.add.sprite(x + 1, y + 1, "highlight/0001");

        this.makeClickable(slot);
        slot.on("pointerover", () => {
            highlight.setFrame("highlight/0002");
            this.game.shell.cursor.show("hand");
        });

        slot.on("pointerout", () => {
            highlight.setFrame("highlight/0001");
            this.game.shell.cursor.show("none");
        });

        slot.on("pointerup", () => {
            this.clickSlot(slot, currentFrame(slot));
            this.game.updateInventoryRows();
        });

        return slot;
    }

    build(items) {
        items.forEach((item, idx) => {
            this.slots[idx].gridItem = item;
            this.goto(this.slots[idx], item);
        });
    }

    putItem(item) {
        const slot = this.slots.find((entry) => currentFrame(entry) === 1);
        if(slot == null) {
            return false;
        }

        this.goto(slot, item);

        return true;
    }

    hasItem(item) {
        return this.slots.some((slot) => currentFrame(slot) === item);
    }

    lowestUsedRow() {
        return Math.floor(this.slots.findLastIndex((slot) => slot.gridItem > 1) / COLUMNS);
    }

    phoneLocked() {
        return false;
    }

    ringPhone(ringing) {
        this.keepOpen = ringing;
        this.phoneRinging.visible = ringing;
    }

    placedItem() {}

    swapWithSlot(slot, newHeldItem, newSlotItem) {
        slot.gridItem = this.game.heldItem;
        this.game.heldItem = newHeldItem;
        this.goto(slot, newSlotItem);
    }

    takeBoth(slot) {
        this.swapWithSlot(slot, COMMON_ITEMS.nothing, COMMON_ITEMS.nothing);
        slot.gridItem = COMMON_ITEMS.nothing;
        this.game.inventoryNum -= 1;
        this.playSound("getobject");
    }

    makeItem(slot, item, message) {
        this.swapWithSlot(slot, COMMON_ITEMS.nothing, item);
        this.playSound("placeobject");
        this.game.showMessage("inventory", message);
    }

    isPair(slotItem, first, second) {
        const pair = [this.game.heldItem, slotItem];

        return pair.includes(first) && pair.includes(second);
    }

    isGadget(item) {
        return item >= COMMON_ITEMS.scissors && item <= COMMON_ITEMS.wrench;
    }

    clickSlot(slot, slotItem) {
        if(slotItem === COMMON_ITEMS.nothing) {
            this.dropOnEmpty(slot);
            return;
        }

        if(slotItem === COMMON_ITEMS.spyPhone) {
            this.usePhone();
            return;
        }

        this.useItem(slot, slotItem);
    }

    useItem(slot, slotItem) {
        if(this.game.emptyHanded) {
            this.takeOut(slot, slotItem);
            return;
        }

        this.game.showMessage("inventory", "message3");
    }

    dropOnEmpty(slot) {
        const game = this.game;
        const item = game.heldItem;
        if(game.emptyHanded) {
            game.showMessage("inventory", "message1");
            return;
        }

        if(this.isGadget(item)) {
            game.showMessage("inventory", "message2");
            return;
        }

        this.placedItem(item);
        this.swapWithSlot(slot, COMMON_ITEMS.nothing, item);
        this.playSound("placeobject");
        game.inventoryNum += 1;
    }

    usePhone() {
        const game = this.game;
        if(game.heldItem > COMMON_ITEMS.wrench) {
            game.showMessage("inventory", "message3");
            return;
        }

        if(this.isGadget(game.heldItem)) {
            game.heldItem = COMMON_ITEMS.nothing;
            this.playSound("placeobject");

            return;
        }

        if(game.phoneCall != null) {
            game.answerPhone();
            return;
        }

        if(this.phoneLocked()) {
            return;
        }

        game.shell.spyPhone.open();
        this.playSound("whooshup");
    }

    takeOut(slot, item) {
        this.swapWithSlot(slot, item, COMMON_ITEMS.nothing);
        this.playSound("getobject");
        this.game.inventoryNum -= 1;
    }

    tick(pointer) {
        const game = this.game;
        const container = this.container;
        const openY = OPEN_Y - game.inventoryRows * SLOT_STEP;
        if(this.keepOpen) {
            container.y = openY;
            return;
        }

        if(game.invOn && this.isPointerOver(pointer, this.background)) {
            if(container.y > 880) {
                this.playSound("whooshup");
            }

            container.y += (openY - container.y) / 5;
            return;
        }

        if(container.y < openY + 30) {
            this.playSound("whooshDown");
        }

        container.y += (CLOSED_Y - container.y) / 5;
    }
}
