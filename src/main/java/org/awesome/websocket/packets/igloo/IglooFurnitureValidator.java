package org.awesome.websocket.packets.igloo;

import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.websocket.packets.Packet;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class IglooFurnitureValidator {
    private static final int MAX_ITEMS = 99;
    private static final int ROOM_WIDTH = 1520;
    private static final int ROOM_HEIGHT = 960;
    private static final int MAX_FRAME = 99;

    public static List<Map<String, Integer>> readFurniture(Packet packet) {
        if(!(packet.data().get("furniture") instanceof List<?> placedItems) || placedItems.size() > MAX_ITEMS) {
            return null;
        }

        Map<Integer, Map<String, Object>> ownedItems = new HashMap<>();
        for(Map<String, Object> ownedItem : IglooInventoryOperations.getFurniture(packet.schema(), packet.userId())) {
            ownedItems.put((Integer) ownedItem.get("id"), ownedItem);
        }

        List<Map<String, Integer>> furniture = new ArrayList<>();
        Map<Integer, Integer> usedItems = new HashMap<>();
        for(Object placedItem : placedItems) {
            Map<String, Integer> item = readItem(placedItem);
            Map<String, Object> ownedItem = item == null ? null : ownedItems.get(item.get("id"));
            if(ownedItem == null || usedItems.merge(item.get("id"), 1, Integer::sum) > (Integer) ownedItem.get("quantity")) {
                return null;
            }

            item.put("placement", (Integer) ownedItem.get("placement"));
            furniture.add(item);
        }

        return furniture;
    }

    private static Map<String, Integer> readItem(Object placedItem) {
        if(!(placedItem instanceof Map<?, ?> values)) {
            return null;
        }

        Map<String, Integer> item = new HashMap<>();
        for(String key : List.of("id", "x", "y", "rotation", "frame")) {
            if(!(values.get(key) instanceof Number number)) {
                return null;
            }

            item.put(key, number.intValue());
        }

        boolean valid = isBetween(item.get("x"), 0, ROOM_WIDTH) && isBetween(item.get("y"), 0, ROOM_HEIGHT)
            && isBetween(item.get("rotation"), 1, MAX_FRAME) && isBetween(item.get("frame"), 1, MAX_FRAME);

        return valid ? item : null;
    }

    private static boolean isBetween(int value, int min, int max) {
        return value >= min && value <= max;
    }
}
