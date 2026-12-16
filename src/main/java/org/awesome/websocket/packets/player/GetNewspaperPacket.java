package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_NEWSPAPER, old = true)
public class GetNewspaperPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        packet.reply("newspaper", Map.of("read", PenguinOperations.isNewspaperRead(packet.schema(), packet.userId())));
    }
}
