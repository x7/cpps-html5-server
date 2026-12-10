package org.awesome.websocket.packets.igloo;

import org.awesome.database.operations.IglooInventoryOperations;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class IglooFurnitureValidator {
    private static final int MAX_ITEMS = 99;
    private static final int ROOM_WIDTH = 1520;
    private static final int ROOM_HEIGHT = 960;
    private static final int MAX_FRAME = 99;

    public static List<Map<String, Integer>> parse(String schema, int userId, Object placed) {
        if(!(placed instanceof List<?> list) || list.size() > MAX_ITEMS) {
            return null;
        }

        Map<Integer, Map<String, Integer>> owned = new HashMap<>();
        for(Map<String, Integer> item : IglooInventoryOperations.getFurniture(schema, userId)) {
            owned.put(item.get("id"), item);
        }

        List<Map<String, Integer>> furniture = new ArrayList<>();
        Map<Integer, Integer> used = new HashMap<>();
        for(Object entry : list) {
            Map<String, Integer> item = parseItem(entry, owned);
            if(item == null) {
                return null;
            }

            int count = used.merge(item.get("id"), 1, Integer::sum);
            if(count > owned.get(item.get("id")).get("quantity")) {
                return null;
            }

            furniture.add(item);
        }

        return furniture;
    }

    private static Map<String, Integer> parseItem(Object entry, Map<Integer, Map<String, Integer>> owned) {
        if(!(entry instanceof Map<?, ?> raw)) {
            return null;
        }

        Map<String, Object> data = (Map<String, Object>) raw;
        Integer id = IglooUpdatePacket.getInt(data, "id");
        Integer x = IglooUpdatePacket.getInt(data, "x");
        Integer y = IglooUpdatePacket.getInt(data, "y");
        Integer rotation = IglooUpdatePacket.getInt(data, "rotation");
        Integer frame = IglooUpdatePacket.getInt(data, "frame");
        if(id == null || x == null || y == null || rotation == null || frame == null || !owned.containsKey(id)) {
            return null;
        }

        boolean valid = x >= 0 && x <= ROOM_WIDTH && y >= 0 && y <= ROOM_HEIGHT && inRange(rotation) && inRange(frame);
        if(!valid) {
            return null;
        }

        Map<String, Integer> item = new HashMap<>();
        item.put("id", id);
        item.put("x", x);
        item.put("y", y);
        item.put("rotation", rotation);
        item.put("frame", frame);
        item.put("placement", owned.get(id).get("placement"));

        return item;
    }

    private static boolean inRange(int frame) {
        return frame >= 1 && frame <= MAX_FRAME;
    }
}
