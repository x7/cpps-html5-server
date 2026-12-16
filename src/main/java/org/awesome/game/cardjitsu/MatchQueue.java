package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class MatchQueue {
    private static final int MIN_PLAYERS = 2;
    private static final int NO_COUNTDOWN = -1;

    private final Server server;
    private final String game;
    private final int maxPlayers;
    private final List<String> waitingPlayers = new ArrayList<>();
    private final List<CardMatch> matches = new ArrayList<>();

    public MatchQueue(Server server, String game, int maxPlayers) {
        this.server = server;
        this.game = game;
        this.maxPlayers = maxPlayers;
    }

    public String game() {
        return game;
    }

    public void join(Player player) {
        String username = player.getUsername();
        if(waitingPlayers.contains(username) || findMatch(username) != null) {
            return;
        }

        waitingPlayers.add(username);
        send(username, Map.of("type", "join", "players", List.of(getPlayerInfo(player))));
        fillMatches();
    }

    public void leave(String username) {
        waitingPlayers.remove(username);
        CardMatch match = findMatch(username);
        if(match == null) {
            return;
        }

        cancelMatch(match);
        for(Player player : match.players()) {
            if(!player.getUsername().equals(username)) {
                returnToQueue(player);
            }
        }

        fillMatches();
    }

    public void countDown(CardMatch match) {
        if(!matches.contains(match)) {
            return;
        }

        for(Player player : match.players()) {
            if(getPlayer(player.getUsername()) == null) {
                leave(player.getUsername());
                return;
            }
        }

        if(match.seconds() < 0) {
            cancelMatch(match);
            sendToMatch(match, Map.of("type", "start"));
            WaddleManager.startCardMatch(server, game, match.players());
            return;
        }

        sendToMatch(match, Map.of("type", "tick", "timer", match.seconds()));
        match.tick();
    }

    public Player getPlayer(String username) {
        if(!game.equals(SenseiVisits.getGame(server.getWorld(), username))) {
            return null;
        }

        return SenseiVisits.getPlayer(server.getWorld(), username);
    }

    public void send(String username, Map<String, Object> message) {
        Messenger.sendToPlayer(server.getWorld(), username, "card_match", message);
    }

    private CardMatch findMatch(String username) {
        return matches.stream().filter(match -> match.hasPlayer(username)).findFirst().orElse(null);
    }

    private void cancelMatch(CardMatch match) {
        match.cancel();
        matches.remove(match);
    }

    private void returnToQueue(Player player) {
        if(getPlayer(player.getUsername()) != null) {
            waitingPlayers.add(0, player.getUsername());
            send(player.getUsername(), createPlayersMessage(List.of(player)));
        }
    }

    private void fillMatches() {
        waitingPlayers.removeIf(username -> getPlayer(username) == null);
        while(!waitingPlayers.isEmpty()) {
            CardMatch match = getOpenMatch();
            if(match == null) {
                return;
            }

            match.players().add(getPlayer(waitingPlayers.remove(0)));
            if(match.players().size() >= MIN_PLAYERS) {
                sendToMatch(match, createPlayersMessage(match.players()));
            }
        }
    }

    private CardMatch getOpenMatch() {
        for(CardMatch match : matches) {
            if(match.players().size() < maxPlayers) {
                return match;
            }
        }

        if(waitingPlayers.size() < MIN_PLAYERS) {
            return null;
        }

        CardMatch match = new CardMatch();
        matches.add(match);
        CardMatchmaking.startCountdown(this, match);

        return match;
    }

    private Map<String, Object> createPlayersMessage(List<Player> players) {
        return Map.of("type", "tick", "timer", NO_COUNTDOWN, "players", players.stream().map(MatchQueue::getPlayerInfo).toList());
    }

    private static Map<String, Object> getPlayerInfo(Player player) {
        return Map.of("name", player.getDisplayName(), "color", player.getColor());
    }

    private void sendToMatch(CardMatch match, Map<String, Object> message) {
        for(Player player : match.players()) {
            send(player.getUsername(), message);
        }
    }
}
