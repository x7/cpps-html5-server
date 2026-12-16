package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.dto.PenguinData;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@DatabaseModal
public class MascotModal {
    private static final int PASSWORD_LENGTH = 16;
    private static final int MAX_BADGE = 5;

    @DatabaseInit(order = 6, schema = Database.OLD)
    public static void createOldMascots(Connection connection) throws SQLException {
        createMascots(connection, GameWorld.OLD);
    }

    @DatabaseInit(order = 6, schema = Database.MODERN)
    public static void createModernMascots(Connection connection) throws SQLException {
        createMascots(connection, GameWorld.MODERN);
    }

    private static void createMascots(Connection connection, GameWorld world) throws SQLException {
        int created = 0;
        for(Map.Entry<String, JsonNode> entry : MascotManager.getMascots(world)) {
            String username = entry.getKey();
            JsonNode mascot = entry.getValue();

            Integer penguinId = TableSetup.getInt(connection, "SELECT id FROM penguins WHERE LOWER(username) = LOWER(?)", username);
            if(penguinId == null) {
                penguinId = createMascot(connection, username, mascot);
                created++;
            }

            TableSetup.update(connection, "UPDATE penguins SET moderator = 1 WHERE id = ?", penguinId);
            giveItems(connection, penguinId, mascot.get("items"));
        }

        Logger.log(LogType.DATABASE, "Mascots are ready in " + world.getSchema() + ". Created " + created + " new mascot accounts");
    }

    private static int createMascot(Connection connection, String username, JsonNode mascot) throws SQLException {
        String password = PasswordHelper.randomPassword(PASSWORD_LENGTH);
        System.out.println("Created mascot " + username + " with password: " + password);

        List<Object> values = new ArrayList<>(List.of(username, PasswordHelper.hashPassword(password), mascot.get("color").asInt(), MAX_BADGE));
        for(String slot : PenguinData.ITEM_SLOTS) {
            values.add(mascot.get("worn").path(slot).asInt(0));
        }

        values.add(mascot.path("display").asText(username));

        String sql = """
            INSERT INTO penguins (username, password, email_address, color, membership, membership_badge_status, head, face, neck, body, hand, feet, pin, background, display_name)
            VALUES (?, ?, 'mascot@localhost', ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            RETURNING id
        """;

        return TableSetup.getInt(connection, sql, values.toArray());
    }

    private static void giveItems(Connection connection, int penguinId, JsonNode items) throws SQLException {
        List<Object[]> rows = new ArrayList<>();
        for(JsonNode item : items) {
            rows.add(new Object[] { penguinId, item.asInt() });
        }

        String sql = """
            INSERT INTO inventory (user_id, type, item_id)
            SELECT ?, type, id FROM items WHERE id = ?
            ON CONFLICT DO NOTHING
        """;
        TableSetup.runBatch(connection, sql, rows);
    }
}
