package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.HiddenPin;
import org.awesome.dto.ItemType;
import org.awesome.game.items.Pins;

import java.util.List;
import java.util.Map;

public class PinOperations {
    private static final String IS_HIDDEN_NOW = "CURRENT_DATE BETWEEN starts_on AND ends_on";

    public static List<Map<String, Object>> getRoomPins(String schema, String room) {
        String sql = "SELECT item_id AS id, x, y FROM hidden_pins WHERE room = ? AND " + IS_HIDDEN_NOW + " ORDER BY hidden_pins.id";

        return Query.getAll(schema, sql, Query::readColumns, room);
    }

    public static boolean isHidden(String schema, String room, int itemId) {
        String sql = "SELECT COUNT(*) FROM hidden_pins WHERE room = ? AND item_id = ? AND " + IS_HIDDEN_NOW;

        return Query.getInt(schema, sql, 0, room, itemId) > 0;
    }

    public static List<Map<String, Object>> getPlayerPins(String schema, int userId) {
        String sql = """
            SELECT items.id, items.name, items.type, items.member, COALESCE(
                items.released,
                (SELECT MIN(starts_on) FROM hidden_pins WHERE item_id = items.id AND starts_on <= CURRENT_DATE),
                inventory.obtained_at::date
            )::text AS released
            FROM inventory JOIN items ON items.id = inventory.item_id
            WHERE inventory.user_id = ? AND inventory.type = ? ORDER BY released, items.id
        """;
        List<Map<String, Object>> items = Query.getAll(schema, sql, Query::readColumns, userId, ItemType.PIN.getId());

        return items.stream().filter(PinOperations::isPin).toList();
    }

    public static List<Map<String, Object>> getAllPins(String schema) {
        List<Map<String, Object>> items = Query.getAll(schema, "SELECT id, name, type FROM items WHERE type = ? ORDER BY id DESC", Query::readColumns, ItemType.PIN.getId());

        return items.stream().filter(PinOperations::isPin).toList();
    }

    private static boolean isPin(Map<String, Object> item) {
        return Pins.isPin((int) item.get("id"), (int) item.get("type"));
    }

    public static List<Map<String, Object>> getHiddenPins(String schema) {
        String sql = """
            SELECT hidden_pins.id, item_id, name, room, x, y, starts_on::text, ends_on::text,
            CASE WHEN starts_on > CURRENT_DATE THEN 'planned' WHEN ends_on < CURRENT_DATE THEN 'over' ELSE 'hidden' END AS status
            FROM hidden_pins JOIN items ON items.id = item_id
            ORDER BY starts_on DESC, hidden_pins.id DESC
        """;

        return Query.getAll(schema, sql, Query::readColumns);
    }

    public static boolean addPin(String schema, HiddenPin pin) {
        String sql = "INSERT INTO hidden_pins (item_id, room, x, y, starts_on, ends_on) VALUES (?, ?, ?, ?, ?, ?)";

        return Query.update(schema, sql, pin.itemId(), pin.room(), pin.x(), pin.y(), pin.startsOn(), pin.endsOn()) > 0;
    }

    public static boolean editPin(String schema, int id, HiddenPin pin) {
        String sql = "UPDATE hidden_pins SET item_id = ?, room = ?, x = ?, y = ?, starts_on = ?, ends_on = ? WHERE id = ?";

        return Query.update(schema, sql, pin.itemId(), pin.room(), pin.x(), pin.y(), pin.startsOn(), pin.endsOn(), id) > 0;
    }

    public static Integer deletePin(String schema, int id) {
        return Query.getFirst(schema, "DELETE FROM hidden_pins WHERE id = ? RETURNING item_id", row -> row.getInt(1), id);
    }
}
