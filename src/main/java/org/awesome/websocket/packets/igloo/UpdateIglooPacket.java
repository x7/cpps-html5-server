package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.IglooOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO, old = true, modern = false)
public class UpdateIglooPacket extends IglooUpdatePacket {
    @Override
    protected boolean update(Packet packet) {
        Integer iglooId = packet.getNumber("igloo_id");
        if(iglooId == null) {
            return false;
        }

        if(iglooId != IglooOperations.DEFAULT_TYPE && !IglooInventoryOperations.getOwnedIds(packet.schema(), packet.userId(), "igloo").contains(iglooId)) {
            return false;
        }

        IglooOperations.setType(packet.schema(), packet.userId(), iglooId);

        return true;
    }
}
