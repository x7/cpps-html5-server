package org.awesome.websocket.packets.table;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.tables.TableManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.TABLE_MOVE, old = true, inServer = true)
public class TableMovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        TableManager.playMove(packet.world(), packet.username(), packet.getNumber("move", -1));
    }
}
