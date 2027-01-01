package org.awesome.database.modals;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@DatabaseModal
public class RedemptionModal {
    @DatabaseInit(order = 4)
    public static void createRedemptionTables(Connection connection) throws SQLException {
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
            ALTER TABLE redemption_codes ADD COLUMN IF NOT EXISTS cards INTEGER[] NOT NULL DEFAULT '{}';
            ALTER TABLE redemption_codes ADD COLUMN IF NOT EXISTS puffles INTEGER[] NOT NULL DEFAULT '{}';
            ALTER TABLE redemption_codes ADD COLUMN IF NOT EXISTS picks INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE redemption_codes ADD COLUMN IF NOT EXISTS golden BOOLEAN NOT NULL DEFAULT FALSE;
            CREATE UNIQUE INDEX IF NOT EXISTS redemption_codes_code ON redemption_codes (UPPER(code));
            CREATE TABLE IF NOT EXISTS redemption_redeemed (
                code_id INTEGER NOT NULL REFERENCES redemption_codes(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                redeemed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                PRIMARY KEY (code_id, user_id)
            );
            CREATE TABLE IF NOT EXISTS redemption_puffles (
                id SERIAL PRIMARY KEY,
                code_id INTEGER NOT NULL REFERENCES redemption_codes(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                kind INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS redemption_puffles_user ON redemption_puffles (user_id);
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

        TableSetup.run(connection, sql);

        int added = seedBooks(connection);
        Logger.log(LogType.DATABASE, "Redemption tables are ready. Synced " + added + " books from redemption_books.json");
    }

    private static int seedBooks(Connection connection) throws SQLException {
        JsonNode books = JsonUtil.readGameData("redemption_books.json");
        List<Object[]> bookRows = new ArrayList<>();
        List<Object[]> questionRows = new ArrayList<>();
        for(Map.Entry<String, JsonNode> entry : books.properties()) {
            int bookId = Integer.parseInt(entry.getKey());
            bookRows.add(new Object[] { bookId, entry.getValue().get("name").asText() });

            for(JsonNode question : entry.getValue().get("questions")) {
                questionRows.add(new Object[] { bookId, question.get(0).asInt(), question.get(1).asInt(), question.get(2).asInt(), question.get(3).asText() });
            }
        }

        String bookSql = "INSERT INTO redemption_books (id, name) VALUES (?, ?) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name";
        String questionSql = "INSERT INTO redemption_book_questions (book_id, page, line, word, answer) VALUES (?, ?, ?, ?, ?) ON CONFLICT (book_id, page, line, word) DO UPDATE SET answer = EXCLUDED.answer";
        TableSetup.runBatch(connection, bookSql, bookRows);
        TableSetup.runBatch(connection, questionSql, questionRows);

        return books.size();
    }
}
