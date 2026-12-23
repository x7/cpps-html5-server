import { MissionInventory } from "../missionInventory.js";
import { MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { ITEMS } from "./items.js";

const FILLED_FRAME = 126;
const ON_MAGNET = { [ITEMS.spring]: ITEMS.springMagnet, [ITEMS.iceSpring]: ITEMS.iceSpringMagnet };
const OFF_MAGNET = { [ITEMS.springMagnet]: ITEMS.spring, [ITEMS.iceSpringMagnet]: ITEMS.iceSpring };

export class Mission7Map extends MissionMap {
    createPlaces() {
        const { game } = this;
        this.addPlace("skiVillageButton", [353, 217], [352, 211], () => game.goToRoom("skivillage", -1140));
        this.addPlace("plazaButton", [963, 393], [882, 359], () => game.goToRoom("plaza", -410));
        this.addPlace("beachButton", [331, 458], [320, 442], () => game.goToRoom("beach", -340));
        this.addPlace("townButton", [647, 397], [643, 329], () => game.goToRoom("town", -550));
        this.addPlace("dockButton", [579, 535], [519, 534], () => game.goToRoom("dock", -2940));
        this.addPlace("fortsButton", [864, 185], [838, 181], () => game.goToRoom("forts", -240));
        this.addPlace("bergButton", [1045, 123], [1043, 123], () => game.goToRoom("berg", -1000));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }
}

export class Mission7Inventory extends MissionInventory {
    create() {
        super.create();
        const [phone] = this.slots;

        // phoneRinging
        this.phoneRinging = this.addLoop(phone.x, phone.y, "ringing", 76);
        this.phoneRinging.visible = false;
    }

    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        const { heldItem } = this.game;
        if(heldItem === ITEMS.magnet && ON_MAGNET[slotItem] != null) {
            this.takeOut(slot, ON_MAGNET[slotItem]);
            return;
        }

        if(slotItem === ITEMS.magnet && ON_MAGNET[heldItem] != null) {
            this.swapWithSlot(slot, ITEMS.nothing, ON_MAGNET[heldItem]);
            this.playSound("placeobject");

            return;
        }

        super.useItem(slot, slotItem);
    }

    dropOnEmpty(slot) {
        const spring = OFF_MAGNET[this.game.heldItem];
        if(spring == null) {
            super.dropOnEmpty(slot);
            return;
        }

        this.swapWithSlot(slot, ITEMS.magnet, spring);
        this.playSound("placeobject");
        this.game.inventoryNum += 1;
    }
}

export class Mission7ShellLayer extends MissionLayer {
    create() {
        // bucketFilm
        this.bucketFilm = this.add.sprite(0, 0, "bucketFilm/0001");
        this.bucketFilm.visible = false;

        // Creating animations starts here
        this.createSequence("bucketFilm", 1, FILLED_FRAME);
        // Creating animations ends here

        this.soundOnFrames(this.bucketFilm, "pop", 1, 125);
    }

    fillBucket(snow) {
        const { game, bucketFilm } = this;
        const pointer = this.scene.input.activePointer;
        game.lockControls(true);
        game.heldItem = ITEMS.nothing;
        bucketFilm.setPosition(pointer.x - 149, pointer.y - 339);
        bucketFilm.visible = true;
        this.play(bucketFilm, 1, () => {
            bucketFilm.visible = false;
            game.lockControls(false);
            game.swapItem(ITEMS.nothing, snow);
        });
    }
}
