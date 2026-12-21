import { MissionInventory } from "../missionInventory.js";
import { MissionMap } from "../missionMap.js";
import { ITEMS } from "./items.js";

export class Mission4Map extends MissionMap {
    createPlaces() {
        const game = this.game;
        this.addPlace("skiVillageButton", [352, 217], [352, 214], () => game.goToRoom("skivillage", -1140));
        this.addPlace("mountainButton", [543, 113], [540, 109], () => game.goToRoom("mountain", -100));
        this.addPlace("beachButton", [331, 458], [324, 454], () => game.goToRoom("beach", -340));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }
}

export class Mission4Inventory extends MissionInventory {
    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        if(slotItem === ITEMS.flashLight) {
            this.game.showMessage("inventory", "message5");
            return;
        }

        if(this.isPair(slotItem, ITEMS.lifeShooter, ITEMS.rope)) {
            this.game.showMessage("inventory", "message7");
            return;
        }

        if(this.isPair(slotItem, ITEMS.lifeShooter, ITEMS.fishingRod)) {
            this.makeItem(slot, ITEMS.shooterWithRod, "message6");
            return;
        }

        if(this.isPair(slotItem, ITEMS.rope, ITEMS.shooterWithRod)) {
            this.makeItem(slot, ITEMS.shooterWithRope, "message8");
            return;
        }

        super.useItem(slot, slotItem);
    }
}
