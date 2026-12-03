package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.PasswordHelper;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.HashMap;
import java.util.Map;

@DatabaseModal
public class PenguinModal {
    @DatabaseInit(order = 0)
    public static void createPenguinTable() throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS penguins (
                id SERIAL PRIMARY KEY,
                username TEXT NOT NULL,
                password TEXT NOT NULL,
                email_address TEXT NOT NULL,
                penguin_color TEXT NOT NULL
            );
            CREATE UNIQUE INDEX IF NOT EXISTS penguins_username_unique ON penguins (LOWER(username));
        """;

        Connection connection = Database.getDatabase();
        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        hashPlainPasswords(connection);
        System.out.println("Table 'penguins' is ready.");
    }

    private static void hashPlainPasswords(Connection connection) throws SQLException {
        Map<Integer, String> plainPasswords = new HashMap<>();

        try(Statement statement = connection.createStatement(); ResultSet resultSet = statement.executeQuery("SELECT id, password FROM penguins")) {
            while(resultSet.next()) {
                String password = resultSet.getString(2);
                if(!PasswordHelper.isHashed(password)) {
                    plainPasswords.put(resultSet.getInt(1), password);
                }
            }
        }

        if(plainPasswords.isEmpty()) {
            return;
        }

        try(PreparedStatement statement = connection.prepareStatement("UPDATE penguins SET password = ? WHERE id = ?")) {
            for(Map.Entry<Integer, String> entry : plainPasswords.entrySet()) {
                statement.setString(1, PasswordHelper.hashPassword(entry.getValue()));
                statement.setInt(2, entry.getKey());
                statement.executeUpdate();
            }
        }

        System.out.println("Hashed " + plainPasswords.size() + " plain text passwords");
    }
}
