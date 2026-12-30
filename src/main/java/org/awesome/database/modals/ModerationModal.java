package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class ModerationModal {
    @DatabaseInit(order = 2)
    public static void createModerationTables(Connection connection) throws SQLException {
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
            ALTER TABLE moderators ADD COLUMN IF NOT EXISTS sessions_from TIMESTAMPTZ;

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

            CREATE TABLE IF NOT EXISTS mutes (
                penguin_id INTEGER PRIMARY KEY REFERENCES penguins(id) ON DELETE CASCADE,
                moderator TEXT NOT NULL,
                expires_at TIMESTAMPTZ,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );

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
            ALTER TABLE chat_log ADD COLUMN IF NOT EXISTS server TEXT NOT NULL DEFAULT '';
            CREATE INDEX IF NOT EXISTS chat_log_room ON chat_log (room, id);
            CREATE INDEX IF NOT EXISTS chat_log_created_at ON chat_log (created_at);

            CREATE TABLE IF NOT EXISTS moderation_log (
                id SERIAL PRIMARY KEY,
                moderator TEXT NOT NULL,
                action TEXT NOT NULL,
                target TEXT NOT NULL,
                details TEXT NOT NULL DEFAULT '',
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );

            CREATE TABLE IF NOT EXISTS chat_warnings (
                username TEXT PRIMARY KEY,
                warnings INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS reports (
                id SERIAL PRIMARY KEY,
                reporter TEXT NOT NULL,
                target_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                reason INTEGER NOT NULL,
                server TEXT NOT NULL DEFAULT '',
                room TEXT NOT NULL DEFAULT '',
                handled_by TEXT,
                handled_at TIMESTAMPTZ,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS reports_open ON reports (id) WHERE handled_at IS NULL;
            CREATE INDEX IF NOT EXISTS reports_reporter ON reports (LOWER(reporter), created_at);

            CREATE TABLE IF NOT EXISTS newspaper_submissions (
                id SERIAL PRIMARY KEY,
                penguin_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                kind TEXT NOT NULL,
                message TEXT NOT NULL DEFAULT '',
                picture BYTEA,
                handled_by TEXT,
                handled_at TIMESTAMPTZ,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS newspaper_submissions_penguin ON newspaper_submissions (penguin_id, created_at);

            CREATE TABLE IF NOT EXISTS blog_posts (
                id SERIAL PRIMARY KEY,
                title TEXT NOT NULL,
                message TEXT NOT NULL,
                picture BYTEA,
                author TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                edited_at TIMESTAMPTZ
            );
        """;

        TableSetup.run(connection, sql);

        createFirstAdmin(connection);
        Logger.log(LogType.DATABASE, "Tables 'moderators', 'bans', 'mutes', 'login_history', 'chat_log', 'moderation_log', 'chat_warnings', 'reports', 'newspaper_submissions' and 'blog_posts' are ready.");
    }

    private static void createFirstAdmin(Connection connection) throws SQLException {
        if(TableSetup.getInt(connection, "SELECT COUNT(*) FROM moderators") > 0) {
            return;
        }

        TableSetup.update(connection, "INSERT INTO moderators (username, password, role) VALUES ('admin', ?, 'admin')", PasswordHelper.hashPassword("admin"));
        System.out.println("Created the first moderation panel account. Username: admin Password: admin (change it in the panel)");
    }
}
