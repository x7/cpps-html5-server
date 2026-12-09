import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getColorTint } from "../../../game/penguin/penguin.js";
import { getOpenScene } from "../../../game/scenes/sceneHelper.js";
import { SCENE_INTERFACE, SCENE_INTERFACE_STAMP_BOOK } from "../../../game/scenes/sceneNames.js";
import { findStamp, setOwnedStamps, showRecentStamps } from "../../../../shared/game/scenes/stampbook/stampbookHelper.js";
import { queueStampEarned } from "../../../../shared/game/scenes/stampbook/stampEarnedHelper.js";
import stampsData from "../../../game/gamedata/interfaces/stamps.json";
import { PACKET_GET_RECENT_STAMPS, PACKET_GET_STAMPS } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

function isUser(a, b) {
    return a?.toLowerCase() === b?.toLowerCase();
}

export function sendGetStampsPacket(username) {
    sendGatewayPacket(PACKET_GET_STAMPS, { "target": username });
}

export function sendGetRecentStampsPacket() {
    sendGatewayPacket(PACKET_GET_RECENT_STAMPS);
}

export function receiveStampEarnedPacket(response) {
    const packet = parsePacket(response.body);
    const stamp = findStamp(stampsData.categories, packet.stamp_id);
    if(!ClientPenguin.getClient().addStamp(packet.stamp_id) || stamp == null) {
        return;
    }

    queueStampEarned(getOpenScene(SCENE_INTERFACE), stamp);
}

export function receiveStampsPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    if(isUser(packet.username, client.getUsername())) {
        client.setStamps(packet.stamps);
    }

    const book = getOpenScene(SCENE_INTERFACE_STAMP_BOOK);
    if(book != null && isUser(book.username, packet.username)) {
        setOwnedStamps(book, packet.stamps);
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
    if(!isUser(scene.username, client.getUsername())) {
        setOwnedStamps(scene, []);
        sendGetStampsPacket(scene.username);

        return;
    }

    setOwnedStamps(scene, client.getStamps());
    sendGetRecentStampsPacket();
}
