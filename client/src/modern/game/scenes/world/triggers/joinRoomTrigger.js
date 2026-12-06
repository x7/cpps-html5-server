import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";

export function onJoinRoomTrigger(room, x, y) {
    sendJoinRoomPacket(room, x, y);
}
