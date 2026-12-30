package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.PenguinData;

import java.util.List;

public class IglooLikeOperations {
    private static final int MAX_LISTED = 100;

    public static List<PenguinData> getPlayers(String schema, int layoutId) {
        return PenguinOperations.getPenguins(schema, "JOIN igloo_likes liked ON liked.user_id = id WHERE liked.layout_id = ? ORDER BY liked.liked_at DESC LIMIT ?", layoutId, MAX_LISTED);
    }

    public static int countLikes(String schema, int layoutId) {
        return Query.getInt(schema, "SELECT likes FROM igloo_layouts WHERE id = ?", 0, layoutId);
    }

    public static int getSecondsToNextLike(String schema, int userId, int layoutId) {
        String sql = """
            SELECT CEIL(EXTRACT(EPOCH FROM CURRENT_DATE + 1 - LOCALTIMESTAMP)) FROM igloo_likes
            WHERE layout_id = ? AND user_id = ? AND liked_at::date >= CURRENT_DATE
        """;

        return Query.getInt(schema, sql, 0, layoutId, userId);
    }

    public static boolean like(String schema, int userId, int layoutId) {
        String sql = """
            WITH liked AS (
                INSERT INTO igloo_likes (layout_id, user_id) SELECT id, ? FROM igloo_layouts WHERE id = ?
                ON CONFLICT (layout_id, user_id) DO UPDATE SET liked_at = NOW() WHERE igloo_likes.liked_at::date < CURRENT_DATE
                RETURNING layout_id
            )
            UPDATE igloo_layouts SET likes = likes + 1 WHERE id IN (SELECT layout_id FROM liked)
        """;

        return Query.update(schema, sql, userId, layoutId) > 0;
    }
}
