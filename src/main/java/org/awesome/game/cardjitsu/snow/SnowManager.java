package org.awesome.game.cardjitsu.snow;

import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.SenseiVisits;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public class SnowManager {
    public static final String SNOW_DOJO_ROOM = "SnowDojoScene";

    private static final Map<String, SnowGame> games = new HashMap<>();
    private static final Map<Server, SnowQueue> queues = new HashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static void send(GameWorld world, SnowPlayer player, Map<String, Object> message) {
        CardJitsuManager.send(world, player, "card_snow", message);
    }

    static ScheduledFuture<?> schedule(Runnable task, int delay) {
        return timer.schedule(() -> runTask(task), delay, TimeUnit.MILLISECONDS);
    }

    private static synchronized void runTask(Runnable task) {
        task.run();
    }

    public static Map<String, Object> getInfo(String schema, PenguinData penguin) {
        List<Card> deck = CardJitsuManager.getDeck(schema, penguin.getId());

        return Map.of(
            "type", "info",
            "rank", CardOperations.getSuitNinja(schema, penguin.getId(), SnowProgress.SUIT)[0],
            "member", penguin.isMember(),
            "fire", getPowerCards(deck, SnowElement.FIRE).size(),
            "water", getPowerCards(deck, SnowElement.WATER).size(),
            "snow", getPowerCards(deck, SnowElement.SNOW).size()
        );
    }

    private static List<Card> getPowerCards(List<Card> deck, SnowElement element) {
        return deck.stream().filter(card -> card.power() > 0 && card.element().equals(element.cardElement())).toList();
    }

    public static synchronized void join(Server server, String username, SnowElement element) {
        Player player = findPlayer(server, username);
        if(player == null || element == null || isPlaying(server.getWorld(), username)) {
            return;
        }

        SnowQueue queue = queues.computeIfAbsent(server, newServer -> new SnowQueue());
        queue.add(createPlayer(server.getWorld(), player, element));

        queue.removeIf(waiting -> findPlayer(server, waiting.username()) == null);
        List<SnowPlayer> match = queue.takeMatch();
        if(!match.isEmpty()) {
            startGame(server.getWorld(), match);
        }

        showWaitingPlayers(server, queue);
    }

    private static void showWaitingPlayers(Server server, SnowQueue queue) {
        for(SnowPlayer player : queue.waitingPlayers()) {
            send(server.getWorld(), player, Map.of(
                "type", "waiting",
                "ninjas", queue.findMatch(player).stream().map(SnowManager::getWaitingNinja).toList()
            ));
        }
    }

    private static Map<String, Object> getWaitingNinja(SnowPlayer player) {
        return Map.of("id", player.element().id(), "name", player.displayName());
    }

    private static Player findPlayer(Server server, String username) {
        GameWorld world = server.getWorld();

        return SnowProgress.SUIT.equals(SenseiVisits.getGame(world, username)) ? SenseiVisits.getPlayer(world, username) : null;
    }

    private static SnowPlayer createPlayer(GameWorld world, Player player, SnowElement element) {
        String schema = world.getSchema();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, player.getUsername());
        int rank = CardOperations.getSuitNinja(schema, penguin.getId(), SnowProgress.SUIT)[0];
        List<Card> powerCards = getPowerCards(CardJitsuManager.getDeck(schema, penguin.getId()), element);

        return new SnowPlayer(player.getUsername(), player.getDisplayName(), penguin.getId(), player.getColor(), rank, element, penguin.isMember(), powerCards);
    }

    private static void startGame(GameWorld world, List<SnowPlayer> players) {
        SnowGame game = new SnowGame(world, players);
        for(SnowPlayer player : players) {
            games.put(world.getUser(player.username()), game);
        }

        game.load();
    }

    public static synchronized boolean isPlaying(GameWorld world, String username) {
        return games.containsKey(world.getUser(username));
    }

    public static synchronized void ready(GameWorld world, String username) {
        SnowGame game = games.get(world.getUser(username));
        if(game != null) {
            game.ready(username);
        }
    }

    public static synchronized void choose(GameWorld world, String username, String choice, int value, SnowTile tile) {
        SnowGame game = games.get(world.getUser(username));
        if(game != null) {
            game.choose(username, choice, value, tile);
        }
    }

    public static synchronized void leave(GameWorld world, String username) {
        queues.forEach((server, queue) -> {
            if(server.getWorld() == world && queue.remove(username)) {
                showWaitingPlayers(server, queue);
            }
        });

        SnowGame game = games.remove(world.getUser(username));
        if(game != null) {
            game.leave(username);
        }
    }
}
