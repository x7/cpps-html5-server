package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Map;

@DatabaseModal
public class InventoryModal {
    private static final Path itemsFile = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "items.json");

    @DatabaseInit(order = 3)
    public static void createInventoryTables() throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS items (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                type INTEGER NOT NULL,
                cost INTEGER NOT NULL DEFAULT 0,
                member BOOLEAN NOT NULL DEFAULT FALSE
            );
            CREATE TABLE IF NOT EXISTS inventory (
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                type INTEGER NOT NULL,
                item_id INTEGER NOT NULL REFERENCES items(id),
                obtained_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (user_id, item_id)
            );
        """;

        Connection connection = Database.getDatabase();
        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        int added = seedItems(connection);
        System.out.println("Tables 'items' and 'inventory' are ready. Added " + added + " items");
    }

    private static int seedItems(Connection connection) throws SQLException {
        try(Statement statement = connection.createStatement(); ResultSet resultSet = statement.executeQuery("SELECT COUNT(*) FROM items")) {
            resultSet.next();
            if(resultSet.getInt(1) > 0) {
                return 0;
            }
        }

        JsonNode items = JsonUtil.readJsonFile(itemsFile);
        if(items == null) {
            System.out.println("Couldn't read items.json, items table is empty");
            return 0;
        }

        String sql = "INSERT INTO items (id, name, type, cost, member) VALUES (?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING";
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(Map.Entry<String, JsonNode> entry : items.properties()) {
                JsonNode item = entry.getValue();
                statement.setInt(1, Integer.parseInt(entry.getKey()));
                statement.setString(2, item.get("name").asText());
                statement.setInt(3, item.get("type").asInt());
                statement.setInt(4, item.get("cost").asInt());
                statement.setBoolean(5, item.get("member").asBoolean());
                statement.addBatch();
            }

            statement.executeBatch();
        }

        return items.size();
    }
}
