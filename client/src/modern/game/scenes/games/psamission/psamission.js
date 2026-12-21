import { MISSION_1 } from "../../../../../shared/game/scenes/games/psamission/mission1/mission";
import { MISSION_2 } from "../../../../../shared/game/scenes/games/psamission/mission2/mission";
import { MISSION_3 } from "../../../../../shared/game/scenes/games/psamission/mission3/mission";
import { MISSION_4 } from "../../../../../shared/game/scenes/games/psamission/mission4/mission";
import { MISSION_5 } from "../../../../../shared/game/scenes/games/psamission/mission5/mission";
import { PsaMissionScene } from "../../../../../shared/game/scenes/games/psamission/psaMission";
import { sendPsaRewardPacket } from "../../../../network/packets/world/drillsPacket";
import { getColorTint } from "../../../penguin/penguinClothing";
import { buyItem } from "../../prompt/buyItemHelper";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_CATALOG_EPF, SCENE_GAME_PSA_MISSION_1, SCENE_GAME_PSA_MISSION_2, SCENE_GAME_PSA_MISSION_3, SCENE_GAME_PSA_MISSION_4, SCENE_GAME_PSA_MISSION_5, SCENE_INTERFACE_PSA_MISSIONS } from "../../sceneNames";

class ModernPsaMissionScene extends PsaMissionScene {
    init(data) {
        super.init(data);
        this.ownedItems = data?.ownedItems ?? [];
    }

    ownsItem(itemId) {
        return this.ownedItems.includes(itemId);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    buyItem(itemId) {
        buyItem(itemId);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }

    getPlayerColor() {
        return getColorTint(this.getClient().getColor());
    }

    finish(medals) {
        const client = this.getClient();
        sendPsaRewardPacket(medals > 30);
        client.setEpfMedals(client.getEpfMedals() + medals, client.getEpfCareerMedals() + medals);
    }

    openCatalog() {
        this.sceneManager.launch(SCENE_CATALOG_EPF);
    }

    leave(showMissions) {
        this.closeGame();
        if(showMissions) {
            this.sceneManager.launch(SCENE_INTERFACE_PSA_MISSIONS);
        }
    }
}

export class PsaMission1Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_1, MISSION_1);
    }
}

export class PsaMission2Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_2, MISSION_2);
    }
}

export class PsaMission3Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_3, MISSION_3);
    }
}

export class PsaMission4Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_4, MISSION_4);
    }
}

export class PsaMission5Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_5, MISSION_5);
    }
}
