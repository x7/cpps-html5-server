package org.awesome.websocket.packets;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.auth.PlayerTokens;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.user.SimpUserRegistry;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@Controller
public class VerifyPacket {
    private static final String PLAYER_KEY = "player";

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private SimpUserRegistry userRegistry;

    @MessageMapping("/gateway")
    public void onGatewayReceive(@Payload Map<String, Object> packet, Principal principal) {
        if(!(principal instanceof PlayerPrincipal player) || !(packet.get("data") instanceof Map<?, ?>)) {
            return;
        }

        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(!(data.get("packet_type") instanceof String packetType) || packetType.isBlank()) {
            return;
        }

        if(!player.equals(PlayerTokens.readAccessToken(String.valueOf(data.get("token"))))) {
            System.out.println("PACKET FAILED " + packetType + " bad token for " + player.getName());
            return;
        }

        Map<String, Object> penguin = new HashMap<>();
        penguin.put("username", player.username());
        penguin.put("id", player.id());
        data.put("penguin", penguin);
        data.put(PLAYER_KEY, player);

        PacketRegistry.getPacketResponse(packetType, packet, player.world(), messagingTemplate, userRegistry);
    }

    public static PlayerPrincipal getPlayer(Map<String, Object> data) {
        if(data.get(PLAYER_KEY) instanceof PlayerPrincipal player) {
            return player;
        }

        return null;
    }

    public static String getPacketUsername(Map<String, Object> data) {
        PlayerPrincipal player = getPlayer(data);
        if(player == null) {
            return null;
        }

        return player.username();
    }
}
