package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_INVENTORY, old = true)
public class GetInventoryPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        packet.reply("inventory", Map.of(
            "items", InventoryOperations.getInventory(packet.schema(), packet.userId()),
            "careItems", PuffleOperations.getCareItems(packet.schema(), packet.userId())
        ));
    }
}
