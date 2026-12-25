package org.awesome.game.minigames;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public record GameSession(int game, String room, int x, int y, boolean paid, List<Integer> earnedStamps) {
    public GameSession(int game, String room, int x, int y) {
        this(game, room, x, y, false, new CopyOnWriteArrayList<>());
    }

    public GameSession payOut() {
        return new GameSession(game, room, x, y, true, earnedStamps);
    }
}
