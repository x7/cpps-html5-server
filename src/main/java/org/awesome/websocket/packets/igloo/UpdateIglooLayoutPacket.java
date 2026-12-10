package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO_LAYOUT, old = false, modern = true)
public class UpdateIglooLayoutPacket extends IglooLayoutPacket {
    private static final Set<Integer> MUSIC = Set.of(0, 3, 8, 28, 55, 56, 57, 58, 101, 222, 242, 342, 351, 506, 596);
    private static final Map<String, String> ITEM_TYPES = Map.of("building", "igloo", "location", "location", "flooring", "floor");
    private static final Map<String, Integer> DEFAULTS = Map.of(
        "building", IglooLayoutOperations.DEFAULT_BUILDING,
        "location", IglooLayoutOperations.DEFAULT_LOCATION,
        "flooring", IglooLayoutOperations.DEFAULT_FLOORING
    );

    @Override
    protected boolean apply(GameWorld world, int userId, Map<String, Object> data) {
        Integer layoutId = getLayoutId(data);
        Integer music = getInt(data, "music");
        if(layoutId == null || music == null || !MUSIC.contains(music)) {
            return false;
        }

        Map<String, Integer> values = new HashMap<>();
        values.put("music", music);
        for(String key : ITEM_TYPES.keySet()) {
            Integer itemId = getInt(data, key);
            if(itemId == null || !isOwned(world.getSchema(), userId, key, itemId)) {
                return false;
            }

            values.put(key, itemId);
        }

        List<Map<String, Integer>> furniture = IglooFurnitureValidator.parse(world.getSchema(), userId, data.get("furniture"));
        if(furniture == null) {
            return false;
        }

        try {
            return IglooLayoutOperations.updateLayout(world.getSchema(), userId, layoutId, values, furniture);
        } catch (Exception error) {
            System.out.println("Error saving igloo layout " + layoutId + " for user " + userId + ": " + error);
            return false;
        }
    }

    private boolean isOwned(String schema, int userId, String key, int itemId) {
        if(DEFAULTS.get(key) == itemId) {
            return true;
        }

        return IglooInventoryOperations.getOwnedIds(schema, userId, ITEM_TYPES.get(key)).contains(itemId);
    }
}
