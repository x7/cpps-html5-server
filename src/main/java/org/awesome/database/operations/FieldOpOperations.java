package org.awesome.database.operations;

import org.awesome.database.Query;

public class FieldOpOperations {
    private static final int STANDING_BY = 0;
    private static final int IN_PROGRESS = 1;
    private static final int DONE = 2;

    public static int getStatus(String schema, int userId, int week) {
        String sql = "SELECT field_op_status FROM penguins WHERE id = ? AND field_op_week = ?";

        return Query.getInt(schema, sql, STANDING_BY, userId, week);
    }

    public static boolean isInProgress(String schema, int userId, int week) {
        return getStatus(schema, userId, week) == IN_PROGRESS;
    }

    public static void accept(String schema, int userId, int week) {
        String sql = "UPDATE penguins SET field_op_week = ?, field_op_status = ? WHERE id = ? AND field_op_week <> ?";

        Query.update(schema, sql, week, IN_PROGRESS, userId, week);
    }

    public static boolean complete(String schema, int userId, int week) {
        String sql = "UPDATE penguins SET field_op_status = ? WHERE id = ? AND field_op_week = ? AND field_op_status = ?";

        return Query.update(schema, sql, DONE, userId, week, IN_PROGRESS) > 0;
    }
}
