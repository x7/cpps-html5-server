import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { NOT_MEMBER } from "../../../game/scenes/error/errorTypes.js";
import { showMembersOnly } from "../../../../shared/game/membership/membership.js";
import { hideLoading, showLoading, switchScene } from "../../../game/scenes/loading/loadingHelper.js";
import { getSceneManager } from "../../../main.js";
import { PACKET_JOIN_ROOM, PACKET_LEAVE_ROOM } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { saveRoomPenguin } from "../../../../shared/game/login/savedPenguins.js";
import { getRoomScene } from "../../../../shared/game/igloo/iglooHelper.js";
import { clearChatLog } from "../../../game/scenes/interfaces/chatlog/chatLogHelper.js";
import { closeEpfPhone, refreshEpfPhoneIcon } from "../../../game/scenes/interfaces/epfphone/epfphoneHelper.js";

let afterRoomJoin = null;
let joiningRoom = null;

export function receiveJoinRoomPacket(response) {
    joiningRoom = null;
    const packet = parsePacket(response.body);
    const current = getSceneManager().getCurrentScene();

    if(!packet.success) {
        hideLoading(current, () => showJoinError(current, packet.errorKey));
        return;
    }

    const roomData = packet.data;
    const client = ClientPenguin.getClient();
    const leaving = client.getCurrentRoom();
    if(leaving != null && leaving !== roomData.room) {
        sendGatewayPacket(PACKET_LEAVE_ROOM, { "room_id": leaving });
    }

    client.setColor(roomData.color);
    client.setMember(roomData.member);
    client.setMembershipBadge(roomData.membershipBadge);
    client.setItems(roomData.items);
    saveRoomPenguin(roomData.color, roomData.items);
    client.setCoins(roomData.coins);
    client.setEpfAgent(roomData.epfAgent);
    client.setEpfMedals(roomData.epfMedals, roomData.epfCareerMedals);
    client.setFieldOp(roomData.fieldOp);
    client.setOnFieldOpSpot(false);
    client.setCurrentRoom(roomData.room);
    clearChatLog();
    closeEpfPhone();
    refreshEpfPhoneIcon();

    const scene = getRoomScene(roomData.room);
    getSceneManager().get(scene).waitingPlayers = roomData.users;
    getSceneManager().get(scene).events.once("sceneReady", runRoomJoinCallback);

    switchScene(current, scene, `Joining ${roomData.roomDisplayName}`, { x: roomData.x, y: roomData.y, igloo: roomData.igloo, puffles: roomData.puffles, pins: roomData.pins });
}

function showJoinError(scene, errorKey) {
    if(errorKey === NOT_MEMBER) {
        showMembersOnly(scene, "general");
        return;
    }

    displayError({ key: errorKey });
}

export function runAfterRoomJoin(callback) {
    afterRoomJoin = callback;
}

function runRoomJoinCallback() {
    const callback = afterRoomJoin;
    afterRoomJoin = null;
    callback?.();
}

export function isJoiningRoom() {
    return joiningRoom != null;
}

export function sendJoinRoomPacket(roomId, x = null, y = null) {
    if(joiningRoom != null) {
        return;
    }

    const scene = getSceneManager().getCurrentScene();

    joiningRoom = roomId;
    showLoading(scene, "Joining " + (scene.sceneManager.get(getRoomScene(roomId))?.roomName ?? ""));
    sendGatewayPacket(PACKET_JOIN_ROOM, { "room_id": roomId, "x": x, "y": y });
}
