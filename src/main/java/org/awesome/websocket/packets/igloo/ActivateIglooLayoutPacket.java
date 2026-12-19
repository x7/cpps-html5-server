package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.ACTIVATE_IGLOO_LAYOUT)
public class ActivateIglooLayoutPacket extends IglooLayoutPacket {
    @Override
    protected boolean update(Packet packet) {
        return packet.isMember() && IglooLayoutOperations.setActive(packet.schema(), packet.userId(), packet.getNumber("layout_id", 0));
    }
}
