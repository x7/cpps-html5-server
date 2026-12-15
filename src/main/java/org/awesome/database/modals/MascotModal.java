package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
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
        for(Map.Entry<String, JsonNode> entry : MascotManager.getMascots(world).entrySet()) {
            Integer id = getPenguinId(connection, entry.getKey());
            if(id == null) {
                id = createMascot(connection, entry.getKey(), entry.getValue());
                created++;
            }

            makeModerator(connection, id);
            giveItems(connection, id, entry.getValue().get("items"));
        }

        System.out.println("Mascots are ready in " + world.getSchema() + ". Created " + created + " new mascot accounts");
    }

    private static Integer getPenguinId(Connection connection, String username) throws SQLException {
        try(PreparedStatement statement = connection.prepareStatement("SELECT id FROM penguins WHERE LOWER(username) = LOWER(?)")) {
            statement.setString(1, username);
            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                return resultSet.getInt(1);
            }
        }
    }

    private static int createMascot(Connection connection, String username, JsonNode mascot) throws SQLException {
        String sql = """
            INSERT INTO penguins (username, password, email_address, color, membership, membership_badge_status, head, face, neck, body, hand, feet, pin, background, display_name)
            VALUES (?, ?, 'mascot@localhost', ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            RETURNING id
        """;

        JsonNode worn = mascot.get("worn");
        String password = PasswordHelper.randomPassword(PASSWORD_LENGTH);
        System.out.println("Created mascot " + username + " with password: " + password);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, username);
            statement.setString(2, PasswordHelper.hashPassword(password));
            statement.setInt(3, mascot.get("color").asInt());
            statement.setInt(4, MAX_BADGE);
            statement.setInt(5, worn.path("head").asInt(0));
            statement.setInt(6, worn.path("face").asInt(0));
            statement.setInt(7, worn.path("neck").asInt(0));
            statement.setInt(8, worn.path("body").asInt(0));
            statement.setInt(9, worn.path("hand").asInt(0));
            statement.setInt(10, worn.path("feet").asInt(0));
            statement.setInt(11, worn.path("pin").asInt(0));
            statement.setInt(12, worn.path("background").asInt(0));
            statement.setString(13, mascot.path("display").asText(username));
            try(ResultSet resultSet = statement.executeQuery()) {
                resultSet.next();

                return resultSet.getInt(1);
            }
        }
    }

    private static void makeModerator(Connection connection, int userId) throws SQLException {
        try(PreparedStatement statement = connection.prepareStatement("UPDATE penguins SET moderator = 1 WHERE id = ?")) {
            statement.setInt(1, userId);
            statement.executeUpdate();
        }
    }

    private static void giveItems(Connection connection, int userId, JsonNode items) throws SQLException {
        String sql = """
            INSERT INTO inventory (user_id, type, item_id)
            SELECT ?, type, id FROM items WHERE id = ?
            ON CONFLICT DO NOTHING
        """;

        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(JsonNode item : items) {
                statement.setInt(1, userId);
                statement.setInt(2, item.asInt());
                statement.addBatch();
            }

            statement.executeBatch();
        }
    }
}
