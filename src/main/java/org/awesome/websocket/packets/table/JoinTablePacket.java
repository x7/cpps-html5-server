package org.awesome.websocket.packets.table;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.tables.TableManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_TABLE, old = true, inServer = true)
public class JoinTablePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        TableManager.joinTable(packet.server(), packet.username(), packet.getNumber("table", 0));
    }
}
