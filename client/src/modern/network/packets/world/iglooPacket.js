import { getSceneManager } from "../../../main";
import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { PACKET_ACTIVATE_IGLOO_LAYOUT, PACKET_ADD_IGLOO_LAYOUT, PACKET_BUY_IGLOO_ITEM, PACKET_GET_FURNITURE_LIST, PACKET_GET_IGLOO_LAYOUTS, PACKET_GET_IGLOO_LIST, PACKET_LOCK_IGLOO_LAYOUT, PACKET_REMOVE_IGLOO_LAYOUT, PACKET_UPDATE_IGLOO_LAYOUT } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";
import { SCENE_IGLOO_EDITOR, SCENE_INTERFACE_IGLOO_MAP, SCENE_ROOM_IGLOO } from "../../../game/scenes/sceneNames";
import { getIglooRoom } from "../../../../shared/game/igloo/iglooHelper";
import { updateIgloo } from "../../../game/scenes/world/rooms/igloo/iglooRoomHelper";
import { setIglooInventory } from "../../../game/scenes/interfaces/igloo/iglooInventory";
import { setIglooLayouts } from "../../../game/scenes/interfaces/igloo/iglooViewerHelper";
import { showBuyIglooItemResult } from "../../../game/scenes/prompt/buyItemHelper";
import { showIglooMapList } from "../../../game/scenes/interfaces/igloo/iglooMapHelper";

export function sendGetFurnitureListPacket() {
    sendGatewayPacket(PACKET_GET_FURNITURE_LIST);
}

export function sendBuyIglooItemPacket(type, itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_IGLOO_ITEM, { "type": type, "item_id": itemId, "confirm": confirm });
}

export function sendGetIglooLayoutsPacket() {
    sendGatewayPacket(PACKET_GET_IGLOO_LAYOUTS);
}

export function sendUpdateIglooLayoutPacket(layout) {
    sendGatewayPacket(PACKET_UPDATE_IGLOO_LAYOUT, {
        "layout_id": layout.id,
        "building": layout.building,
        "location": layout.location,
        "flooring": layout.flooring,
        "music": layout.music,
        "furniture": layout.furniture
    });
}

export function sendAddIglooLayoutPacket() {
    sendGatewayPacket(PACKET_ADD_IGLOO_LAYOUT);
}

export function sendRemoveIglooLayoutPacket(layoutId) {
    sendGatewayPacket(PACKET_REMOVE_IGLOO_LAYOUT, { "layout_id": layoutId });
}

export function sendActivateIglooLayoutPacket(layoutId) {
    sendGatewayPacket(PACKET_ACTIVATE_IGLOO_LAYOUT, { "layout_id": layoutId });
}

export function sendLockIglooLayoutPacket(layoutId, locked) {
    sendGatewayPacket(PACKET_LOCK_IGLOO_LAYOUT, { "layout_id": layoutId, "locked": locked });
}

export function sendGetIglooListPacket() {
    sendGatewayPacket(PACKET_GET_IGLOO_LIST);
}

export function receiveBuyIglooItemPacket(response) {
    const packet = parsePacket(response.body);
    showBuyIglooItemResult(packet);

    const editor = getActiveScene(SCENE_IGLOO_EDITOR);
    if(packet.bought && editor?.iglooEditor.visible) {
        sendGetFurnitureListPacket();
    }
}

export function receiveFurnitureListPacket(response) {
    const editor = getActiveScene(SCENE_IGLOO_EDITOR);
    if(editor == null) {
        return;
    }

    setIglooInventory(editor, parsePacket(response.body));
}

export function receiveIglooLayoutsPacket(response) {
    const editor = getActiveScene(SCENE_IGLOO_EDITOR);
    if(editor == null) {
        return;
    }

    setIglooLayouts(editor, parsePacket(response.body).layouts);
}

export function receiveIglooListPacket(response) {
    const iglooMap = getActiveScene(SCENE_INTERFACE_IGLOO_MAP);
    if(iglooMap == null) {
        return;
    }

    showIglooMapList(iglooMap, parsePacket(response.body));
}

export function receiveIglooUpdatePacket(response) {
    const packet = parsePacket(response.body);
    const room = getActiveScene(SCENE_ROOM_IGLOO);
    if(room == null || ClientPenguin.getClient().getCurrentRoom() !== getIglooRoom(packet.owner)) {
        return;
    }

    updateIgloo(room, packet.igloo);
}

export const IGLOO_QUEUES = {
    "buy_igloo_item": receiveBuyIglooItemPacket,
    "furniture_list": receiveFurnitureListPacket,
    "igloo_layouts": receiveIglooLayoutsPacket,
    "igloo_list": receiveIglooListPacket,
    "igloo_update": receiveIglooUpdatePacket
};

function getActiveScene(key) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(key)) {
        return null;
    }

    return sceneManager.get(key);
}
