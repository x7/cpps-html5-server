import packetRegistry from "./packetRegistry.js";
import * as packets from '../topics.js';
import { OLD_USER } from "../network.js";

// Packets below this
import { receiveJoinServerPacket } from "./world/joinServerPacket.js";
import { receiveJoinRoomPacket } from "./world/joinRoomPacket.js";
import { receiveLeaveRoomPacket } from "./world/leaveRoomPacket.js";
import { receiveMovementPacket } from "./penguin/movementPacket.js";
import { receiveAddPlayerPacket } from "./world/addPlayerPacket.js";
import { receiveChatPacket } from "./world/chatPacket.js";
import { receivePlayAnimationPacket } from "./penguin/playAnimationPacket.js";
import { receiveThrowSnowballPacket } from "./penguin/throwSnowballPacket.js";
import { receiveDisconnectPacket } from "./world/disconnectPacket.js";
import { receiveUpdateClothingPacket } from "./penguin/updateClothingPacket.js";
import { receiveInventoryPacket } from "./penguin/inventoryPacket.js";
import { receiveBuyItemPacket } from "./penguin/buyItemPacket.js";

const TOPIC_PACKETS = [
    [packets.CLIENT_LEAVE_ROOM, receiveLeaveRoomPacket],
    [packets.CLIENT_MOVE_TOPIC, receiveMovementPacket],
    [packets.CLIENT_ADD_PLAYER, receiveAddPlayerPacket],
    [packets.CLIENT_CHAT, receiveChatPacket],
    [packets.CLIENT_PLAY_ANIMATION, receivePlayAnimationPacket],
    [packets.CLIENT_THROW_SNOWBALL, receiveThrowSnowballPacket],
    [packets.CLIENT_DISCONNECT, receiveDisconnectPacket],
    [packets.CLIENT_UPDATE_CLOTHING, receiveUpdateClothingPacket]
];

const USER_PACKETS = {
    "join_server": receiveJoinServerPacket,
    "join_room": receiveJoinRoomPacket,
    "inventory": receiveInventoryPacket,
    "buy_item": receiveBuyItemPacket
};

// Handles registering all packet events
export function registerPackets() {
    for(const [topic, callback] of TOPIC_PACKETS) {
        packetRegistry.addPacket(topic, callback);
    }
}

export function subscribePackets(manager, username) {
    for(const [topic] of TOPIC_PACKETS) {
        manager.subscribe(topic);
    }

    for(const [queue, callback] of Object.entries(USER_PACKETS)) {
        manager.subscribeUserQueue(OLD_USER + username, queue, callback);
    }
}
