package org.awesome.websocket.packets.mail;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.mail.MailManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SEND_MAIL, old = true)
public class SendMailPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData sender = packet.findPenguin();
        Integer postcardId = packet.getNumber("postcard_id");
        if(sender == null || postcardId == null) {
            return;
        }

        PenguinData recipient = PenguinOperations.getPenguinByUsername(packet.schema(), packet.getText("target"));
        String error = MailManager.sendPostcard(packet.world(), sender, recipient, postcardId);

        Map<String, Object> response = new HashMap<>();
        response.put("success", error == null);
        response.put("coins", packet.findPenguin().getCoins());
        if(error != null) {
            response.put("error", error);
        }

        packet.reply("send_mail", response);
    }
}
