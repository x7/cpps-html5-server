package org.awesome.game.minigames;

public record GameSession(int game, String room, int x, int y, boolean paid) {
    public GameSession payOut() {
        return new GameSession(game, room, x, y, true);
    }
}
