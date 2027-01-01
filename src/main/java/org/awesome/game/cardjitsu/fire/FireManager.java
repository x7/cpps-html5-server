package org.awesome.game.cardjitsu.fire;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardStamps;
import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class FireManager {
    private static final int SENSEI_SEAT = 1;
    private static final int SENSEI_RANK = 5;

    private static final Map<String, FireGame> games = new HashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static synchronized void createGame(GameWorld world, List<Player> players) {
        List<FirePlayer> firePlayers = new ArrayList<>();
        for(Player player : players) {
            firePlayers.add(createPlayer(world, player, firePlayers.size()));
        }

        addGame(world, new FireGame(world, firePlayers));
    }

    public static synchronized void createSenseiGame(GameWorld world, Player player) {
        FirePlayer sensei = new FirePlayer(CardJitsuManager.SENSEI_NAME, CardJitsuManager.SENSEI_NAME, -1, SENSEI_SEAT, CardJitsuManager.SENSEI_COLOR, SENSEI_RANK, List.of(), FireBoard.getStartSpace(SENSEI_SEAT));
        addGame(world, new FireGame(world, List.of(createPlayer(world, player, 0), sensei)));
    }

    private static FirePlayer createPlayer(GameWorld world, Player player, int seat) {
        String schema = world.getSchema();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, player.getUsername());
        int rank = FireProgress.PROGRESS.getRank(schema, penguin.getId());

        return new FirePlayer(player.getUsername(), player.getDisplayName(), penguin.getId(), seat, player.getColor(), rank, CardJitsuManager.getDeck(schema, penguin.getId()), FireBoard.getStartSpace(seat));
    }

    private static void addGame(GameWorld world, FireGame game) {
        for(FirePlayer player : game.players()) {
            if(!player.isBot()) {
                games.put(world.getUser(player.username()), game);
            }
        }
    }

    public static void send(GameWorld world, FirePlayer player, Map<String, Object> message) {
        CardJitsuManager.send(world, player, "card_fire", message);
    }

    static void startTimer(FireGame game, int stepId, long delay) {
        timer.schedule(() -> timeOut(game, stepId), delay, TimeUnit.MILLISECONDS);
    }

    private static synchronized void timeOut(FireGame game, int stepId) {
        game.timeOut(stepId);
    }

    public static synchronized boolean isPlaying(GameWorld world, String username) {
        return games.containsKey(world.getUser(username));
    }

    public static synchronized void ready(GameWorld world, String username) {
        FireGame game = games.get(world.getUser(username));
        if(game != null) {
            game.ready(game.getPlayer(username));
        }
    }

    // a flagged move still counts, or the others would have to wait for the cheater
    public static synchronized String findReadyProblem(GameWorld world, String username) {
        FireGame game = games.get(world.getUser(username));

        if(game == null) {
            return null;
        }

        FirePlayer player = game.getPlayer(username);
        String problem = player.animations().finish();
        if(problem != null) {
            game.ready(player);
        }

        return problem;
    }

    public static synchronized String findMoveProblem(GameWorld world, String username, String choice, int value) {
        FireGame game = games.get(world.getUser(username));
        String problem = game == null ? null : game.findProblem(game.getPlayer(username), choice);
        if(problem != null) {
            choose(world, username, choice, value);
        }

        return problem;
    }

    public static synchronized void chooseElement(GameWorld world, String username, String element) {
        FireGame game = games.get(world.getUser(username));
        if(game != null) {
            game.chooseElement(game.getPlayer(username), element);
        }
    }

    public static synchronized void choose(GameWorld world, String username, String choice, int value) {
        FireGame game = games.get(world.getUser(username));
        if(game == null) {
            return;
        }

        FirePlayer player = game.getPlayer(username);
        switch(choice) {
            case "tablet" -> game.chooseTablet(player, value);
            case "space" -> game.chooseSpace(player, value);
            case "opponent" -> game.chooseOpponent(player, value);
            case "card" -> game.chooseCard(player, value);
        }
    }

    public static synchronized void leave(GameWorld world, String username) {
        FireGame game = games.remove(world.getUser(username));
        if(game != null) {
            FirePlayer player = game.getPlayer(username);
            game.leave(player);
            CardStamps.showNewStamps(world, player, CardStamps.FIRE_GROUP);
        }
    }
}
