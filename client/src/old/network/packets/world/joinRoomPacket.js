import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { hideLoading, showLoading, switchScene } from "../../../game/scenes/loading/loadingHelper.js";
import { getSceneManager } from "../../../main.js";
import { PACKET_JOIN_ROOM, PACKET_LEAVE_ROOM } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { saveRoomPenguin } from "../../../../shared/game/login/savedPenguins.js";

let joiningRoom = null;

export function receiveJoinRoomPacket(response) {
    joiningRoom = null;
    const packet = parsePacket(response.body);
    const current = getSceneManager().getCurrentScene();

    if(!packet.success) {
        hideLoading(current, () => {
            displayError({ key: packet.errorKey });
        });
        return;
    }

    const roomData = packet.data;
    const client = ClientPenguin.getClient();
    const leaving = client.getCurrentRoom();
    if(leaving != null) {
        sendGatewayPacket(PACKET_LEAVE_ROOM, { "room_id": leaving });
    }

    client.setColor(roomData.color);
    client.setMember(roomData.member);
    client.setItems(roomData.items);
    saveRoomPenguin(roomData.color, roomData.items);
    client.setCoins(roomData.coins);
    client.setCurrentRoom(roomData.room);

    switchScene(current, roomData.room, `Joining ${roomData.roomDisplayName}`, { x: roomData.x, y: roomData.y, players: roomData.users });
}

export function sendJoinRoomPacket(roomId, x = null, y = null) {
    if(joiningRoom != null) {
        return;
    }

    const scene = getSceneManager().getCurrentScene();

    joiningRoom = roomId;
    showLoading(scene, "Joining " + (scene.sceneManager.get(roomId)?.roomName ?? ""));
    sendGatewayPacket(PACKET_JOIN_ROOM, { "room_id": roomId, "x": x, "y": y });
}
