package org.awesome.websocket.packets;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.auth.PlayerTokens;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.Map;

@Controller
public class VerifyPacket {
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
            Logger.log(LogType.WARN, "PACKET FAILED " + packetType + " bad token for " + player.getName());
            return;
        }

        Logger.packetIn(player.getName(), packetType, data);
        PacketRegistry.handlePacket(packetType, new Packet(player, data));
    }
}
