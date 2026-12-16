package org.awesome.websocket.packets.table;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.tables.TableManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_TABLE, old = true, inServer = true)
public class LeaveTablePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        TableManager.leaveTable(packet.world(), packet.username());
    }
}
