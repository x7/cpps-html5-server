package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.util.JsonUtil;

import java.util.Map;

public class GameSaveOperations {
    public static Map<?, ?> getProgress(String schema, int userId, int gameId) {
        String sql = "SELECT progress FROM game_saves WHERE user_id = ? AND game_id = ?";
        Map<?, ?> progress = Query.getFirst(schema, sql, row -> JsonUtil.objectMapper.readValue(row.getString(1), Map.class), userId, gameId);
        if(progress == null) {
            return Map.of();
        }

        return progress;
    }

    public static void saveProgress(String schema, int userId, int gameId, String progress) {
        String sql = "INSERT INTO game_saves (user_id, game_id, progress) VALUES (?, ?, ?::jsonb) ON CONFLICT (user_id, game_id) DO UPDATE SET progress = EXCLUDED.progress, saved_at = NOW()";

        Query.update(schema, sql, userId, gameId, progress);
    }
}
