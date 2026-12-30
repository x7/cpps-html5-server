import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { refreshCoinTexts, showBuyPuffleItemPrompt, showPuffleItemBought } from "../../../game/scenes/prompt/buyItemHelper";
import eventEmitter from "../../../util/eventEmitter";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper";
import { refreshPaperDoll } from "../../../game/scenes/interfaces/playercard/playerCardDoll.js";
import { PACKET_PUFFLE } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";
import { getRoomPlayer, removeMyPuffle, setCareItems, setMyPuffles, updateMyPuffle } from "../../../game/puffles/puffleHelper";
import { handlePuffleDig } from "../../../game/puffles/puffleDigHelper.js";
import { handlePuffleMeal } from "../../../game/puffles/puffleMealHelper.js";
import { handleGoldBerry } from "../../../game/quests/goldBerryHelper.js";
import { handlePuffleStation } from "../../../game/puffles/puffleStatsBar.js";
import { handlePuffleTrick } from "../../../game/puffles/puffleTrickHelper";
import { addRoomPuffle, getCareFrame, getOwnerPuffleScene, getPuffleRoomScene, removeRoomPuffle } from "../../../game/puffles/puffleRoomHelper";

export function sendPufflePacket(action, data) {
    sendGatewayPacket(PACKET_PUFFLE, { action, ...data });
}

export function sendPuffleActionPacket(puffleId, action, data) {
    sendPufflePacket(action, { puffle_id: puffleId, ...data });
}

function receivePufflesPacket(response) {
    setMyPuffles(parsePacket(response.body));
    eventEmitter.emit("my-walking-puffle");
}

function receivePuffleNamePacket(response) {
    eventEmitter.emit("puffle-name", parsePacket(response.body));
}

function receiveAdoptPufflePacket(response) {
    const packet = parsePacket(response.body);
    updateCoins(packet.coins);
    if(packet.success) {
        updateMyPuffle(packet.puffle);
        setCareItems(packet.items);
    }

    eventEmitter.emit("puffle-adopted", packet);
}

function receivePuffleItemsPacket(response) {
    const packet = parsePacket(response.body);
    setCareItems(packet.items);
    updateCoins(packet.coins);
    if(packet.errorKey != null) {
        displayError({ key: packet.errorKey });
    }

    if(packet.bought != null) {
        showPuffleItemBought(packet.bought);
    }

    eventEmitter.emit("puffle-items");
}

function receivePuffleBuyInfoPacket(response) {
    showBuyPuffleItemPrompt(parsePacket(response.body));
}

function receivePuffleUpdatePacket(response) {
    const packet = parsePacket(response.body);
    if(packet.errorKey != null) {
        displayError({ key: packet.errorKey, replacements: { "%number%": packet.max, "%type%": "this item" } });
        return;
    }

    updateCoins(packet.coins);
    syncMyPuffles(packet);
    UPDATE_HANDLERS[packet.action]?.(packet);
    eventEmitter.emit("puffle-update", packet);
}

function receivePuffleTrickPacket(response) {
    handlePuffleTrick(parsePacket(response.body));
}

function receivePuffleDigPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.owner === ClientPenguin.getClient().getUsername()) {
        updateCoins(packet.coins);
    }

    handlePuffleDig(packet);
}

function receivePuffleMovePacket(response) {
    const packet = parsePacket(response.body);
    getOwnerPuffleScene(packet.owner)?.puffles.get(packet.puffle_id)?.moveTo(packet.x, packet.y);
}

const UPDATE_HANDLERS = {
    walk: handleWalk,
    frame: (packet) => getRoomPuffle(packet)?.showFrame(packet.frame),
    care: handleCare,
    play: handleCare,
    rest: handleCare,
    hat: handleHat,
    eat: handlePuffleMeal,
    station: handlePuffleStation,
    gold_berry: handleGoldBerry,
    swap: handleSwap,
    return: handleReturn
};

function handleWalk(packet) {
    const puffle = packet.puffle;
    setPlayerPuffle(packet.owner, puffle.walking ? puffle : null);

    removeRoomPuffle(getOwnerPuffleScene(packet.owner), puffle.id);
    addOwnerPuffle(packet.owner, puffle);
    if(packet.previous != null) {
        addOwnerPuffle(packet.owner, packet.previous);
    }
}

function handleCare(packet) {
    handleHat(packet);
    const frame = getCareFrame(packet);
    if(frame != null) {
        getRoomPuffle(packet)?.showFrame(frame);
    }
}

function handleHat(packet) {
    const puffle = packet.puffle;
    getRoomPuffle(packet)?.setStats(puffle);
    if(puffle.walking) {
        setPlayerPuffle(packet.owner, puffle);
    }
}

function handleSwap(packet) {
    removeRoomPuffle(getOwnerPuffleScene(packet.owner), packet.puffle_id);
    addOwnerPuffle(packet.owner, packet.puffle);
}

function handleReturn(packet) {
    removeRoomPuffle(getOwnerPuffleScene(packet.owner), packet.puffle_id);
    if(packet.puffle.walking) {
        setPlayerPuffle(packet.owner, null);
    }
}

function addOwnerPuffle(owner, puffle) {
    const scene = getPuffleRoomScene(owner, puffle.backyard);
    if(scene == null || puffle.walking) {
        return;
    }

    addRoomPuffle(scene, puffle);
}

function syncMyPuffles(packet) {
    if(packet.owner !== ClientPenguin.getClient().getUsername()) {
        return;
    }

    if(packet.action === "return") {
        removeMyPuffle(packet.puffle_id);
        return;
    }

    updateMyPuffle(packet.puffle);
    if(packet.previous != null) {
        updateMyPuffle(packet.previous);
    }
}

function getRoomPuffle(packet) {
    return getPuffleRoomScene(packet.owner, packet.puffle.backyard)?.puffles.get(packet.puffle_id);
}

function setPlayerPuffle(username, puffle) {
    getRoomPlayer(username)?.setPuffle(puffle);
    const playerCard = getOpenPlayerCard(username);
    if(playerCard != null) {
        refreshPaperDoll(playerCard);
    }

    if(username === ClientPenguin.getClient().getUsername()) {
        eventEmitter.emit("my-walking-puffle");
    }
}

function updateCoins(coins) {
    if(coins == null) {
        return;
    }

    ClientPenguin.getClient().setCoins(coins);
    refreshCoinTexts();
}

export const PUFFLE_QUEUES = {
    "puffles": receivePufflesPacket,
    "puffle_name": receivePuffleNamePacket,
    "adopt_puffle": receiveAdoptPufflePacket,
    "puffle_items": receivePuffleItemsPacket,
    "puffle_buy_info": receivePuffleBuyInfoPacket,
    "puffle_update": receivePuffleUpdatePacket,
    "puffle_move": receivePuffleMovePacket,
    "puffle_trick": receivePuffleTrickPacket,
    "puffle_dig": receivePuffleDigPacket
};
