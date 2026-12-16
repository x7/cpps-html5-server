package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_REQUEST, old = true)
public class FriendRequestPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf()) {
            return;
        }

        boolean online = FriendManager.isOnline(friend.world(), friend.targetName());
        if(!canRequest(friend, online) || !FriendOperations.addRequest(friend.schema(), friend.targetId(), friend.userId())) {
            return;
        }

        if(online) {
            friend.sendToTarget("friend_request", FriendManager.createPlayer(packet.findPenguin()));
        }
    }

    private boolean canRequest(FriendPacket friend, boolean online) {
        String schema = friend.schema();
        int userId = friend.userId();
        int targetId = friend.targetId();
        if(!online && friend.world() == GameWorld.OLD) {
            return false;
        }

        return !MascotManager.isMascot(friend.world(), friend.targetName())
            && !FriendOperations.isFriend(schema, userId, targetId)
            && !FriendOperations.isIgnored(schema, targetId, userId)
            && !FriendOperations.isIgnored(schema, userId, targetId)
            && FriendOperations.countFriends(schema, userId) < FriendManager.MAX_FRIENDS;
    }
}
