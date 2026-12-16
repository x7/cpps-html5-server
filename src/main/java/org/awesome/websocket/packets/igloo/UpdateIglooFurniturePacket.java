package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO_FURNITURE, old = true, modern = false)
public class UpdateIglooFurniturePacket extends IglooUpdatePacket {
    @Override
    protected boolean update(Packet packet) {
        List<Map<String, Integer>> furniture = IglooFurnitureValidator.readFurniture(packet);
        if(furniture == null) {
            return false;
        }

        IglooOperations.setFurniture(packet.schema(), packet.userId(), furniture);

        return true;
    }
}
