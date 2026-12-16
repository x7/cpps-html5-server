package org.awesome.websocket.packets.stamps;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.StampOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_RECENT_STAMPS, old = true)
public class GetRecentStampsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        packet.reply("recent_stamps", Map.of("stamps", StampOperations.takeRecentStamps(packet.schema(), packet.userId())));
    }
}
