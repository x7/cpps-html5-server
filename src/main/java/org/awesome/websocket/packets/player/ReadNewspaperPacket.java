package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.READ_NEWSPAPER, old = true)
public class ReadNewspaperPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinOperations.setNewspaperRead(packet.schema(), packet.userId());
    }
}
