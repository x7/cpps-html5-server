import { getSceneManager } from "../../../main.js";
import { SCENE_INTERFACE } from "../../../game/scenes/sceneNames.js";
import { PACKET_GET_NEWSPAPER, PACKET_READ_NEWSPAPER } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendGetNewspaperPacket() {
    sendGatewayPacket(PACKET_GET_NEWSPAPER);
}

export function sendReadNewspaperPacket() {
    sendGatewayPacket(PACKET_READ_NEWSPAPER);
}

export function receiveNewspaperPacket(response) {
    const packet = parsePacket(response.body);
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE)) {
        return;
    }

    sceneManager.get(SCENE_INTERFACE).newspaperNew.visible = !packet.read;
}
