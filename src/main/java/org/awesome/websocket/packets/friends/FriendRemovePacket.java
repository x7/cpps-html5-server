package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FRIEND_REMOVE, old = true, modern = true)
public class FriendRemovePacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf()) {
            return;
        }

        removeFriend(friend, messagingTemplate);
    }

    static void removeFriend(FriendPacket friend, SimpMessagingTemplate messagingTemplate) {
        if(!FriendOperations.removeFriend(friend.schema(), friend.userId(), friend.target().getId())) {
            return;
        }

        String target = friend.target().getUsername();
        friend.send(messagingTemplate, friend.username(), "friend_remove", Map.of("username", target));
        friend.send(messagingTemplate, target, "friend_remove", Map.of("username", friend.username()));
    }
}
