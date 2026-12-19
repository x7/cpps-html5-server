package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.ADD_IGLOO_LAYOUT)
public class AddIglooLayoutPacket extends IglooLayoutPacket {
    @Override
    protected boolean update(Packet packet) {
        return packet.isMember() && IglooLayoutOperations.addLayout(packet.schema(), packet.userId());
    }
}
