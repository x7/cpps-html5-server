import packetRegistry from "./packetRegistry";
import * as packets from '../topics.js'

// Packets below this
import { receiveJoinRoomPacket } from "./world/joinRoomPacket.js";
import { receiveLeaveRoomPacket } from "./world/leaveRoomPacket.js";
import { receiveMovementPacket} from "./penguin/movementPacket.js";
import { receiveAddPlayerPacket } from "./world/addPlayerPacket.js";
import { receiveChatPacket } from "./world/chatPacket.js";
import { receivePlayAnimationPacket } from "./penguin/playAnimationPacket.js";
import { receiveStopAnimationPacket } from "./penguin/stopAnimationPacket.js";
import { receiveThrowSnowballPacket } from "./penguin/throwSnowballPacket.js";
import { receiveDisconnectPacket } from "./world/disconnectPacket.js";
import { receiveUpdateClothingPacket } from "./penguin/updateClothingPacket.js";
import { receiveUpdateWaddlePacket } from "./world/waddlePacket.js";
import { receiveUpdateTablePacket } from "./world/tablePacket.js";

// Handles registering all packet events
export function registerPackets() {
    packetRegistry.addPacket(packets.CLIENT_LEAVE_ROOM, receiveLeaveRoomPacket);
    packetRegistry.addPacket(packets.CLIENT_MOVE_TOPIC, receiveMovementPacket);
    packetRegistry.addPacket(packets.CLIENT_ADD_PLAYER, receiveAddPlayerPacket);
    packetRegistry.addPacket(packets.CLIENT_CHAT, receiveChatPacket);
    packetRegistry.addPacket(packets.CLIENT_PLAY_ANIMATION, receivePlayAnimationPacket);
    packetRegistry.addPacket(packets.CLIENT_STOP_ANIMATION, receiveStopAnimationPacket);
    packetRegistry.addPacket(packets.CLIENT_THROW_SNOWBALL, receiveThrowSnowballPacket);
    packetRegistry.addPacket(packets.CLIENT_DISCONNECT, receiveDisconnectPacket);
    packetRegistry.addPacket(packets.CLIENT_UPDATE_CLOTHING, receiveUpdateClothingPacket);
    packetRegistry.addPacket(packets.CLIENT_UPDATE_WADDLE, receiveUpdateWaddlePacket);
    packetRegistry.addPacket(packets.CLIENT_UPDATE_TABLE, receiveUpdateTablePacket);
}