import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getColorTint } from "../../../game/penguin/penguinClothing";
import { getSceneManager } from "../../../main.js";
import { getOpenScene } from "../../../game/scenes/sceneHelper";
import { SCENE_GAME_CARD_JITSU_SNOW, SCENE_INTERFACE_STAMP_BOOK, SCENE_INTERFACE_STAMP_EARNED } from "../../../game/scenes/sceneNames";
import { isSameUsername } from "../../../../shared/game/penguin/displayNames.js";
import { showRecentStamps } from "../../../../shared/game/scenes/stampbook/recentStamps.js";
import { setOwnedStamps } from "../../../../shared/game/scenes/stampbook/stampbookHelper.js";
import { setCover } from "../../../../shared/game/scenes/stampbook/stampbookCover.js";
import { findStamp } from "../../../../shared/game/scenes/stampbook/stampCounts.js";
import { queueStampEarned } from "../../../../shared/game/scenes/stampbook/stampEarnedHelper.js";
import { setGameStamps } from "../../../../shared/game/minigames/gameStamps.js";
import stampsData from "../../../game/gamedata/interfaces/stamps.json";
import { PACKET_EARN_STAMP, PACKET_GET_RECENT_STAMPS, PACKET_GET_STAMPBOOK_COVER, PACKET_GET_STAMPS, PACKET_SET_STAMPBOOK_COVER } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendGetStampsPacket(username) {
    sendGatewayPacket(PACKET_GET_STAMPS, { "target": username });
}

export function sendEarnStampPacket(stampId) {
    sendGatewayPacket(PACKET_EARN_STAMP, { "stamp_id": stampId });
}

export function sendGetRecentStampsPacket() {
    sendGatewayPacket(PACKET_GET_RECENT_STAMPS);
}

export function sendGetStampbookCoverPacket(username) {
    sendGatewayPacket(PACKET_GET_STAMPBOOK_COVER, { "target": username });
}

export function sendSetStampbookCoverPacket(cover) {
    sendGatewayPacket(PACKET_SET_STAMPBOOK_COVER, cover);
}

setGameStamps({
    sendEarnStamp: sendEarnStampPacket,
    getStamps: () => ClientPenguin.getClient().getStamps()
});

export function receiveStampbookCoverPacket(response) {
    const packet = parsePacket(response.body);
    const book = getOpenScene(SCENE_INTERFACE_STAMP_BOOK);
    if(book == null || book.editing || !isSameUsername(book.username, packet.username)) {
        return;
    }

    setCover(book, packet);
}

export function receiveStampEarnedPacket(response) {
    const packet = parsePacket(response.body);
    const stamp = findStamp(stampsData.categories, packet.stamp_id);
    if(!ClientPenguin.getClient().addStamp(packet.stamp_id) || stamp == null) {
        return;
    }

    if(getSceneManager().isActive(SCENE_GAME_CARD_JITSU_SNOW)) {
        return;
    }

    queueStampEarned(getSceneManager(), SCENE_INTERFACE_STAMP_EARNED, stamp);
}

export function receiveStampsPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    if(isSameUsername(packet.username, client.getUsername())) {
        client.setStamps(packet.stamps);
    }

    const book = getOpenScene(SCENE_INTERFACE_STAMP_BOOK);
    if(book != null && isSameUsername(book.username, packet.username)) {
        setOwnedStamps(book, packet.stamps, packet.pins);
    }
}

export function receiveRecentStampsPacket(response) {
    const packet = parsePacket(response.body);
    const book = getOpenScene(SCENE_INTERFACE_STAMP_BOOK);
    if(book == null) {
        return;
    }

    showRecentStamps(book, packet.stamps);
}

export function loadStampBook(scene) {
    const client = ClientPenguin.getClient();
    scene.polaroidTint = getColorTint(client.getColor());
    sendGetStampbookCoverPacket(scene.username);
    sendGetStampsPacket(scene.username);
    if(!isSameUsername(scene.username, client.getUsername())) {
        setOwnedStamps(scene, []);
        return;
    }

    setOwnedStamps(scene, client.getStamps());
    sendGetRecentStampsPacket();
}
