package org.awesome.websocket.packets.mail;

import io.jsonwebtoken.Claims;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.mail.MailManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_MAIL, old = true)
public class GetMailPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), jwt.get("username").toString());
        if(penguin == null) {
            return;
        }

        messagingTemplate.convertAndSendToUser(world.getUser(penguin.getUsername()), "/queue/mail", Map.of("mail", MailManager.getMail(world, penguin.getId())));
    }
}
