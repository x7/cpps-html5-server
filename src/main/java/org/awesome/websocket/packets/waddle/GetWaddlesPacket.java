package org.awesome.websocket.packets.waddle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_WADDLES, old = true, inServer = true)
public class GetWaddlesPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String room = packet.getText("room");
        packet.reply("get_waddles", Map.of("room", room, "waddles", WaddleManager.getWaddles(packet.server(), room)));
    }
}
