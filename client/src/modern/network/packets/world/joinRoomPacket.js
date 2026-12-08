import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import ServerPenguin from "../../../game/penguin/serverPenguin";
import { roomManager } from "../../../game/rooms/roomManager";
import { displayLoading, removeLoading } from "../../../game/scenes/loading/loadingHelper";
import { SCENE_INTERFACE_CHAT_LOG, SCENE_MAP } from "../../../game/scenes/sceneNames";
import { PACKET_JOIN_ROOM, PACKET_LEAVE_ROOM } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { clearChatLog } from "../../../game/scenes/interfaces/interfaceHelper.js";
import eventEmitter from "../../../util/eventEmitter.js";
import { getSceneManager } from "../../../main.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";

let joiningRoom = null;

export function receiveJoinRoomPacket(response) {
    joiningRoom = null;
    const packet = parsePacket(response.body);

    if(!packet.success) {
        removeLoading({
            currentScene: getSceneManager().getCurrentScene(),
            goToScene: null,
            goToSceneText: null,
            callback: () => {
                displayError({ key: packet.errorKey });
            }
        });
        return;
    }

    const roomData = packet.data;
    const roomName = roomData.room;
    const roomX = roomData.x;
    const roomY = roomData.y;
    const players = roomData.users;
    const penguin = ClientPenguin.getClient();

    penguin.setOutfit(roomData.color, roomData.items);
    penguin.setMember(roomData.member);
    penguin.setCoins(roomData.coins);
    clearChatLog(getSceneManager().get(SCENE_INTERFACE_CHAT_LOG));
    roomManager.setRoom(roomName);
    const room = roomManager.getRoom();
    penguin.setCurrentRoom(room.getRoomName());

    removeLoading({
        currentScene: getSceneManager().getCurrentScene(),
        goToScene: roomName,
        goToSceneText: `Joining ${roomData.roomDisplayName}`,
        goToSceneData: { "players": players },
        callback: null
    });

    room.addPlayer(penguin, roomX, roomY, true, room.getRoomName());

    eventEmitter.on("scene-spawn-player-event", (scene) => {
        penguin.createPenguin(scene, roomX, roomY);

        for(const player of players) {
            const serverPenguin = new ServerPenguin(player.username);
            serverPenguin.setOutfit(player.color, player.items);
            serverPenguin.setMember(player.member);
            room.addPlayer(serverPenguin, player.x, player.y, false, room.getRoomName());
            restoreAnimation(serverPenguin, player.animation);
        }

        eventEmitter.deleteEvent("scene-spawn-player-event");
    });
}

export function sendJoinRoomPacket(roomId, x = null, y = null) {
    const sceneManager = getSceneManager();

    // already here just close the map
    if(ClientPenguin.getClient().getCurrentRoom() == roomId) {
        if(sceneManager.isActive(SCENE_MAP)) {
            sceneManager.stop(SCENE_MAP);
        }

        return;
    }

    if(joiningRoom != null) {
        return;
    }

    joiningRoom = roomId;
    displayLoading(sceneManager.getCurrentScene(), "Loading Room");
    sendGatewayPacket(PACKET_JOIN_ROOM, { "room_id": roomId, "x": x, "y": y });
    sendGatewayPacket(PACKET_LEAVE_ROOM, { "room_id": sceneManager.getCurrentScene().scene.key });
}

function restoreAnimation(penguin, animation) {
    if(animation == null) {
        return;
    }

    penguin.playAnimation(animation.animationKey, animation.body, animation.overlay);
}
