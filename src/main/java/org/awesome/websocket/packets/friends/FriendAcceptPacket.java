package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_ACCEPT, old = true, modern = true)
public class FriendAcceptPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null) {
            return;
        }

        String requester = friend.target().getUsername();
        if(!FriendOperations.takeRequest(friend.schema(), friend.userId(), friend.target().getId())) {
            return;
        }

        if(isFull(friend, friend.userId()) || isFull(friend, friend.target().getId())) {
            friend.send(messagingTemplate, friend.username(), "friend_error", Map.of("errorKey", ErrorKey.BUDDY_LIMIT.getKey()));
            return;
        }

        if(!FriendOperations.addFriend(friend.schema(), friend.userId(), friend.target().getId())) {
            return;
        }

        FriendOperations.takeRequest(friend.schema(), friend.target().getId(), friend.userId());

        Map<String, Object> added = FriendManager.createFriend(friend.world(), requester);
        added.put("accepted", false);
        friend.send(messagingTemplate, friend.username(), "friend_add", added);

        Map<String, Object> accepted = FriendManager.createFriend(friend.world(), friend.username());
        accepted.put("accepted", true);
        friend.send(messagingTemplate, requester, "friend_add", accepted);
    }

    private boolean isFull(FriendPacket friend, int userId) {
        return FriendOperations.countFriends(friend.schema(), userId) >= FriendManager.MAX_FRIENDS;
    }
}
