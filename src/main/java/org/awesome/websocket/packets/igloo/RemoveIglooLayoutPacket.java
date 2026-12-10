package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.REMOVE_IGLOO_LAYOUT, old = false, modern = true)
public class RemoveIglooLayoutPacket extends IglooLayoutPacket {
    @Override
    protected boolean apply(GameWorld world, int userId, Map<String, Object> data) {
        Integer layoutId = getLayoutId(data);

        return layoutId != null && IglooLayoutOperations.removeLayout(world.getSchema(), userId, layoutId);
    }
}
