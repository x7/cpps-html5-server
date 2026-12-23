import { MissionInventory } from "../missionInventory.js";
import { currentFrame } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { ITEMS } from "./items.js";

export class Mission3Map extends MissionMap {
    createPlaces() {
        const game = this.game;
        this.addPlace("townButton", [649, 397], [649, 396], () => game.goToRoom("town", -600));
        this.addPlace("giftShopButton", [774, 361], [777, 369], () => game.goToRoom("giftshop", -1920));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }
}

export class PhoneInventory extends MissionInventory {
    create() {
        super.create();
        const [phone] = this.slots;

        // phoneRinging
        this.phoneRinging = this.addLoop(phone.x, phone.y, "ringing", 76);
        this.phoneRinging.visible = false;
    }
}

export class Mission3Inventory extends PhoneInventory {
    putAwayFlashLight() {
        const slot = this.slots.find((entry) => currentFrame(entry) === ITEMS.flashLightOn);
        if(slot != null) {
            this.goto(slot, ITEMS.flashLight);
        }
    }

    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles || slotItem === ITEMS.gogglesOn) {
            this.useGadget(slot, slotItem === ITEMS.goggles, "nightVisionOn", "message4");
            return;
        }

        if(slotItem === ITEMS.flashLight || slotItem === ITEMS.flashLightOn) {
            this.useGadget(slot, slotItem === ITEMS.flashLight, "flashLightOn", "message5");
            return;
        }

        super.useItem(slot, slotItem);
    }

    useGadget(slot, turnOn, gadget, lightMessage) {
        const lights = this.game.shell.lights;
        if(turnOn && !lights.isDark()) {
            this.game.showMessage("inventory", lightMessage);
            return;
        }

        this.playSound("switch");
        if(turnOn && (lights.nightVisionOn || lights.flashLightOn)) {
            this.game.showMessage("misc", "message9");
            return;
        }

        lights[gadget] = turnOn;
        lights.redraw();
        this.goto(slot, currentFrame(slot) + (turnOn ? 1 : -1));
    }
}
