package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.database.Query;

import java.util.List;
import java.util.Map;

public class MusicTrackOperations {
    private static final int MAX_SHARED_LIST = 50;
    private static final String TRACK_OWNER = PenguinOperations.DISPLAY_NAME.replace("|| id", "|| penguins.id");
    private static final Map<String, Integer> MAX_TRACKS = Map.of(Database.OLD, 6, Database.MODERN, 12);

    public static List<Map<String, Object>> getTracks(String schema, int userId) {
        return Query.getAll(schema, "SELECT id, name, shared, likes FROM music_tracks WHERE user_id = ? ORDER BY id", Query::readColumns, userId);
    }

    public static List<Map<String, Object>> getSharedTracks(String schema, int userId) {
        String sql = """
            SELECT track.id, track.name, track.likes, penguins.username, %s AS "displayName",
                NOT EXISTS (SELECT 1 FROM music_track_likes liked WHERE liked.track_id = track.id AND liked.user_id = ? AND liked.liked_on = CURRENT_DATE) AS "canLike"
            FROM (SELECT id, user_id, name, likes, saved_at FROM music_tracks WHERE shared ORDER BY saved_at DESC LIMIT ?) track
            JOIN penguins ON penguins.id = track.user_id
            ORDER BY track.saved_at DESC
        """.formatted(TRACK_OWNER);

        return Query.getAll(schema, sql, Query::readColumns, userId, MAX_SHARED_LIST);
    }

    public static List<Map<String, Object>> getPlaylist(String schema, String serverId) {
        String sql = """
            SELECT track.id, track.name, track.likes, penguins.username, %s AS "displayName" FROM music_tracks track
            JOIN penguins ON penguins.id = track.user_id
            WHERE track.shared AND LOWER(penguins.username) IN (SELECT LOWER(username) FROM online_players WHERE server_id = ?)
            ORDER BY track.id
        """.formatted(TRACK_OWNER);

        return Query.getAll(schema, sql, Query::readColumns, serverId);
    }

    public static Map<String, Object> getSong(String schema, int trackId) {
        return Query.getFirst(schema, "SELECT id, song FROM music_tracks WHERE id = ?", Query::readColumns, trackId);
    }

    public static boolean ownsTrack(String schema, int userId, int trackId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM music_tracks WHERE id = ? AND user_id = ?", 0, trackId, userId) > 0;
    }

    public static boolean saveTrack(String schema, int userId, String name, String song) {
        String sql = "INSERT INTO music_tracks (user_id, name, song) SELECT ?, ?, ? WHERE (SELECT COUNT(*) FROM music_tracks WHERE user_id = ?) < ?";

        return Query.update(schema, sql, userId, name, song, userId, MAX_TRACKS.get(schema)) > 0;
    }

    public static boolean deleteTrack(String schema, int userId, int trackId) {
        boolean deleted = Query.update(schema, "DELETE FROM music_tracks WHERE id = ? AND user_id = ?", trackId, userId) > 0;
        if(deleted) {
            String igloos = Database.MODERN.equals(schema) ? "igloo_layouts" : "igloos";
            Query.update(schema, "UPDATE " + igloos + " SET music = 0 WHERE user_id = ? AND music = ?", userId, -trackId);
        }

        return deleted;
    }

    public static boolean shareTrack(String schema, int userId, int trackId, boolean shared) {
        String sql = "UPDATE music_tracks SET shared = (id = ? AND ?) WHERE user_id = ? AND EXISTS (SELECT 1 FROM music_tracks WHERE id = ? AND user_id = ?)";

        return Query.update(schema, sql, trackId, shared, userId, trackId, userId) > 0;
    }

    public static boolean canLike(String schema, String username, int trackId) {
        String sql = """
            SELECT COUNT(*) FROM music_track_likes liked JOIN penguins ON penguins.id = liked.user_id
            WHERE liked.track_id = ? AND penguins.username = ? AND liked.liked_on = CURRENT_DATE
        """;

        return Query.getInt(schema, sql, 0, trackId, username) == 0;
    }

    public static boolean likeTrack(String schema, int userId, int trackId) {
        String sql = """
            INSERT INTO music_track_likes (track_id, user_id, liked_on) SELECT id, ?, CURRENT_DATE FROM music_tracks WHERE id = ? AND shared
            ON CONFLICT (track_id, user_id) DO UPDATE SET liked_on = EXCLUDED.liked_on WHERE music_track_likes.liked_on < EXCLUDED.liked_on
        """;

        boolean liked = Query.update(schema, sql, userId, trackId) > 0;
        if(liked) {
            Query.update(schema, "UPDATE music_tracks SET likes = likes + 1 WHERE id = ?", trackId);
        }

        return liked;
    }
}
