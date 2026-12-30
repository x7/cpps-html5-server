package org.awesome.database.operations;

import org.awesome.database.Query;

import java.util.List;
import java.util.Map;

public class BlogOperations {
    private static final String POST_COLUMNS = "id, title, message, picture IS NOT NULL AS has_picture, created_at, edited_at";

    public static List<Map<String, Object>> getPosts(String schema, int before, int limit) {
        return getPosts(schema, POST_COLUMNS, before, limit);
    }

    public static List<Map<String, Object>> getPostsWithAuthors(String schema, int before, int limit) {
        return getPosts(schema, POST_COLUMNS + ", author", before, limit);
    }

    private static List<Map<String, Object>> getPosts(String schema, String columns, int before, int limit) {
        String sql = "SELECT " + columns + " FROM blog_posts WHERE id < ? ORDER BY id DESC LIMIT ?";

        return Query.getAll(schema, sql, Query::readColumns, before, limit);
    }

    public static byte[] getPicture(String schema, int id) {
        return Query.getFirst(schema, "SELECT picture FROM blog_posts WHERE id = ?", row -> row.getBytes(1), id);
    }

    public static boolean addPost(String schema, String title, String message, byte[] picture, String author) {
        String sql = "INSERT INTO blog_posts (title, message, picture, author) VALUES (?, ?, CAST(? AS BYTEA), ?)";

        return Query.update(schema, sql, title, message, picture, author) > 0;
    }

    public static boolean editPost(String schema, int id, String title, String message, byte[] picture, boolean keepPicture) {
        String sql = """
            UPDATE blog_posts SET title = ?, message = ?, edited_at = NOW(),
            picture = COALESCE(CAST(? AS BYTEA), CASE WHEN ? THEN picture END)
            WHERE id = ?
        """;

        return Query.update(schema, sql, title, message, picture, keepPicture, id) > 0;
    }

    public static String deletePost(String schema, int id) {
        return Query.getFirst(schema, "DELETE FROM blog_posts WHERE id = ? RETURNING title", row -> row.getString(1), id);
    }
}
