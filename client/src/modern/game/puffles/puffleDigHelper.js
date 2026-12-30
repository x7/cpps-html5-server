import { getSceneManager } from "../../main";
import { SCENE_INTERFACE_FIRST_DIG } from "../scenes/sceneNames";
import { showTreasureNotice } from "../scenes/interfaces/puffle/treasureNoticeHelper";
import { getRoomPlayer, TREASURE_CLOTHING, TREASURE_COINS, TREASURE_FURNITURE, TREASURE_NUGGETS } from "./puffleHelper";
import { getTreasureIcon } from "./treasureIcon.js";

let digListeners = [];

export function onDigStateChange(listener) {
    digListeners.push(listener);
}

export function offDigStateChange(listener) {
    digListeners = digListeners.filter((other) => other !== listener);
}

export function handlePuffleDig(packet) {
    const penguin = getRoomPlayer(packet.owner);
    if(!packet.found || penguin == null) {
        return;
    }

    const isMine = penguin.isLocalPlayer();
    if(isMine && packet.treasure === TREASURE_COINS) {
        setDigEnabled(false);
    }

    const showNotice = () => {
        if(isMine) {
            showTreasureNotice(packet);
        }
    };

    const finish = () => {
        if(isMine) {
            finishMyDig(packet);
        }
    };

    if(!penguin.walkingPuffle.isShown()) {
        showNotice();
        finish();
        return;
    }

    const dig = {
        treasure: getDigAnimation(packet),
        icon: getTreasureIcon(packet),
        coins: packet.treasure === TREASURE_COINS ? packet.quantity : null,
        onNearlyDone: showNotice
    };
    penguin.walkingPuffle.playDig(dig, finish);
}

function finishMyDig(packet) {
    setDigEnabled(true);
    if(packet.first) {
        getSceneManager().launch(SCENE_INTERFACE_FIRST_DIG);
    }
}

export function setDigEnabled(enabled) {
    for(const listener of digListeners) {
        listener(enabled);
    }
}

function getDigAnimation(packet) {
    if(packet.treasure === TREASURE_COINS) {
        return "coins";
    }

    if(packet.treasure === TREASURE_NUGGETS) {
        return "nugget";
    }

    if(packet.treasure === TREASURE_FURNITURE) {
        return "treasure";
    }

    return packet.treasure === TREASURE_CLOTHING && packet.member ? "treasure" : "box";
}
