package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class CardMatchmaking {
    private static final Map<Server, List<String>> queues = new HashMap<>();
    private static final Map<Server, List<CardMatch>> matches = new HashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static synchronized void join(Server server, String username) {
        List<String> queue = getQueue(server);
        Player player = getDojoPlayer(server, username);
        if(player == null || queue.contains(username) || findMatch(server, username) != null || CardJitsuManager.isPlaying(server.getWorld(), username)) {
            return;
        }

        queue.add(username);
        send(server, username, Map.of("type", "join", "name", player.getDisplayName()));
        tryMatch(server);
    }

    public static synchronized void joinSensei(Server server, String username) {
        Player player = getDojoPlayer(server, username);
        if(player == null || CardJitsuManager.isPlaying(server.getWorld(), username)) {
            return;
        }

        leave(server, username);
        send(server, username, Map.of("type", "start"));
        WaddleManager.startSenseiMatch(server, player);
    }

    public static synchronized void leave(Server server, String username) {
        getQueue(server).remove(username);
        CardMatch match = findMatch(server, username);
        if(match == null) {
            return;
        }

        cancelMatch(server, match);
        for(Player player : match.players()) {
            if(!player.getUsername().equals(username)) {
                returnToQueue(server, player);
            }
        }

        tryMatch(server);
    }

    private static List<String> getQueue(Server server) {
        return queues.computeIfAbsent(server, newServer -> new ArrayList<>());
    }

    private static List<CardMatch> getMatches(Server server) {
        return matches.computeIfAbsent(server, newServer -> new ArrayList<>());
    }

    private static CardMatch findMatch(Server server, String username) {
        return getMatches(server).stream().filter(match -> match.hasPlayer(username)).findFirst().orElse(null);
    }

    private static void cancelMatch(Server server, CardMatch match) {
        match.cancel();
        getMatches(server).remove(match);
    }

    private static void returnToQueue(Server server, Player player) {
        if(getDojoPlayer(server, player.getUsername()) != null) {
            getQueue(server).add(0, player.getUsername());
            send(server, player.getUsername(), Map.of("type", "tick", "timer", -1, "first", player.getDisplayName()));
        }
    }

    private static void tryMatch(Server server) {
        List<String> queue = getQueue(server);
        queue.removeIf(username -> getDojoPlayer(server, username) == null);
        if(queue.size() < 2) {
            return;
        }

        Player firstPlayer = getDojoPlayer(server, queue.remove(0));
        Player secondPlayer = getDojoPlayer(server, queue.remove(0));
        CardMatch match = new CardMatch(List.of(firstPlayer, secondPlayer));
        getMatches(server).add(match);
        sendToMatch(server, match, Map.of("type", "tick", "timer", -1, "first", firstPlayer.getDisplayName(), "second", secondPlayer.getDisplayName()));
        match.setCountdown(timer.scheduleAtFixedRate(() -> countDown(server, match), 0, 1, TimeUnit.SECONDS));
    }

    private static synchronized void countDown(Server server, CardMatch match) {
        if(!getMatches(server).contains(match)) {
            return;
        }

        for(Player player : match.players()) {
            if(getDojoPlayer(server, player.getUsername()) == null) {
                leave(server, player.getUsername());
                return;
            }
        }

        if(match.seconds() < 0) {
            cancelMatch(server, match);
            sendToMatch(server, match, Map.of("type", "start"));
            WaddleManager.startCardMatch(server, match.players());
            return;
        }

        sendToMatch(server, match, Map.of("type", "tick", "timer", match.seconds()));
        match.tick();
    }

    private static Player getDojoPlayer(Server server, String username) {
        Room room = server.getRoomManager().getPlayerRoom(username);
        if(room == null || !room.getRoomName().equals(WaddleManager.DOJO_ROOM)) {
            return null;
        }

        return room.getPlayer(username);
    }

    private static void sendToMatch(Server server, CardMatch match, Map<String, Object> message) {
        for(Player player : match.players()) {
            send(server, player.getUsername(), message);
        }
    }

    private static void send(Server server, String username, Map<String, Object> message) {
        Messenger.sendToPlayer(server.getWorld(), username, "card_match", message);
    }
}
