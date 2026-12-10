package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO_FURNITURE, old = true, modern = false)
public class UpdateIglooFurniturePacket extends IglooUpdatePacket {
    @Override
    protected boolean apply(GameWorld world, int userId, Map<String, Object> data) {
        List<Map<String, Integer>> furniture = IglooFurnitureValidator.parse(world.getSchema(), userId, data.get("furniture"));
        if(furniture == null) {
            return false;
        }

        try {
            IglooOperations.setFurniture(world.getSchema(), userId, furniture);
        } catch (Exception error) {
            System.out.println("Error saving igloo furniture for user " + userId + ": " + error);
            return false;
        }

        return true;
    }
}
