import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { roomManager } from "../../../game/rooms/roomManager";
import { displayLoading, removeLoading } from "../../../game/scenes/loading/loadingHelper";
import { SCENE_INTERFACE_CHAT_LOG, SCENE_MAP } from "../../../game/scenes/sceneNames";
import { PACKET_JOIN_ROOM } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { addServerPlayer, spawnWaitingPlayers } from "./addPlayerPacket.js";
import { clearChatLog, refreshEpfPhoneIcon } from "../../../game/scenes/interfaces/interfaceHelper.js";
import eventEmitter from "../../../util/eventEmitter.js";
import { getSceneManager } from "../../../main.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { NOT_MEMBER } from "../../../game/scenes/error/errorTypes.js";
import { showMembersOnly } from "../../../../shared/game/membership/membership.js";
import { saveRoomPenguin } from "../../../../shared/game/login/savedPenguins.js";
import { getRoomScene } from "../../../../shared/game/igloo/iglooHelper.js";
import { closeEpfPhone } from "../../../game/scenes/interfaces/epfphone/epfphoneHelper.js";

let afterRoomJoin = null;
let joiningRoom = null;

export function receiveJoinRoomPacket(response) {
    joiningRoom = null;
    const packet = parsePacket(response.body);

    if(!packet.success) {
        removeLoading({
            currentScene: getSceneManager().getCurrentScene(),
            goToScene: null,
            goToSceneText: null,
            callback: () => showJoinError(packet.errorKey)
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
    saveRoomPenguin(roomData.color, roomData.items);
    penguin.setMember(roomData.member ?? true);
    penguin.setMembershipBadge(roomData.membershipBadge);
    penguin.setCoins(roomData.coins);
    penguin.setEpfMedals(roomData.epfMedals, roomData.epfCareerMedals);
    penguin.setEpfAgent(roomData.epfAgent);
    penguin.setElitePuffleWhistle(roomData.elitePuffleWhistle);
    closeEpfPhone();
    refreshEpfPhoneIcon();
    penguin.setUsernameVerified(roomData.penguin.usernameVerified);
    penguin.setPuffle(roomData.puffle);
    clearChatLog(getSceneManager().get(SCENE_INTERFACE_CHAT_LOG));
    roomManager.setRoom(roomName);
    const room = roomManager.getRoom();
    penguin.setCurrentRoom(roomName);
    for(const player of players) {
        addServerPlayer(room, player);
    }

    removeLoading({
        currentScene: getSceneManager().getCurrentScene(),
        goToScene: getRoomScene(roomName),
        goToSceneText: `Joining ${roomData.roomDisplayName}`,
        goToSceneData: { "players": players, "igloo": roomData.igloo, "puffles": roomData.puffles, "pins": roomData.pins },
        callback: null
    });

    room.addClient(penguin);

    eventEmitter.off("scene-spawn-player-event");
    eventEmitter.once("scene-spawn-player-event", (scene) => {
        penguin.createPenguin(scene, roomX, roomY);
        spawnWaitingPlayers(room);
        runRoomJoinCallback();
    });
}

function showJoinError(errorKey) {
    if(errorKey === NOT_MEMBER) {
        showMembersOnly(getSceneManager().getCurrentScene(), "general");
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
    const sceneManager = getSceneManager();

    if(ClientPenguin.getClient().getCurrentRoom() === roomId) {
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
}
