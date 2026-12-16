package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;

import java.util.List;
import java.util.concurrent.ScheduledFuture;

public class CardMatch {
    private final List<Player> players;
    private int seconds = 10;
    private ScheduledFuture<?> countdown;

    public CardMatch(List<Player> players) {
        this.players = players;
    }

    public List<Player> players() {
        return players;
    }

    public boolean hasPlayer(String username) {
        return players.stream().anyMatch(player -> player.getUsername().equals(username));
    }

    public int seconds() {
        return seconds;
    }

    public void tick() {
        seconds--;
    }

    public void setCountdown(ScheduledFuture<?> countdown) {
        this.countdown = countdown;
    }

    public void cancel() {
        countdown.cancel(false);
    }
}
