package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ScheduledFuture;

public class CardMatch {
    private final List<Player> players = new ArrayList<>();
    private int seconds = 10;
    private ScheduledFuture<?> countdown;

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
