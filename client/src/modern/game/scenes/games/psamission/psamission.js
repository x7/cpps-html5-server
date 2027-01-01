import { MISSION_1 } from "../../../../../shared/game/scenes/games/psamission/mission1/mission";
import { MISSION_2 } from "../../../../../shared/game/scenes/games/psamission/mission2/mission";
import { MISSION_3 } from "../../../../../shared/game/scenes/games/psamission/mission3/mission";
import { MISSION_4 } from "../../../../../shared/game/scenes/games/psamission/mission4/mission";
import { MISSION_5 } from "../../../../../shared/game/scenes/games/psamission/mission5/mission";
import { MISSION_6 } from "../../../../../shared/game/scenes/games/psamission/mission6/mission";
import { MISSION_7 } from "../../../../../shared/game/scenes/games/psamission/mission7/mission";
import { MISSION_8 } from "../../../../../shared/game/scenes/games/psamission/mission8/mission";
import { MISSION_9 } from "../../../../../shared/game/scenes/games/psamission/mission9/mission";
import { MISSION_10 } from "../../../../../shared/game/scenes/games/psamission/mission10/mission";
import { MISSION_11 } from "../../../../../shared/game/scenes/games/psamission/mission11/mission";
import { PsaMissionScene } from "../../../../../shared/game/scenes/games/psamission/psaMission";
import { sendMissionRoomPacket, sendPsaRewardPacket } from "../../../../network/packets/world/drillsPacket";
import { getColorTint } from "../../../penguin/penguinClothing";
import { buyItem } from "../../prompt/buyItemHelper";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_CATALOG_EPF, SCENE_GAME_PSA_MISSION_1, SCENE_GAME_PSA_MISSION_2, SCENE_GAME_PSA_MISSION_3, SCENE_GAME_PSA_MISSION_4, SCENE_GAME_PSA_MISSION_5, SCENE_GAME_PSA_MISSION_6, SCENE_GAME_PSA_MISSION_7, SCENE_GAME_PSA_MISSION_8, SCENE_GAME_PSA_MISSION_9, SCENE_GAME_PSA_MISSION_10, SCENE_GAME_PSA_MISSION_11, SCENE_INTERFACE_PSA_MISSIONS } from "../../sceneNames";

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

    sendRoom(room) {
        sendMissionRoomPacket(this.mission.number, room);
    }

    finish(medals) {
        const client = this.getClient();
        sendPsaRewardPacket(this.mission.number, medals > 30);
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

export class PsaMission6Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_6, MISSION_6);
    }
}

export class PsaMission7Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_7, MISSION_7);
    }
}

export class PsaMission8Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_8, MISSION_8);
    }
}

export class PsaMission9Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_9, MISSION_9);
    }
}

export class PsaMission10Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_10, MISSION_10);
    }
}

export class PsaMission11Scene extends ModernPsaMissionScene {
    constructor() {
        super(SCENE_GAME_PSA_MISSION_11, MISSION_11);
    }
}
