import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import ServerPenguin from "../../../game/penguin/serverPenguin";
import { roomManager } from "../../../game/rooms/roomManager";
import { isCurrentRoom, parsePacket } from "../packetUtil";

export function receiveAddPlayerPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.username === ClientPenguin.getClient().getUsername() || !isCurrentRoom(packet)) {
        return;
    }

    addServerPlayer(roomManager.getRoom(), packet);
}

export function addServerPlayer(room, data) {
    room.removeByUsername(data.username);
    if(!room.isSpawned()) {
        room.addWaiting(data);
        return;
    }

    const penguin = new ServerPenguin(data.username);
    penguin.setOutfit(data.color, data.items);
    penguin.setMember(data.member);
    penguin.setMembershipBadge(data.membershipBadge);
    penguin.setPuffle(data.puffle);
    room.addPlayer(penguin, data.x, data.y, false, room.getRoomName());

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
