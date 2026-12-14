package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public class CardMatchmaking {
    private static final String QUEUE = "/queue/card_match";
    private static final int COUNTDOWN = 10;

    private static final Map<GameWorld, List<String>> queues = new EnumMap<>(GameWorld.class);
    private static final Map<GameWorld, List<Match>> matches = new EnumMap<>(GameWorld.class);
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    private static class Match {
        private final List<Player> players;
        private int seconds = COUNTDOWN;
        private ScheduledFuture<?> task;

        private Match(List<Player> players) {
            this.players = players;
        }

        private boolean has(String username) {
            return players.stream().anyMatch(player -> player.getUsername().equals(username));
        }
    }

    static {
        for(GameWorld world : GameWorld.values()) {
            queues.put(world, new ArrayList<>());
            matches.put(world, new ArrayList<>());
        }
    }

    public static synchronized void join(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        List<String> queue = queues.get(world);
        Player player = playerInDojo(world, username);
        if(player == null || queue.contains(username) || findMatch(world, username) != null || CardJitsuManager.isPlaying(world, username)) {
            return;
        }

        queue.add(username);
        send(world, username, Map.of("type", "join", "name", player.getDisplayName()), messagingTemplate);
        tryMatch(world, messagingTemplate);
    }

    public static synchronized void joinSensei(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        Player player = playerInDojo(world, username);
        if(player == null || CardJitsuManager.isPlaying(world, username)) {
            return;
        }

        leave(world, username, messagingTemplate);
        send(world, username, Map.of("type", "start"), messagingTemplate);
        WaddleManager.startSensei(world, player, messagingTemplate);
    }

    public static synchronized void leave(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        queues.get(world).remove(username);

        Match match = findMatch(world, username);
        if(match == null) {
            return;
        }

        cancelMatch(world, match);
        for(Player other : match.players) {
            if(!other.getUsername().equals(username)) {
                requeue(world, other, messagingTemplate);
            }
        }

        tryMatch(world, messagingTemplate);
    }

    private static Match findMatch(GameWorld world, String username) {
        for(Match match : matches.get(world)) {
            if(match.has(username)) {
                return match;
            }
        }

        return null;
    }

    private static void cancelMatch(GameWorld world, Match match) {
        if(match.task != null) {
            match.task.cancel(false);
        }

        matches.get(world).remove(match);
    }

    private static void requeue(GameWorld world, Player player, SimpMessagingTemplate messagingTemplate) {
        if(playerInDojo(world, player.getUsername()) == null) {
            return;
        }

        queues.get(world).add(0, player.getUsername());
        Map<String, Object> tick = new HashMap<>();
        tick.put("type", "tick");
        tick.put("timer", -1);
        tick.put("first", player.getDisplayName());
        send(world, player.getUsername(), tick, messagingTemplate);
    }

    private static void tryMatch(GameWorld world, SimpMessagingTemplate messagingTemplate) {
        List<String> queue = queues.get(world);
        List<Player> players = new ArrayList<>();
        for(String name : List.copyOf(queue)) {
            Player player = playerInDojo(world, name);
            if(player == null) {
                queue.remove(name);
                continue;
            }

            players.add(player);
            if(players.size() == 2) {
                break;
            }
        }

        if(players.size() < 2) {
            return;
        }

        Map<String, Object> tick = Map.of("type", "tick", "timer", -1, "first", players.get(0).getDisplayName(), "second", players.get(1).getDisplayName());
        Match match = new Match(players);
        for(Player player : players) {
            queue.remove(player.getUsername());
            send(world, player.getUsername(), tick, messagingTemplate);
        }

        matches.get(world).add(match);
        countdown(world, match, messagingTemplate);
        match.task = timer.scheduleAtFixedRate(() -> countdown(world, match, messagingTemplate), 1, 1, TimeUnit.SECONDS);
    }

    private static synchronized void countdown(GameWorld world, Match match, SimpMessagingTemplate messagingTemplate) {
        if(!matches.get(world).contains(match)) {
            return;
        }

        for(Player player : match.players) {
            if(playerInDojo(world, player.getUsername()) == null) {
                leave(world, player.getUsername(), messagingTemplate);
                return;
            }
        }

        if(match.seconds < 0) {
            startMatch(world, match, messagingTemplate);
            return;
        }

        for(Player player : match.players) {
            send(world, player.getUsername(), Map.of("type", "tick", "timer", match.seconds), messagingTemplate);
        }

        match.seconds--;
    }

    private static void startMatch(GameWorld world, Match match, SimpMessagingTemplate messagingTemplate) {
        cancelMatch(world, match);
        for(Player player : match.players) {
            send(world, player.getUsername(), Map.of("type", "start"), messagingTemplate);
        }

        WaddleManager.startCard(world, match.players, messagingTemplate);
    }

    private static Player playerInDojo(GameWorld world, String username) {
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        if(room == null || !room.getRoomName().equals(WaddleManager.DOJO_ROOM)) {
            return null;
        }

        return room.getPlayerByUsername(username);
    }

    private static void send(GameWorld world, String username, Map<String, Object> message, SimpMessagingTemplate messagingTemplate) {
        messagingTemplate.convertAndSendToUser(world.getUser(username), QUEUE, message);
    }
}
