package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@DatabaseModal
public class InventoryModal {
    @DatabaseInit(order = 3)
    public static void createInventoryTables(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS items (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                type INTEGER NOT NULL,
                cost INTEGER NOT NULL DEFAULT 0,
                member BOOLEAN NOT NULL DEFAULT FALSE
            );
            ALTER TABLE items ADD COLUMN IF NOT EXISTS released DATE;
            CREATE TABLE IF NOT EXISTS inventory (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                type INTEGER NOT NULL,
                item_id INTEGER NOT NULL REFERENCES items(id),
                obtained_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, item_id)
            );
        """;

        TableSetup.run(connection, sql);

        int added = seedItems(connection);
        Logger.log(LogType.DATABASE, "Tables 'items' and 'inventory' are ready. Synced " + added + " items from items.json");
    }

    private static int seedItems(Connection connection) throws SQLException {
        JsonNode items = JsonUtil.readGameData("items.json");
        List<Object[]> rows = new ArrayList<>();
        for(Map.Entry<String, JsonNode> entry : items.properties()) {
            JsonNode item = entry.getValue();
            LocalDate released = item.has("released") ? LocalDate.parse(item.get("released").asText()) : null;
            rows.add(new Object[] { Integer.parseInt(entry.getKey()), item.get("name").asText(), item.get("type").asInt(), item.get("cost").asInt(), item.get("member").asBoolean(), released });
        }

        String sql = """
            INSERT INTO items (id, name, type, cost, member, released) VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, type = EXCLUDED.type, cost = EXCLUDED.cost, member = EXCLUDED.member, released = EXCLUDED.released
        """;
        TableSetup.runBatch(connection, sql, rows);

        return rows.size();
    }
}
