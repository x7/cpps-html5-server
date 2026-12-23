package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.database.modals.SignUpModal;

public class SignUpOperations {
    private static final int MAX_SIGN_UPS = 5;

    public static boolean addSignUp(String schema, String ip) {
        String sql = """
            INSERT INTO sign_ups (ip)
            SELECT ? WHERE (SELECT COUNT(*) FROM sign_ups WHERE ip = ? AND created_at > NOW() - make_interval(hours => ?)) < ?
        """;

        return Query.update(schema, sql, ip, ip, SignUpModal.LIMIT_HOURS, MAX_SIGN_UPS) > 0;
    }
}
