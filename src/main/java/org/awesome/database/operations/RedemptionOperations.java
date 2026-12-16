package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.BookQuestion;
import org.awesome.dto.RedemptionCode;

import java.util.List;

public class RedemptionOperations {
    private static final String CODE_CLAIM = "INSERT INTO redemption_redeemed (code_id, user_id) VALUES (?, ?)";
    private static final String BOOK_CLAIM = "INSERT INTO redemption_redeemed_books (book_id, user_id) VALUES (?, ?)";

    public static RedemptionCode getCode(String schema, String code) {
        String sql = """
            SELECT c.id, c.items, c.coins, COALESCE(c.expires_at < NOW(), FALSE),
                c.max_uses IS NOT NULL AND (SELECT COUNT(*) FROM redemption_redeemed r WHERE r.code_id = c.id) >= c.max_uses
            FROM redemption_codes c
            WHERE UPPER(c.code) = UPPER(?)
        """;

        return Query.getFirst(schema, sql, row -> new RedemptionCode(row.getInt(1), List.of((Integer[]) row.getArray(2).getArray()), row.getInt(3), row.getBoolean(4), row.getBoolean(5)), code);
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

    public static boolean hasRedeemedBook(String schema, int bookId, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM redemption_redeemed_books WHERE book_id = ? AND user_id = ?", 1, bookId, userId) > 0;
    }

    public static int countMissingItems(String schema, int userId, List<Integer> items) {
        String sql = """
            SELECT COUNT(*) FROM items i
            WHERE i.id = ANY(?) AND NOT EXISTS (SELECT 1 FROM inventory v WHERE v.user_id = ? AND v.item_id = i.id)
        """;

        return Query.getInt(schema, sql, 0, items.toArray(new Integer[0]), userId);
    }

    public static boolean redeemCode(String schema, int userId, RedemptionCode code) {
        return claimRewards(schema, CODE_CLAIM, code.id(), userId, code.items(), code.coins());
    }

    public static boolean redeemBook(String schema, int userId, int bookId, List<Integer> items, int coins) {
        return claimRewards(schema, BOOK_CLAIM, bookId, userId, items, coins);
    }

    private static boolean claimRewards(String schema, String claimSql, int claimId, int userId, List<Integer> items, int coins) {
        String sql = """
            WITH claim AS (
                %s
                ON CONFLICT DO NOTHING
                RETURNING user_id
            ), added AS (
                INSERT INTO inventory (user_id, type, item_id)
                SELECT c.user_id, i.type, i.id FROM claim c JOIN items i ON i.id = ANY(?)
                ON CONFLICT DO NOTHING
            ), paid AS (
                UPDATE penguins SET coins = coins + ? WHERE id IN (SELECT user_id FROM claim)
            )
            SELECT COUNT(*) FROM claim
        """.formatted(claimSql);

        return Query.getInt(schema, sql, 0, claimId, userId, items.toArray(new Integer[0]), coins) > 0;
    }
}
