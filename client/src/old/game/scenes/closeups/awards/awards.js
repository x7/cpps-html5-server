import { AwardScene as SharedAwardScene } from "../../../../../shared/game/scenes/closeups/awards/awards.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closeHint, showHint } from "../../hintHelper.js";
import { buyItem } from "../../prompt/buyItemHelper.js";
import { SCENE_CLOSEUP_AWARD, SCENE_ROOM_EPF_RECRUITMENT } from "../../sceneNames.js";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger.js";

export class AwardScene extends SharedAwardScene {
    constructor() {
        super(SCENE_CLOSEUP_AWARD);
    }

    getNickname() {
        return ClientPenguin.getClient().getUsername();
    }

    ownsItem(itemId) {
        return ClientPenguin.getClient().ownsItem(itemId);
    }

    takeItem(itemId) {
        buyItem(itemId);
    }

    joinLobby() {
        onJoinRoomTrigger(this, SCENE_ROOM_EPF_RECRUITMENT);
    }

    showHint(x, y, text) {
        showHint(this, text, x, y);
    }

    closeHint() {
        closeHint(this);
    }
}
