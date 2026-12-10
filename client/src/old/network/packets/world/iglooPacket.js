import { getSceneManager } from "../../../main.js";
import { PACKET_BUY_IGLOO_ITEM, PACKET_GET_FURNITURE_LIST, PACKET_GET_IGLOO_LIST, PACKET_IGLOO_LOCK, PACKET_UPDATE_IGLOO, PACKET_UPDATE_IGLOO_FURNITURE, PACKET_UPDATE_IGLOO_MUSIC } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { showIglooList } from "../../../game/scenes/interfaces/igloo/iglooMapHelper.js";
import { setFurnitureList } from "../../../game/scenes/interfaces/igloo/iglooEditorHelper.js";
import { SCENE_IGLOO_EDITOR, SCENE_INTERFACE_IGLOO_MAP, SCENE_ROOM_IGLOO } from "../../../game/scenes/sceneNames.js";
import { updateIgloo } from "../../../game/scenes/world/rooms/igloo/iglooRoomHelper.js";
import { getIglooRoom } from "../../../../shared/game/igloo/iglooHelper.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { handleBuyResponse, showBuyIglooItemError, showBuyIglooItemPrompt } from "../../../game/scenes/prompt/buyItemHelper.js";

export function sendIglooLockPacket(locked) {
    sendGatewayPacket(PACKET_IGLOO_LOCK, { "locked": locked });
}

export function sendGetIglooListPacket() {
    sendGatewayPacket(PACKET_GET_IGLOO_LIST);
}

export function sendGetFurnitureListPacket() {
    sendGatewayPacket(PACKET_GET_FURNITURE_LIST);
}

export function sendUpdateIglooPacket(iglooId) {
    sendGatewayPacket(PACKET_UPDATE_IGLOO, { "igloo_id": iglooId });
}

export function sendUpdateIglooMusicPacket(musicId) {
    sendGatewayPacket(PACKET_UPDATE_IGLOO_MUSIC, { "music_id": musicId });
}

export function sendUpdateIglooFurniturePacket(furniture) {
    sendGatewayPacket(PACKET_UPDATE_IGLOO_FURNITURE, { "furniture": furniture });
}

export function sendBuyIglooItemPacket(type, itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_IGLOO_ITEM, { "type": type, "item_id": itemId, "confirm": confirm });
}

export function receiveBuyIglooItemPacket(response) {
    handleBuyResponse(parsePacket(response.body), showBuyIglooItemError, showBuyIglooItemPrompt);
}

export function receiveIglooListPacket(response) {
    const packet = parsePacket(response.body);
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_IGLOO_MAP)) {
        return;
    }

    showIglooList(sceneManager.get(SCENE_INTERFACE_IGLOO_MAP), packet.igloos);
}

export function receiveIglooUpdatePacket(response) {
    const packet = parsePacket(response.body);
    const sceneManager = getSceneManager();
    if(ClientPenguin.getClient().getCurrentRoom() !== getIglooRoom(packet.owner) || !sceneManager.isActive(SCENE_ROOM_IGLOO)) {
        return;
    }

    updateIgloo(sceneManager.get(SCENE_ROOM_IGLOO), packet.igloo);
}

export function receiveFurnitureListPacket(response) {
    const packet = parsePacket(response.body);
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_IGLOO_EDITOR)) {
        return;
    }

    setFurnitureList(sceneManager.get(SCENE_IGLOO_EDITOR), packet.furniture, packet.igloos);
}
