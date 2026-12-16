package org.awesome.database.modals;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.List;

public class TableSetup {
    public static void run(Connection connection, String sql) throws SQLException {
        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }
    }

    public static int update(Connection connection, String sql, Object... values) throws SQLException {
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            setValues(statement, values);

            return statement.executeUpdate();
        }
    }

    public static Integer getInt(Connection connection, String sql, Object... values) throws SQLException {
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            setValues(statement, values);

            ResultSet row = statement.executeQuery();
            if(!row.next()) {
                return null;
            }

            return row.getInt(1);
        }
    }

    public static void runBatch(Connection connection, String sql, List<Object[]> rows) throws SQLException {
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(Object[] values : rows) {
                setValues(statement, values);
                statement.addBatch();
            }

            statement.executeBatch();
        }
    }

    private static void setValues(PreparedStatement statement, Object[] values) throws SQLException {
        for(int index = 0; index < values.length; index++) {
            statement.setObject(index + 1, values[index]);
        }
    }
}
