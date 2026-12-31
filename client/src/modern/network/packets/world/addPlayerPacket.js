import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { Penguin } from "../../../game/penguin/penguin";
import { roomManager } from "../../../game/rooms/roomManager";
import { rememberMascot } from "../../../../shared/game/penguin/mascots.js";
import { isCurrentRoom, parsePacket } from "../packetUtil";

export function receiveAddPlayerPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.username === ClientPenguin.getClient().getUsername() || !isCurrentRoom(packet)) {
        return;
    }

    addServerPlayer(roomManager.getRoom(), packet);
}

export function addServerPlayer(room, data) {
    rememberMascot(data.username);
    room.removeByUsername(data.username);
    if(!room.isSpawned()) {
        room.addWaiting(data);
        return;
    }

    const penguin = new Penguin(data.username);
    penguin.setOutfit(data.color, data.items);
    penguin.setMember(data.member ?? true);
    penguin.setMembershipBadge(data.membershipBadge);
    penguin.setPuffle(data.puffle);
    room.addPlayer(penguin, data.x, data.y);

    const animation = data.animation;
    if(animation != null) {
        penguin.playAnimation(animation.animationKey, animation.body, animation.overlay);
    }
}

export function spawnWaitingPlayers(room) {
    for(const data of room.takeWaiting()) {
        addServerPlayer(room, data);
    }
}
