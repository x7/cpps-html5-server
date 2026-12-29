package org.awesome.database;

import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class Query {
    private static final ThreadLocal<Boolean> failed = ThreadLocal.withInitial(() -> false);

    public interface RowReader<T> {
        T read(ResultSet row) throws Exception;
    }

    public static <T> List<T> getAll(String schema, String sql, RowReader<T> reader, Object... values) {
        List<T> results = new ArrayList<>();
        long startTime = System.currentTimeMillis();

        try(PreparedStatement statement = Database.getDatabase(schema).prepareStatement(sql)) {
            setValues(statement, values);

            try(ResultSet row = statement.executeQuery()) {
                while(row.next()) {
                    results.add(reader.read(row));
                }
            }

            logQuery(schema, sql, startTime, results.size());
        } catch(Exception error) {
            logError(sql, error);
        }

        return results;
    }

    public static <T> T getFirst(String schema, String sql, RowReader<T> reader, Object... values) {
        List<T> results = getAll(schema, sql, reader, values);
        if(results.isEmpty()) {
            return null;
        }

        return results.get(0);
    }

    public static int getInt(String schema, String sql, int defaultValue, Object... values) {
        Integer number = getFirst(schema, sql, row -> row.getInt(1), values);
        if(number == null) {
            return defaultValue;
        }

        return number;
    }

    public static Map<Integer, Integer> getIntMap(String schema, String sql, Object... values) {
        Map<Integer, Integer> numbers = new LinkedHashMap<>();
        for(int[] pair : getAll(schema, sql, row -> new int[] { row.getInt(1), row.getInt(2) }, values)) {
            numbers.put(pair[0], pair[1]);
        }

        return numbers;
    }

    public static Map<String, Object> readColumns(ResultSet row) throws SQLException {
        Map<String, Object> columns = new HashMap<>();
        ResultSetMetaData info = row.getMetaData();
        for(int index = 1; index <= info.getColumnCount(); index++) {
            Object value = row.getObject(index);
            if(value instanceof Timestamp timestamp) {
                value = timestamp.toInstant().toString();
            }

            columns.put(info.getColumnLabel(index), value);
        }

        return columns;
    }

    public static int update(String schema, String sql, Object... values) {
        long startTime = System.currentTimeMillis();

        try(PreparedStatement statement = Database.getDatabase(schema).prepareStatement(sql)) {
            setValues(statement, values);

            int changedRows = statement.executeUpdate();
            logQuery(schema, sql, startTime, changedRows);

            return changedRows;
        } catch(Exception error) {
            logError(sql, error);
            return -1;
        }
    }

    public static void updateBatch(String schema, String sql, List<Object[]> rows) {
        long startTime = System.currentTimeMillis();

        try(PreparedStatement statement = Database.getDatabase(schema).prepareStatement(sql)) {
            for(Object[] values : rows) {
                setValues(statement, values);
                statement.addBatch();
            }

            statement.executeBatch();
            logQuery(schema, sql, startTime, rows.size());
        } catch(Exception error) {
            logError(sql, error);
        }
    }

    private static void setValues(PreparedStatement statement, Object[] values) throws SQLException {
        for(int index = 0; index < values.length; index++) {
            statement.setObject(index + 1, values[index]);
        }
    }

    private static void logQuery(String schema, String sql, long startTime, int rows) {
        Logger.log(LogType.QUERIES, schema + " " + (System.currentTimeMillis() - startTime) + "ms " + rows + " rows: " + shorten(sql));
    }

    private static String shorten(String sql) {
        return sql.strip().replaceAll("\\s+", " ");
    }

    public static void forgetFailure() {
        failed.set(false);
    }

    public static boolean hasFailed() {
        return failed.get();
    }

    private static void logError(String sql, Exception error) {
        failed.set(true);
        Logger.error("Database query failed: " + shorten(sql), error);
    }
}
