package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.MODERATOR_PLAYER, old = true, modern = true)
public class ModeratorPlayerPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || !PenguinOperations.isModerator(friend.schema(), friend.username())) {
            return;
        }

        friend.send(messagingTemplate, friend.username(), "moderator_player", Map.of("id", friend.target().getId()));
    }
}
