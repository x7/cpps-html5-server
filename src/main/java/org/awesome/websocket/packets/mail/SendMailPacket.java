package org.awesome.websocket.packets.mail;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.mail.MailManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SEND_MAIL, old = true)
public class SendMailPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null || !(data.get("postcard_id") instanceof Number postcardId)) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String schema = world.getSchema();
        PenguinData sender = PenguinOperations.getPenguinByUsername(schema, player.username());
        if(sender == null) {
            return;
        }

        PenguinData recipient = PenguinOperations.getPenguinByUsername(schema, String.valueOf(data.get("target")));
        String error = MailManager.sendPostcard(world, sender, recipient, postcardId.intValue(), messagingTemplate);
        PenguinData after = PenguinOperations.getPenguinByUsername(schema, sender.getUsername());

        Map<String, Object> response = new HashMap<>();
        response.put("success", error == null);
        response.put("coins", after == null ? sender.getCoins() : after.getCoins());
        if(error != null) {
            response.put("error", error);
        }

        messagingTemplate.convertAndSendToUser(world.getUser(sender.getUsername()), "/queue/send_mail", response);
    }
}
