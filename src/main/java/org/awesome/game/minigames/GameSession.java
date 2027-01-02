package org.awesome.game.minigames;

import org.awesome.game.minigames.replay.GameReplay;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;

public record GameSession(int game, String room, int x, int y, boolean puffle, boolean paid, List<Integer> earnedStamps, GameTrack track, GameReplay replay, long startedAt) {
    public GameSession(int game, String room, int x, int y, boolean puffle, GameTrack track, GameReplay replay) {
        this(game, room, x, y, puffle, false, new CopyOnWriteArrayList<>(), track, replay, System.nanoTime());
    }

    public GameSession payOut() {
        return new GameSession(game, room, x, y, puffle, true, earnedStamps, track, replay, startedAt);
    }

    public int getSeconds() {
        return (int) TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - startedAt);
    }
}
