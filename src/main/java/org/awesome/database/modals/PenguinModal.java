package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

@DatabaseModal
public class PenguinModal {
    @DatabaseInit(order = 0)
    public static void createPenguinTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS penguins (
                id SERIAL PRIMARY KEY,
                username TEXT NOT NULL,
                password TEXT NOT NULL,
                email_address TEXT NOT NULL,
                color INTEGER NOT NULL DEFAULT 1,
                coins INTEGER NOT NULL DEFAULT 500,
                membership INTEGER NOT NULL DEFAULT 1,
                membership_badge_status INTEGER NOT NULL DEFAULT 1,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE UNIQUE INDEX IF NOT EXISTS penguins_username_unique ON penguins (LOWER(username));
        """;

        TableSetup.run(connection, sql);

        convertPenguinColor(connection);
        addMissingColumns(connection);
        hashPlainPasswords(connection);
        createFirstPenguin(connection);
        Logger.log(LogType.DATABASE, "Table 'penguins' is ready.");
    }

    private static void createFirstPenguin(Connection connection) throws SQLException {
        if(TableSetup.getInt(connection, "SELECT COUNT(*) FROM penguins") > 0) {
            return;
        }

        TableSetup.update(connection, "INSERT INTO penguins (username, password, email_address) VALUES ('admin', ?, 'admin@localhost')", PasswordHelper.hashPassword("admin"));
        System.out.println("Created the first penguin. Username: admin Password: admin (change it before going public)");
    }

    private static void convertPenguinColor(Connection connection) throws SQLException {
        String findColumn = "SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'penguins' AND column_name = 'penguin_color'";
        if(TableSetup.getInt(connection, findColumn) == 0) {
            return;
        }

        String sql = """
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS color INTEGER NOT NULL DEFAULT 1;
            UPDATE penguins SET color = CASE LOWER(penguin_color)
                WHEN 'dark_blue' THEN 1
                WHEN 'green' THEN 2
                WHEN 'pink' THEN 3
                WHEN 'black' THEN 4
                WHEN 'red' THEN 5
                WHEN 'orange' THEN 6
                WHEN 'yellow' THEN 7
                WHEN 'purple' THEN 8
                WHEN 'brown' THEN 9
                WHEN 'coral' THEN 10
                WHEN 'dark_green' THEN 11
                WHEN 'light_blue' THEN 12
                WHEN 'lime' THEN 13
                WHEN 'teal' THEN 15
                ELSE 1
            END;
            ALTER TABLE penguins DROP COLUMN penguin_color;
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Converted penguin_color to color");
    }

    private static void addMissingColumns(Connection connection) throws SQLException {
        String sql = """
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS head INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS face INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS neck INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS body INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS hand INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS feet INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS pin INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS background INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS coins INTEGER NOT NULL DEFAULT 500;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS membership INTEGER NOT NULL DEFAULT 1;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS membership_badge_status INTEGER NOT NULL DEFAULT 1;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS display_name TEXT;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS newspaper_read BOOLEAN NOT NULL DEFAULT FALSE;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS moderator SMALLINT NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS email_verified SMALLINT NOT NULL DEFAULT 1;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS activation_code TEXT UNIQUE;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS activation_sent_at TIMESTAMPTZ;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS pending_email TEXT;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS reset_code TEXT UNIQUE;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS reset_sent_at TIMESTAMPTZ;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS username_verified SMALLINT NOT NULL DEFAULT 1;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS username_denied SMALLINT NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS epf_medals INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS epf_career_medals INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS field_op_week INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS field_op_status SMALLINT NOT NULL DEFAULT 0;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS last_paycheck DATE NOT NULL DEFAULT CURRENT_DATE;
            ALTER TABLE penguins ADD COLUMN IF NOT EXISTS completed_intro BOOLEAN NOT NULL DEFAULT TRUE;
        """;

        TableSetup.run(connection, sql);
    }

    private static void hashPlainPasswords(Connection connection) throws SQLException {
        List<Object[]> hashedPasswords = new ArrayList<>();

        try(Statement statement = connection.createStatement(); ResultSet row = statement.executeQuery("SELECT id, password FROM penguins")) {
            while(row.next()) {
                String password = row.getString("password");
                if(!PasswordHelper.isHashed(password)) {
                    hashedPasswords.add(new Object[] { PasswordHelper.hashPassword(password), row.getInt("id") });
                }
            }
        }

        if(hashedPasswords.isEmpty()) {
            return;
        }

        TableSetup.runBatch(connection, "UPDATE penguins SET password = ? WHERE id = ?", hashedPasswords);
        Logger.log(LogType.DATABASE, "Hashed " + hashedPasswords.size() + " plain text passwords");
    }
}
