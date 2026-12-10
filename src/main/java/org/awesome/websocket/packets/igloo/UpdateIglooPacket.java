package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.IglooOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO, old = true, modern = false)
public class UpdateIglooPacket extends IglooUpdatePacket {
    @Override
    protected boolean apply(GameWorld world, int userId, Map<String, Object> data) {
        Integer iglooId = getInt(data, "igloo_id");
        if(iglooId == null) {
            return false;
        }

        boolean owned = iglooId == IglooOperations.DEFAULT_TYPE || IglooInventoryOperations.getOwnedIds(world.getSchema(), userId, "igloo").contains(iglooId);
        if(!owned) {
            return false;
        }

        IglooOperations.setType(world.getSchema(), userId, iglooId);

        return true;
    }
}
