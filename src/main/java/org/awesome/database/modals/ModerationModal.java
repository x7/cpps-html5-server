package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.PasswordHelper;

import java.security.SecureRandom;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

@DatabaseModal
public class ModerationModal {
    @DatabaseInit(order = 2)
    public static void createModerationTables() throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS moderators (
                id SERIAL PRIMARY KEY,
                username TEXT NOT NULL,
                password TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'moderator',
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE UNIQUE INDEX IF NOT EXISTS moderators_username_unique ON moderators (LOWER(username));
            ALTER TABLE moderators ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMPTZ;

            CREATE TABLE IF NOT EXISTS bans (
                id SERIAL PRIMARY KEY,
                penguin_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                moderator TEXT NOT NULL,
                reason TEXT NOT NULL,
                expires_at TIMESTAMPTZ,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                revoked_by TEXT,
                revoked_at TIMESTAMPTZ
            );
            CREATE INDEX IF NOT EXISTS bans_penguin_id ON bans (penguin_id);

            CREATE TABLE IF NOT EXISTS login_history (
                id SERIAL PRIMARY KEY,
                penguin_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                username TEXT NOT NULL,
                ip TEXT NOT NULL,
                logged_in_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS login_history_penguin ON login_history (penguin_id);
            CREATE INDEX IF NOT EXISTS login_history_ip ON login_history (ip);

            CREATE TABLE IF NOT EXISTS chat_log (
                id SERIAL PRIMARY KEY,
                username TEXT NOT NULL,
                room TEXT NOT NULL DEFAULT '',
                message TEXT NOT NULL,
                status TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS chat_log_username ON chat_log (LOWER(username));

            CREATE TABLE IF NOT EXISTS moderation_log (
                id SERIAL PRIMARY KEY,
                moderator TEXT NOT NULL,
                action TEXT NOT NULL,
                target TEXT NOT NULL,
                details TEXT NOT NULL DEFAULT '',
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
        """;

        Connection connection = Database.getDatabase();
        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        createFirstAdmin(connection);
        System.out.println("Tables 'moderators', 'bans', 'login_history', 'chat_log' and 'moderation_log' are ready.");
    }

    private static void createFirstAdmin(Connection connection) throws SQLException {
        try(Statement statement = connection.createStatement(); ResultSet resultSet = statement.executeQuery("SELECT COUNT(*) FROM moderators")) {
            resultSet.next();
            if(resultSet.getInt(1) > 0) {
                return;
            }
        }

        String password = createPassword();
        try(PreparedStatement statement = connection.prepareStatement("INSERT INTO moderators (username, password, role) VALUES ('admin', ?, 'admin')")) {
            statement.setString(1, PasswordHelper.hashPassword(password));
            statement.executeUpdate();
        }

        System.out.println("Created the first moderation panel account. Username: admin Password: " + password + " (change it in the panel)");
    }

    private static String createPassword() {
        String letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder();
        for(int i = 0; i < 16; i++) {
            password.append(letters.charAt(random.nextInt(letters.length())));
        }

        return password.toString();
    }
}
