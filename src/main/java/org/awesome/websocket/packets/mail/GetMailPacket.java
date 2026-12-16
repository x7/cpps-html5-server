package org.awesome.websocket.packets.mail;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.mail.MailManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_MAIL, old = true)
public class GetMailPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        packet.reply("mail", Map.of("mail", MailManager.getMail(packet.world(), packet.userId())));
    }
}
