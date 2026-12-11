package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.database.Database;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Map;

@DatabaseModal
public class RedemptionModal {
    private static final Path booksFile = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "redemption_books.json");

    @DatabaseInit(order = 4, schema = Database.OLD)
    public static void createOldRedemptionTables(Connection connection) throws SQLException {
        createRedemptionTables(connection);
    }

    @DatabaseInit(order = 4, schema = Database.MODERN)
    public static void createModernRedemptionTables(Connection connection) throws SQLException {
        createRedemptionTables(connection);
    }

    private static void createRedemptionTables(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS redemption_codes (
                id SERIAL PRIMARY KEY,
                code TEXT NOT NULL,
                items INTEGER[] NOT NULL DEFAULT '{}',
                coins INTEGER NOT NULL DEFAULT 0,
                max_uses INTEGER,
                expires_at TIMESTAMPTZ,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE UNIQUE INDEX IF NOT EXISTS redemption_codes_code ON redemption_codes (UPPER(code));
            CREATE TABLE IF NOT EXISTS redemption_redeemed (
                code_id INTEGER NOT NULL REFERENCES redemption_codes(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                redeemed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (code_id, user_id)
            );
            CREATE TABLE IF NOT EXISTS redemption_books (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS redemption_book_questions (
                id SERIAL PRIMARY KEY,
                book_id INTEGER NOT NULL REFERENCES redemption_books(id) ON DELETE CASCADE,
                page INTEGER NOT NULL,
                line INTEGER NOT NULL,
                word INTEGER NOT NULL,
                answer TEXT NOT NULL,
                UNIQUE (book_id, page, line, word)
            );
            CREATE TABLE IF NOT EXISTS redemption_redeemed_books (
                book_id INTEGER NOT NULL REFERENCES redemption_books(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                redeemed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (book_id, user_id)
            );
        """;

        try(Statement statement = connection.createStatement()) {
            statement.execute(sql);
        }

        int added = seedBooks(connection);
        System.out.println("Redemption tables are ready. Synced " + added + " books from redemption_books.json");
    }

    private static int seedBooks(Connection connection) throws SQLException {
        JsonNode books = JsonUtil.readJsonFile(booksFile);
        if(books == null) {
            System.out.println("Couldn't read redemption_books.json, no books to redeem");
            return 0;
        }

        String bookSql = "INSERT INTO redemption_books (id, name) VALUES (?, ?) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name";
        String questionSql = "INSERT INTO redemption_book_questions (book_id, page, line, word, answer) VALUES (?, ?, ?, ?, ?) ON CONFLICT (book_id, page, line, word) DO UPDATE SET answer = EXCLUDED.answer";
        try(PreparedStatement bookStatement = connection.prepareStatement(bookSql); PreparedStatement questionStatement = connection.prepareStatement(questionSql)) {
            for(Map.Entry<String, JsonNode> entry : books.properties()) {
                int bookId = Integer.parseInt(entry.getKey());
                bookStatement.setInt(1, bookId);
                bookStatement.setString(2, entry.getValue().get("name").asText());
                bookStatement.addBatch();

                addQuestions(questionStatement, bookId, entry.getValue().get("questions"));
            }

            bookStatement.executeBatch();
            questionStatement.executeBatch();
        }

        return books.size();
    }

    private static void addQuestions(PreparedStatement statement, int bookId, JsonNode questions) throws SQLException {
        for(JsonNode question : questions) {
            statement.setInt(1, bookId);
            statement.setInt(2, question.get(0).asInt());
            statement.setInt(3, question.get(1).asInt());
            statement.setInt(4, question.get(2).asInt());
            statement.setString(5, question.get(3).asText());
            statement.addBatch();
        }
    }
}
