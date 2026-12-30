package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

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
        boolean mascot = MascotManager.isMascot(friend.world(), friend.targetName());
        if(!canRequest(friend, online, mascot)) {
            return;
        }

        if(mascot) {
            addMascot(packet, friend);
            return;
        }

        if(!FriendOperations.addRequest(friend.schema(), friend.targetId(), friend.userId())) {
            return;
        }

        if(online) {
            friend.sendToTarget("friend_request", FriendManager.createPlayer(packet.findPenguin()));
        }
    }

    private void addMascot(Packet packet, FriendPacket friend) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        if(room == null || room.getPlayer(friend.targetName()) == null) {
            return;
        }

        if(!FriendOperations.addMascot(friend.schema(), friend.userId(), friend.targetId())) {
            return;
        }

        FriendOperations.takeRequest(friend.schema(), friend.userId(), friend.targetId());
        Map<String, Object> newFriend = FriendManager.createFriend(friend.world(), friend.username(), friend.targetName());
        newFriend.put("accepted", true);
        friend.reply("friend_add", newFriend);
    }

    private boolean canRequest(FriendPacket friend, boolean online, boolean mascot) {
        String schema = friend.schema();
        int userId = friend.userId();
        int targetId = friend.targetId();
        if(friend.world() == GameWorld.OLD && (!online || mascot)) {
            return false;
        }

        return !FriendOperations.isFriend(schema, userId, targetId)
            && !FriendOperations.isIgnored(schema, targetId, userId)
            && !FriendOperations.isIgnored(schema, userId, targetId)
            && FriendOperations.countFriends(schema, userId) < FriendManager.MAX_FRIENDS;
    }
}
