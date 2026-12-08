package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.game.friends.FriendManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_REQUEST, old = true, modern = false)
public class FriendRequestPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf()) {
            return;
        }

        String target = friend.target().getUsername();
        if(!FriendManager.isOnline(friend.world(), target)) {
            return;
        }

        if(FriendOperations.isFriend(friend.schema(), friend.userId(), friend.target().getId())) {
            return;
        }

        if(FriendOperations.countFriends(friend.schema(), friend.userId()) >= FriendManager.MAX_FRIENDS) {
            return;
        }

        FriendManager.addRequest(friend.username(), target);
        friend.send(messagingTemplate, target, "friend_request", Map.of("username", friend.username()));
    }
}
