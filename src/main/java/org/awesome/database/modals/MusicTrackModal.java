package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class MusicTrackModal {
    @DatabaseInit(order = 6)
    public static void createMusicTracksTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS music_tracks (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                name TEXT NOT NULL,
                song TEXT NOT NULL,
                shared BOOLEAN NOT NULL DEFAULT FALSE,
                likes INTEGER NOT NULL DEFAULT 0,
                saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
            CREATE INDEX IF NOT EXISTS music_tracks_user ON music_tracks (user_id);
            CREATE TABLE IF NOT EXISTS music_track_likes (
                track_id INTEGER NOT NULL REFERENCES music_tracks(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES penguins(id) ON DELETE CASCADE,
                liked_on DATE NOT NULL,
                PRIMARY KEY (track_id, user_id)
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'music_tracks' is ready.");
    }
}
