package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.BookQuestion;
import org.awesome.dto.RedemptionCode;

import java.sql.Array;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Arrays;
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

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, code);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                Integer[] items = (Integer[]) resultSet.getArray(2).getArray();

                return new RedemptionCode(resultSet.getInt(1), Arrays.asList(items), resultSet.getInt(3), resultSet.getBoolean(4), resultSet.getBoolean(5));
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling redemption code");
            return null;
        }
    }

    public static BookQuestion getRandomQuestion(String schema, int bookId) {
        String sql = "SELECT id, page, line, word FROM redemption_book_questions WHERE book_id = ? ORDER BY RANDOM() LIMIT 1";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, bookId);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return null;
                }

                return new BookQuestion(resultSet.getInt(1), resultSet.getInt(2), resultSet.getInt(3), resultSet.getInt(4));
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling a question for book " + bookId);
            return null;
        }
    }

    public static String getAnswer(String schema, int bookId, int questionId) {
        String sql = "SELECT answer FROM redemption_book_questions WHERE book_id = ? AND id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, bookId);
            statement.setInt(2, questionId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getString(1) : null;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling the answer for book " + bookId);
            return null;
        }
    }

    public static boolean hasRedeemedCode(String schema, int codeId, int userId) {
        return isClaimed(schema, "SELECT 1 FROM redemption_redeemed WHERE code_id = ? AND user_id = ?", codeId, userId);
    }

    public static boolean hasRedeemedBook(String schema, int bookId, int userId) {
        return isClaimed(schema, "SELECT 1 FROM redemption_redeemed_books WHERE book_id = ? AND user_id = ?", bookId, userId);
    }

    private static boolean isClaimed(String schema, String sql, int id, int userId) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, id);
            statement.setInt(2, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next();
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error checking redemption " + id + " for user " + userId);
            return true;
        }
    }

    public static int countMissingItems(String schema, int userId, List<Integer> items) {
        String sql = """
            SELECT COUNT(*) FROM items i
            WHERE i.id = ANY(?) AND NOT EXISTS (SELECT 1 FROM inventory v WHERE v.user_id = ? AND v.item_id = i.id)
        """;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setArray(1, toArray(connection, items));
            statement.setInt(2, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : 0;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error checking redemption items for user " + userId);
            return 0;
        }
    }

    public static boolean redeemCode(String schema, int userId, RedemptionCode code) {
        return claimRewards(schema, CODE_CLAIM, code.id(), userId, code.items(), code.coins());
    }

    public static boolean redeemBook(String schema, int userId, int bookId, List<Integer> items, int coins) {
        return claimRewards(schema, BOOK_CLAIM, bookId, userId, items, coins);
    }

    private static boolean claimRewards(String schema, String claim, int id, int userId, List<Integer> items, int coins) {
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
        """.formatted(claim);

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, id);
            statement.setInt(2, userId);
            statement.setArray(3, toArray(connection, items));
            statement.setInt(4, coins);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() && resultSet.getInt(1) > 0;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error giving redemption " + id + " to user " + userId);
            return false;
        }
    }

    private static Array toArray(Connection connection, List<Integer> items) throws Exception {
        return connection.createArrayOf("integer", items.toArray());
    }
}
