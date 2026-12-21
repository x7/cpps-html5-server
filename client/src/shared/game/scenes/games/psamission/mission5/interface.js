import { MissionInventory } from "../missionInventory.js";
import { MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { ITEMS } from "./items.js";

const TRACKING_COLOR = 0xeb9c00;

export class Mission5Map extends MissionMap {
    createPlaces() {
        const game = this.game;
        this.addPlace("skiVillageButton", [352, 217], [342, 206], () => game.goToRoom("skivillage", -1140));
        this.addPlace("plazaButton", [941, 399], [919, 372], () => game.goToRoom("plaza", -410));
        this.addPlace("beachButton", [328, 458], [323, 444], () => game.goToRoom("beach", -340));
        this.addPlace("townButton", [648, 397], [652, 348], () => game.goToRoom("town", -550));
        this.addPlace("dockButton", [579, 534], [570, 534], () => game.goToRoom("dock", -2940));
        this.addPlace("fortsButton", [862, 185], [840, 180], () => game.goToRoom("forts", -240));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }
}

export class TrackingGoggles extends MissionLayer {
    create() {
        // goggles
        this.add.image(-46, -4, "goggles");

        this.container.visible = false;
    }

    get on() {
        return this.container.visible;
    }

    switchOn(on) {
        this.container.visible = on;
        this.redraw();
    }

    enterRoom() {
        this.redraw();
    }

    redraw() {
        const { room } = this.game;
        const tracks = room.tracks ?? [];
        for(const object of room.container.list) {
            this.colorObject(object, tracks.includes(object));
        }

        room.showObjects(tracks, this.on);
    }

    colorObject(object, isTrack) {
        if(!this.on || isTrack) {
            object.clearTint?.();
            return;
        }

        object.setTint?.(TRACKING_COLOR);
    }

    follow() {}
}

export class Mission5Inventory extends MissionInventory {
    create() {
        super.create();

        // Creating animations starts here
        this.createAnimation("fanSpin", 70, 0);
        // Creating animations ends here
    }

    spinFan() {
        const { itemArt } = this.game.shell.cursor;
        itemArt.play(`${this.key}/fanSpin`);
        itemArt.once("animationcomplete", () => {
            this.game.heldItem = ITEMS.fan;
        });
    }

    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        if(slotItem === ITEMS.trackingGoggles || slotItem === ITEMS.trackingGogglesOn) {
            this.useTrackingGoggles(slot, slotItem === ITEMS.trackingGoggles);
            return;
        }

        if(this.isPair(slotItem, ITEMS.rope, ITEMS.net)) {
            this.makeItem(slot, ITEMS.trap, "message6");
            return;
        }

        super.useItem(slot, slotItem);
    }

    useTrackingGoggles(slot, turnOn) {
        if(!this.game.emptyHanded) {
            this.game.showMessage("inventory", "message3");
            return;
        }

        this.game.shell.lights.switchOn(turnOn);
        this.playSound("switch");
        this.goto(slot, turnOn ? ITEMS.trackingGogglesOn : ITEMS.trackingGoggles);
    }
}
