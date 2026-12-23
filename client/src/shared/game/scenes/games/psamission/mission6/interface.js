import { MissionInventory } from "../missionInventory.js";
import { MissionMap } from "../missionMap.js";
import { MissionPuffle } from "../missionPuffle.js";
import { ITEMS } from "./items.js";

const MOST_BERRIES = 3;

export class Mission6Map extends MissionMap {
    createPlaces() {
        this.addPlace("skiVillageButton", [352, 217], [348, 208], () => this.game.goToRoom("skivillage", -1140));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }
}

export class Mission6Inventory extends MissionInventory {
    placedItem(item) {
        if(item === ITEMS.berry) {
            this.game.state.berryNum += 1;
        }
    }

    takeOut(slot, item) {
        if(item === ITEMS.berry) {
            this.game.state.berryNum -= 1;
        }

        super.takeOut(slot, item);
    }

    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        if(slotItem === ITEMS.berryBag) {
            this.useBerryBag(slot);
            return;
        }

        if(this.isPair(slotItem, ITEMS.hotSauce, ITEMS.berry)) {
            this.makeSpicyBerry(slot, slotItem);
            return;
        }

        if(this.isPair(slotItem, ITEMS.rope, ITEMS.anchor)) {
            this.makeItem(slot, ITEMS.grapplingHook, "message7");
            return;
        }

        super.useItem(slot, slotItem);
    }

    useBerryBag(slot) {
        const { game } = this;
        if(game.emptyHanded) {
            this.takeBerry();
            return;
        }

        if(game.heldItem === ITEMS.berry) {
            game.heldItem = ITEMS.nothing;
            this.playSound("placeobject");

            return;
        }

        if(game.heldItem === ITEMS.hotSauce) {
            this.swapWithSlot(slot, ITEMS.spicyBerry, ITEMS.berryBag);
            game.showMessage("inventory", "message6");

            return;
        }

        game.showMessage("inventory", "message3");
    }

    takeBerry() {
        if(this.game.state.berryNum >= MOST_BERRIES) {
            this.game.showMessage("inventory", "message8");
            return;
        }

        this.game.heldItem = ITEMS.berry;
        this.playSound("getobject");
    }

    makeSpicyBerry(slot, slotItem) {
        if(slotItem === ITEMS.berry) {
            this.game.state.berryNum -= 1;
        }

        this.swapWithSlot(slot, ITEMS.nothing, ITEMS.spicyBerry);
        this.game.showMessage("inventory", "message6");
    }

    losePhone() {
        this.goto(this.slots[0], ITEMS.nothing);
        this.game.inventoryNum -= 1;
    }
}

export class Mission6ShellLayer extends MissionPuffle {
    create() {
        this.createPuffle(950, 364);

        // Creating animations starts here
        this.createAnimation("puffle/0004", 93, 0);
        // Creating animations ends here
    }

    joinAgent(x, y) {
        this.puffle.setPosition(x, y);
        this.showPuffle(true);
    }

    isNearSnow(left, right) {
        const x = this.game.shell.screen.x / 2;

        return this.game.state.doorBlocked && (x < left || x > right);
    }

    feedPuffle() {
        const { game } = this;
        if(game.heldItem === ITEMS.berry) {
            this.eatBerry();
            return;
        }

        if(game.heldItem === ITEMS.spicyBerry) {
            this.eatSpicyBerry();
            return;
        }

        if(game.emptyHanded) {
            game.showMessage("wilderness", "message14");
            return;
        }

        game.showMessage("misc", "message8");
    }

    eatBerry() {
        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.goto(this.puffle, "fedPuffle");
        this.puffle.once("animationcomplete", () => {
            this.game.lockControls(false);
            this.goto(this.puffle, "stay");
            if(this.isNearSnow(-2760, -200)) {
                this.game.showMessage("cave", "message15");
            }
        });
    }

    eatSpicyBerry() {
        if(this.isNearSnow(-2750, -140)) {
            this.game.room.meltSnow();
            return;
        }

        this.game.showMessage("cave", "message13");
    }
}
