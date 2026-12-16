package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIST, old = true, modern = false, inServer = true)
public class GetIglooListPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        packet.reply("igloo_list", Map.of("igloos", packet.server().getRoomManager().getOpenIgloos()));
    }
}
