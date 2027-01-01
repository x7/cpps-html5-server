package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.CodeSettings;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

public class CodeOperations {
    private static final List<String> REWARD_COLUMNS = List.of("items", "cards", "puffles");

    public static List<Map<String, Object>> getCodes(String schema) {
        String sql = """
            SELECT c.id, c.code, c.golden, c.coins, c.picks, c.max_uses, c.items, c.cards, c.puffles,
                (c.expires_at - INTERVAL '1 second')::date::text AS last_day,
                COALESCE(c.expires_at < NOW(), FALSE) AS expired,
                (SELECT COUNT(*)::int FROM redemption_redeemed r WHERE r.code_id = c.id) AS uses
            FROM redemption_codes c ORDER BY c.created_at DESC, c.id DESC
        """;

        return Query.getAll(schema, sql, CodeOperations::readCode);
    }

    private static Map<String, Object> readCode(ResultSet row) throws SQLException {
        Map<String, Object> code = new HashMap<>(Query.readColumns(row));
        for(String column : REWARD_COLUMNS) {
            code.put(column, List.of((Integer[]) row.getArray(column).getArray()));
        }

        return code;
    }

    public static boolean isTaken(String schema, String code, int exceptId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM redemption_codes WHERE UPPER(code) = UPPER(?) AND id <> ?", 0, code, exceptId) > 0;
    }

    public static boolean addCode(String schema, CodeSettings code) {
        String sql = """
            INSERT INTO redemption_codes (code, golden, items, cards, puffles, coins, picks, max_uses, expires_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?::date + 1)
            ON CONFLICT DO NOTHING
        """;

        return Query.update(schema, sql, getValues(code)) > 0;
    }

    public static boolean editCode(String schema, int id, CodeSettings code) {
        String sql = """
            UPDATE redemption_codes SET
                code = ?, golden = ?, items = ?, cards = ?, puffles = ?, coins = ?, picks = ?, max_uses = ?, expires_at = ?::date + 1
            WHERE id = ?
        """;

        return Query.update(schema, sql, getValues(code, id)) > 0;
    }

    private static Object[] getValues(CodeSettings code, Object... extra) {
        Object[] settings = {
            code.code(), code.golden(),
            toArray(code.awards().items()), toArray(code.awards().cards()), toArray(code.awards().puffles()),
            code.awards().coins(), code.picks(), code.maxUses(), code.lastDay()
        };

        return Stream.of(settings, extra).flatMap(Arrays::stream).toArray();
    }

    public static String deleteCode(String schema, int id) {
        return Query.getFirst(schema, "DELETE FROM redemption_codes WHERE id = ? RETURNING code", row -> row.getString(1), id);
    }

    public static Map<Integer, String> searchItems(String schema, String search, int limit) {
        String sql = """
            SELECT id, name FROM items
            WHERE name ILIKE ? OR CAST(id AS TEXT) = ?
            ORDER BY LOWER(name) = LOWER(?) DESC, name LIMIT ?
        """;

        return readNames(Query.getAll(schema, sql, Query::readColumns, "%" + search + "%", search, search, limit));
    }

    public static Map<Integer, String> getItemNames(String schema, Collection<Integer> ids) {
        return readNames(Query.getAll(schema, "SELECT id, name FROM items WHERE id = ANY(?)", Query::readColumns, (Object) toArray(ids)));
    }

    private static Map<Integer, String> readNames(List<Map<String, Object>> rows) {
        Map<Integer, String> names = new LinkedHashMap<>();
        for(Map<String, Object> row : rows) {
            names.put((int) row.get("id"), String.valueOf(row.get("name")));
        }

        return names;
    }

    private static Integer[] toArray(Collection<Integer> ids) {
        return ids.toArray(new Integer[0]);
    }
}
