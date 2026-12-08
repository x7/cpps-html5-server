package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

// for the player card of someone who isnt in your room or online
@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_PLAYER, old = true, modern = false)
public class GetPlayerPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null) {
            return;
        }

        PenguinData target = friend.target();
        Map<String, Object> response = new HashMap<>();
        response.put("username", target.getUsername());
        response.put("color", target.getColor());
        response.put("member", target.isMember());
        response.put("items", target.getItems());
        friend.send(messagingTemplate, friend.username(), "player", response);
    }
}
