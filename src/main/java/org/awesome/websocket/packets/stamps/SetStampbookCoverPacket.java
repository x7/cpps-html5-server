package org.awesome.websocket.packets.stamps;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.StampOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SET_STAMPBOOK_COVER, old = true)
public class SetStampbookCoverPacket implements PacketHandler {
    private static final int COLOURS = 6;
    private static final int HIGHLIGHTS_PER_COLOUR = 3;
    private static final int PATTERNS = 6;
    private static final int CLASPS = 6;
    private static final int MAX_ITEMS = 6;
    private static final List<String> ITEM_FIELDS = List.of("id", "x", "y", "rotation", "depth");

    @Override
    public void handle(Packet packet) {
        int colour = packet.getNumber("colour", 0);
        int highlight = packet.getNumber("highlight", 0);
        int pattern = packet.getNumber("pattern", -1);
        int clasp = packet.getNumber("clasp", 0);
        if(!packet.isMember()) {
            packet.replyError(ErrorKey.NOT_MEMBER);
            return;
        }

        List<Map<String, Integer>> items = readItems(packet);
        if(items == null || !isValidStyle(colour, highlight, pattern, clasp)) {
            packet.replyError(ErrorKey.STAMPBOOK_COVER_NOT_SAVED);
            return;
        }

        StampOperations.saveCover(packet.schema(), packet.userId(), colour, highlight, pattern, clasp, JsonUtil.toJson(items));
    }

    private static boolean isValidStyle(int colour, int highlight, int pattern, int clasp) {
        if(colour < 1 || colour > COLOURS || pattern < 0 || pattern > PATTERNS || clasp < 1 || clasp > CLASPS) {
            return false;
        }

        int firstHighlight = (colour - 1) * HIGHLIGHTS_PER_COLOUR + 1;

        return highlight >= firstHighlight && highlight < firstHighlight + HIGHLIGHTS_PER_COLOUR;
    }

    private static List<Map<String, Integer>> readItems(Packet packet) {
        if(!(packet.data().get("items") instanceof List<?> list) || list.size() > MAX_ITEMS) {
            return null;
        }

        Set<Integer> owned = Set.copyOf(StampOperations.getStamps(packet.schema(), packet.userId()));
        List<Map<String, Integer>> items = new ArrayList<>();
        for(Object entry : list) {
            Map<String, Integer> item = readItem(entry);
            if(item == null || !owned.contains(item.get("id"))) {
                return null;
            }

            items.add(item);
        }

        return items;
    }

    private static Map<String, Integer> readItem(Object entry) {
        if(!(entry instanceof Map<?, ?> fields)) {
            return null;
        }

        Map<String, Integer> item = new LinkedHashMap<>();
        for(String field : ITEM_FIELDS) {
            if(!(fields.get(field) instanceof Number number)) {
                return null;
            }

            item.put(field, number.intValue());
        }

        return item;
    }
}
