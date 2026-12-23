import { PhoneInventory } from "../mission3/interface.js";
import { MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { MissionPhoneMessage } from "../missionSpeech.js";
import { ITEMS } from "./items.js";

export class Mission10Map extends MissionMap {
    createPlaces() {
        const { game } = this;
        this.addPlace("skiVillageButton", [476, 249], [456, 223], () => game.goToRoom("skivillage", -1140));
        this.addPlace("beachButton", [276, 350], [314, 363], () => game.goToRoom("beach", -340));
        this.addPlace("townButton", [651, 474], [589, 429], () => game.goToRoom("town", -550));
        this.addPlace("dockButton", [451, 528], [365, 497], () => game.goToRoom("dock", -2940));
        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }
}

export class Mission10Inventory extends PhoneInventory {
    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        super.useItem(slot, slotItem);
    }
}

export class Mission10PhoneMessage extends MissionPhoneMessage {
    createBubbles() {
        super.createBubbles();

        // jpgPhone
        const jpgPhone = this.add.sprite(271, 147, "jpgPhone/0001");

        // rookiePhone
        const rookiePhone = this.add.sprite(284, 121, "rookiePhone/0001");
        this.callers = { gPhone: this.avatar, jpgPhone: jpgPhone, rookiePhone: rookiePhone };
    }

    layout() {
        this.avatar = this.callers[this.game.talk.character];
        for(const caller of Object.values(this.callers)) {
            caller.visible = caller === this.avatar;
        }

        super.layout();
    }
}

export class Mission10ShellLayer extends MissionLayer {
    create() {
        // Creating animations starts here
        this.createAnimation("gPhone/0002", 75);
        this.createAnimation("jpgPhone/0002", 75);
        this.createAnimation("rookiePhone/0002", 75);
        // Creating animations ends here
    }
}
