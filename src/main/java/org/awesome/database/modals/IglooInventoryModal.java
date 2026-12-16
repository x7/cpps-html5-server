package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@DatabaseModal
public class IglooInventoryModal {
    @DatabaseInit(order = 4, schema = Database.OLD)
    public static void createOldIglooInventoryTables(Connection connection) throws SQLException {
        createIglooInventoryTables(connection, "old/igloo_items.json");
    }

    @DatabaseInit(order = 4, schema = Database.MODERN)
    public static void createModernIglooInventoryTables(Connection connection) throws SQLException {
        createIglooInventoryTables(connection, "igloo_items.json");
    }

    private static void createIglooInventoryTables(Connection connection, String itemsFile) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS igloo_items (
                id INTEGER NOT NULL,
                type TEXT NOT NULL,
                name TEXT NOT NULL,
                cost INTEGER NOT NULL DEFAULT 0,
                member BOOLEAN NOT NULL DEFAULT TRUE,
                max_quantity INTEGER NOT NULL DEFAULT 1,
                sort INTEGER NOT NULL DEFAULT 0,
                placement INTEGER NOT NULL DEFAULT 0,
                PRIMARY KEY (type, id)
            );
            ALTER TABLE igloo_items ADD COLUMN IF NOT EXISTS sort INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE igloo_items ADD COLUMN IF NOT EXISTS placement INTEGER NOT NULL DEFAULT 0;
            CREATE TABLE IF NOT EXISTS igloo_inventory (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                type TEXT NOT NULL,
                item_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL DEFAULT 1,
                obtained_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, type, item_id),
                FOREIGN KEY (type, item_id) REFERENCES igloo_items(type, id)
            );
        """;

        TableSetup.run(connection, sql);

        int added = seedItems(connection, itemsFile);
        Logger.log(LogType.DATABASE, "Tables 'igloo_items' and 'igloo_inventory' are ready. Synced " + added + " items from igloo_items.json");
    }

    private static int seedItems(Connection connection, String itemsFile) throws SQLException {
        JsonNode itemTypes = JsonUtil.readGameData(itemsFile);
        List<Object[]> rows = new ArrayList<>();
        for(Map.Entry<String, JsonNode> itemType : itemTypes.properties()) {
            for(Map.Entry<String, JsonNode> entry : itemType.getValue().properties()) {
                rows.add(createRow(itemType.getKey(), entry.getKey(), entry.getValue()));
            }
        }

        String sql = """
            INSERT INTO igloo_items (id, type, name, cost, member, max_quantity, sort, placement) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT (type, id) DO UPDATE SET name = EXCLUDED.name, cost = EXCLUDED.cost, member = EXCLUDED.member,
                max_quantity = EXCLUDED.max_quantity, sort = EXCLUDED.sort, placement = EXCLUDED.placement
        """;
        TableSetup.runBatch(connection, sql, rows);

        return rows.size();
    }

    private static Object[] createRow(String type, String itemId, JsonNode item) {
        return new Object[] {
            Integer.parseInt(itemId),
            type,
            item.get("name").asText(),
            item.get("cost").asInt(),
            item.get("member").asBoolean(),
            item.get("max_quantity").asInt(),
            item.path("sort").asInt(0),
            item.path("placement").asInt(0)
        };
    }
}
