package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.BookQuestion;
import org.awesome.dto.RedemptionAwards;
import org.awesome.dto.RedemptionCode;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

public class RedemptionOperations {
    private static final String CODE_CLAIM = "INSERT INTO redemption_redeemed (code_id, user_id) VALUES (?, ?)";
    private static final String BOOK_CLAIM = "INSERT INTO redemption_redeemed_books (book_id, user_id) VALUES (?, ?)";

    public static RedemptionCode getCode(String schema, String code) {
        String sql = """
            SELECT c.id, c.items, c.cards, c.puffles, c.coins, c.picks, c.golden, COALESCE(c.expires_at < NOW(), FALSE),
                c.max_uses IS NOT NULL AND (SELECT COUNT(*) FROM redemption_redeemed r WHERE r.code_id = c.id) >= c.max_uses
            FROM redemption_codes c
            WHERE UPPER(c.code) = UPPER(?)
        """;

        return Query.getFirst(schema, sql, row -> new RedemptionCode(row.getInt(1), readAwards(row), row.getInt("picks"), row.getBoolean("golden"), row.getBoolean(8), row.getBoolean(9)), code);
    }

    private static RedemptionAwards readAwards(ResultSet row) throws SQLException {
        return new RedemptionAwards(readIds(row, "items"), readIds(row, "cards"), readIds(row, "puffles"), row.getInt("coins"));
    }

    private static List<Integer> readIds(ResultSet row, String column) throws SQLException {
        return List.of((Integer[]) row.getArray(column).getArray());
    }

    public static BookQuestion getRandomQuestion(String schema, int bookId) {
        String sql = "SELECT id, page, line, word FROM redemption_book_questions WHERE book_id = ? ORDER BY RANDOM() LIMIT 1";

        return Query.getFirst(schema, sql, row -> new BookQuestion(row.getInt(1), row.getInt(2), row.getInt(3), row.getInt(4)), bookId);
    }

    public static String getAnswer(String schema, int bookId, int questionId) {
        return Query.getFirst(schema, "SELECT answer FROM redemption_book_questions WHERE book_id = ? AND id = ?", row -> row.getString(1), bookId, questionId);
    }

    public static boolean hasRedeemedCode(String schema, int codeId, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM redemption_redeemed WHERE code_id = ? AND user_id = ?", 1, codeId, userId) > 0;
    }

    public static int countBookCodes(String schema, int userId) {
        String sql = "SELECT COUNT(*) FROM redemption_redeemed r JOIN redemption_codes c ON c.id = r.code_id WHERE r.user_id = ? AND c.picks > 0";

        return Query.getInt(schema, sql, 0, userId);
    }

    public static List<Integer> getOwnedItems(String schema, int userId, Integer[] items) {
        return Query.getAll(schema, "SELECT item_id FROM inventory WHERE user_id = ? AND item_id = ANY(?)", row -> row.getInt(1), userId, items);
    }

    public static boolean hasRedeemedBook(String schema, int bookId, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM redemption_redeemed_books WHERE book_id = ? AND user_id = ?", 1, bookId, userId) > 0;
    }

    public static int countMissingItems(String schema, int userId, List<Integer> items) {
        String sql = """
            SELECT COUNT(*) FROM items i
            WHERE i.id = ANY(?) AND NOT EXISTS (SELECT 1 FROM inventory v WHERE v.user_id = ? AND v.item_id = i.id)
        """;

        return Query.getInt(schema, sql, 0, toArray(items), userId);
    }

    public static boolean redeemCode(String schema, int userId, RedemptionCode code) {
        return claimRewards(schema, CODE_CLAIM, code.id(), userId, code.awards());
    }

    public static boolean redeemBook(String schema, int userId, int bookId, RedemptionAwards awards) {
        return claimRewards(schema, BOOK_CLAIM, bookId, userId, awards);
    }

    private static boolean claimRewards(String schema, String claimSql, int claimId, int userId, RedemptionAwards awards) {
        String sql = """
            WITH claim AS (
                %s
                ON CONFLICT DO NOTHING
                RETURNING user_id
            ), added AS (
                INSERT INTO inventory (user_id, type, item_id)
                SELECT c.user_id, i.type, i.id FROM claim c JOIN items i ON i.id = ANY(?)
                ON CONFLICT DO NOTHING
            ), dealt AS (
                INSERT INTO cards (user_id, card_id, quantity)
                SELECT c.user_id, card_id, COUNT(*) FROM claim c, UNNEST(?) card_id GROUP BY c.user_id, card_id
                ON CONFLICT (user_id, card_id) DO UPDATE SET quantity = cards.quantity + EXCLUDED.quantity
            ), unnamed AS (
                INSERT INTO redemption_puffles (code_id, user_id, kind)
                SELECT ?, c.user_id, kind FROM claim c, UNNEST(?) kind
            ), paid AS (
                UPDATE penguins SET coins = coins + ? WHERE id IN (SELECT user_id FROM claim)
            )
            SELECT COUNT(*) FROM claim
        """.formatted(claimSql);

        return Query.getInt(schema, sql, 0, claimId, userId, toArray(awards.items()), toArray(awards.cards()), claimId, toArray(awards.puffles()), awards.coins()) > 0;
    }

    private static Integer[] toArray(List<Integer> ids) {
        return ids.toArray(new Integer[0]);
    }

    public static List<Integer> getUnnamedPuffles(String schema, int codeId, int userId) {
        return Query.getAll(schema, "SELECT kind FROM redemption_puffles WHERE code_id = ? AND user_id = ? ORDER BY id", row -> row.getInt(1), codeId, userId);
    }

    public static Integer takePuffle(String schema, int userId, int kind) {
        String sql = """
            DELETE FROM redemption_puffles WHERE id = (
                SELECT id FROM redemption_puffles WHERE user_id = ? AND kind = ? ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED
            ) RETURNING code_id
        """;

        return Query.getFirst(schema, sql, row -> row.getInt(1), userId, kind);
    }

    public static void returnPuffle(String schema, int userId, int codeId, int kind) {
        Query.update(schema, "INSERT INTO redemption_puffles (code_id, user_id, kind) VALUES (?, ?, ?)", codeId, userId, kind);
    }
}
