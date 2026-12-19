package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO_LAYOUT)
public class UpdateIglooLayoutPacket extends IglooLayoutPacket {
    private static final Set<Integer> MUSIC = Set.of(0, 3, 8, 28, 55, 56, 57, 58, 101, 222, 242, 342, 351, 506, 596);
    private static final int NO_BUILDING = 0;
    private static final Map<String, String> ITEM_TYPES = Map.of("building", "igloo", "location", "location", "flooring", "floor");
    private static final Map<String, Integer> DEFAULT_ITEMS = Map.of(
        "building", IglooLayoutOperations.DEFAULT_BUILDING,
        "location", IglooLayoutOperations.DEFAULT_LOCATION,
        "flooring", IglooLayoutOperations.DEFAULT_FLOORING
    );

    @Override
    protected boolean update(Packet packet) {
        Integer layoutId = packet.getNumber("layout_id");
        Integer music = packet.getNumber("music");
        List<Map<String, Integer>> furniture = IglooFurnitureValidator.readFurniture(packet);
        if(layoutId == null || music == null || !MUSIC.contains(music) || furniture == null) {
            return false;
        }

        Map<String, Integer> layout = new HashMap<>(Map.of("music", music));
        for(String part : ITEM_TYPES.keySet()) {
            Integer itemId = packet.getNumber(part);
            if(itemId == null || !isOwned(packet, part, itemId)) {
                return false;
            }

            layout.put(part, itemId);
        }

        return IglooLayoutOperations.updateLayout(packet.schema(), packet.userId(), layoutId, layout, furniture);
    }

    private boolean isOwned(Packet packet, String part, int itemId) {
        if(part.equals("building") && itemId == NO_BUILDING) {
            return true;
        }

        return DEFAULT_ITEMS.get(part) == itemId || IglooInventoryOperations.getOwnedIds(packet.schema(), packet.userId(), ITEM_TYPES.get(part)).contains(itemId);
    }
}
