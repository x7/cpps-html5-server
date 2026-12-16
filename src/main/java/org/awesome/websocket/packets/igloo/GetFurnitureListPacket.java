package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_FURNITURE_LIST, old = true)
public class GetFurnitureListPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String schema = packet.schema();
        int userId = packet.userId();
        packet.reply("furniture_list", Map.of(
            "furniture", IglooInventoryOperations.getFurniture(schema, userId),
            "igloos", IglooInventoryOperations.getOwnedIds(schema, userId, "igloo"),
            "floors", IglooInventoryOperations.getOwnedIds(schema, userId, "floor"),
            "locations", IglooInventoryOperations.getOwnedIds(schema, userId, "location")
        ));
    }
}
