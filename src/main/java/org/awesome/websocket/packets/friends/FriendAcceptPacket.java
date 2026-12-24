package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_ACCEPT, old = true)
public class FriendAcceptPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || !FriendOperations.hasRequest(friend.schema(), friend.userId(), friend.targetId())) {
            return;
        }

        ErrorKey error = findError(friend);
        if(error != null) {
            friend.reply("friend_error", Map.of("errorKey", error.getKey()));
            friend.reply("friend_request", FriendManager.createPlayer(friend.target()));
            return;
        }

        if(!FriendOperations.addFriend(friend.schema(), friend.userId(), friend.targetId())) {
            return;
        }

        FriendOperations.takeRequest(friend.schema(), friend.userId(), friend.targetId());
        FriendOperations.takeRequest(friend.schema(), friend.targetId(), friend.userId());

        Map<String, Object> newFriend = FriendManager.createFriend(friend.world(), friend.username(), friend.targetName());
        newFriend.put("accepted", false);
        friend.reply("friend_add", newFriend);

        Map<String, Object> acceptedFriend = FriendManager.createFriend(friend.world(), friend.targetName(), friend.username());
        acceptedFriend.put("accepted", true);
        friend.sendToTarget("friend_add", acceptedFriend);
    }

    private ErrorKey findError(FriendPacket friend) {
        if(isFull(friend, friend.userId())) {
            return ErrorKey.BUDDY_LIMIT;
        }

        return isFull(friend, friend.targetId()) ? ErrorKey.BUDDY_LIMIT_OTHER : null;
    }

    private boolean isFull(FriendPacket friend, int userId) {
        return FriendOperations.countFriends(friend.schema(), userId) >= FriendManager.MAX_FRIENDS;
    }
}
