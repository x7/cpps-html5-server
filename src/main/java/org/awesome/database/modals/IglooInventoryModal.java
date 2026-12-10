package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Map;

@DatabaseModal
public class IglooInventoryModal {
    private static final Path dataFolder = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");

    @DatabaseInit(order = 4, schema = Database.OLD)
    public static void createOldIglooInventoryTables(Connection connection) throws SQLException {
        createIglooInventoryTables(connection, dataFolder.resolve("old", "igloo_items.json"));
    }

    @DatabaseInit(order = 4, schema = Database.MODERN)
    public static void createModernIglooInventoryTables(Connection connection) throws SQLException {
        createIglooInventoryTables(connection, dataFolder.resolve("igloo_items.json"));
    }

    private static void createIglooInventoryTables(Connection connection, Path itemsFile) throws SQLException {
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

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        int added = seedItems(connection, itemsFile);
        System.out.println("Tables 'igloo_items' and 'igloo_inventory' are ready. Synced " + added + " items from igloo_items.json");
    }

    private static int seedItems(Connection connection, Path itemsFile) throws SQLException {
        JsonNode types = JsonUtil.readJsonFile(itemsFile);
        if(types == null) {
            System.out.println("Couldn't read igloo_items.json, igloo_items table is empty");
            return 0;
        }

        String sql = "INSERT INTO igloo_items (id, type, name, cost, member, max_quantity, sort, placement) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (type, id) DO UPDATE SET name = EXCLUDED.name, cost = EXCLUDED.cost, member = EXCLUDED.member, max_quantity = EXCLUDED.max_quantity, sort = EXCLUDED.sort, placement = EXCLUDED.placement";
        int count = 0;
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(Map.Entry<String, JsonNode> type : types.properties()) {
                count += addItems(statement, type.getKey(), type.getValue());
            }

            statement.executeBatch();
        }

        return count;
    }

    private static int addItems(PreparedStatement statement, String type, JsonNode items) throws SQLException {
        for(Map.Entry<String, JsonNode> entry : items.properties()) {
            JsonNode item = entry.getValue();
            statement.setInt(1, Integer.parseInt(entry.getKey()));
            statement.setString(2, type);
            statement.setString(3, item.get("name").asText());
            statement.setInt(4, item.get("cost").asInt());
            statement.setBoolean(5, item.get("member").asBoolean());
            statement.setInt(6, item.get("max_quantity").asInt());
            statement.setInt(7, item.path("sort").asInt(0));
            statement.setInt(8, item.path("placement").asInt(0));
            statement.addBatch();
        }

        return items.size();
    }
}
