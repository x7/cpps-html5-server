package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_SNOW_INFO)
public class GetSnowInfoPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        packet.reply("card_snow", SnowManager.getInfo(packet.schema(), packet.findPenguin()));
    }
}
