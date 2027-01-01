package org.awesome.game.cardjitsu.water;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardStamps;
import org.awesome.game.world.GameWorld;
import org.awesome.util.RateLimit;

import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

public class WaterManager {
    private static final int SENSEI_SEAT = 1;
    private static final int SENSEI_RANK = 5;

    // loading, the countdown and walking back to a mat take longer than this
    private static final RateLimit raceLimit = new RateLimit(10, Duration.ofMinutes(2));
    private static final Map<String, WaterGame> games = new HashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static synchronized void createGame(GameWorld world, List<Player> players) {
        List<WaterPlayer> waterPlayers = new ArrayList<>();
        for(Player player : players) {
            waterPlayers.add(createPlayer(world, player, waterPlayers.size()));
        }

        addGame(world, new WaterGame(world, waterPlayers));
    }

    public static synchronized void createSenseiGame(GameWorld world, Player player) {
        WaterPlayer sensei = new WaterPlayer(CardJitsuManager.SENSEI_NAME, CardJitsuManager.SENSEI_NAME, -1, SENSEI_SEAT, CardJitsuManager.SENSEI_COLOR, SENSEI_RANK, List.of());
        addGame(world, new WaterGame(world, List.of(createPlayer(world, player, 0), sensei)));
    }

    private static WaterPlayer createPlayer(GameWorld world, Player player, int seat) {
        String schema = world.getSchema();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, player.getUsername());
        int rank = WaterProgress.PROGRESS.getRank(schema, penguin.getId());

        return new WaterPlayer(player.getUsername(), player.getDisplayName(), penguin.getId(), seat, player.getColor(), rank, CardJitsuManager.getDeck(schema, penguin.getId()));
    }

    private static void addGame(GameWorld world, WaterGame game) {
        for(WaterPlayer player : game.players()) {
            if(!player.isBot()) {
                games.put(world.getUser(player.username()), game);
            }
        }
    }

    public static void send(GameWorld world, WaterPlayer player, Map<String, Object> message) {
        CardJitsuManager.send(world, player, "card_water", message);
    }

    static ScheduledFuture<?> repeat(Runnable task, int startDelay, int delay) {
        return timer.scheduleAtFixedRate(() -> runTask(task), startDelay, delay, TimeUnit.MILLISECONDS);
    }

    private static synchronized void runTask(Runnable task) {
        task.run();
    }

    public static synchronized boolean isPlaying(GameWorld world, String username) {
        return games.containsKey(world.getUser(username));
    }

    public static synchronized void ready(GameWorld world, String username) {
        WaterGame game = games.get(world.getUser(username));
        if(game != null) {
            game.ready(game.getPlayer(username));
        }
    }

    public static synchronized void choose(GameWorld world, String username, String choice, int value) {
        WaterGame game = games.get(world.getUser(username));
        if(game == null) {
            return;
        }

        WaterPlayer player = game.getPlayer(username);
        switch(choice) {
            case "card" -> game.chooseCard(player, value);
            case "throw" -> game.playCard(player, value);
            case "jump" -> game.move(player, value);
        }
    }

    static void countRace(GameWorld world, WaterPlayer player) {
        raceLimit.tryUse(world.getUser(player.username()));
    }

    public static String findReadyProblem(GameWorld world, String username) {
        return raceLimit.isUsedUp(world.getUser(username)) ? "finished 10 races in 2 minutes" : null;
    }

    public static synchronized String findMoveProblem(GameWorld world, String username, String choice, int value) {
        WaterGame game = games.get(world.getUser(username));

        return game != null && choice.equals("jump") ? game.findProblem(game.getPlayer(username), value) : null;
    }

    public static synchronized void leave(GameWorld world, String username) {
        WaterGame game = games.remove(world.getUser(username));
        if(game != null) {
            WaterPlayer player = game.getPlayer(username);
            game.leave(player);
            CardStamps.showNewStamps(world, player, CardStamps.WATER_GROUP);
        }
    }
}
