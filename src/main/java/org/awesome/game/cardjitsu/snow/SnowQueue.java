package org.awesome.game.cardjitsu.snow;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Predicate;

public class SnowQueue {
    private final List<SnowPlayer> waitingPlayers = new ArrayList<>();

    public void add(SnowPlayer player) {
        remove(player.username());
        waitingPlayers.add(player);
    }

    public boolean remove(String username) {
        return removeIf(player -> player.username().equals(username));
    }

    public boolean removeIf(Predicate<SnowPlayer> condition) {
        return waitingPlayers.removeIf(condition);
    }

    public List<SnowPlayer> waitingPlayers() {
        return waitingPlayers;
    }

    public List<SnowPlayer> takeMatch() {
        for(SnowPlayer player : waitingPlayers) {
            List<SnowPlayer> match = findMatch(player);
            if(match.size() == SnowElement.values().length) {
                waitingPlayers.removeAll(match);

                return match;
            }
        }

        return List.of();
    }

    public List<SnowPlayer> findMatch(SnowPlayer player) {
        List<SnowPlayer> match = new ArrayList<>();
        for(SnowElement element : SnowElement.values()) {
            waitingPlayers.stream()
                .filter(other -> other.element() == element && (element != player.element() || other == player))
                .min(Comparator.comparingInt(other -> Math.abs(other.rank() - player.rank())))
                .ifPresent(match::add);
        }

        return match;
    }
}
