package org.awesome.game.minigames;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;

public record GameSession(int game, String room, int x, int y, boolean paid, List<Integer> earnedStamps, GameTrack track, long startedAt) {
    public GameSession(int game, String room, int x, int y, GameTrack track) {
        this(game, room, x, y, false, new CopyOnWriteArrayList<>(), track, System.nanoTime());
    }

    public GameSession payOut() {
        return new GameSession(game, room, x, y, true, earnedStamps, track, startedAt);
    }

    public int getSeconds() {
        return (int) TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - startedAt);
    }
}
