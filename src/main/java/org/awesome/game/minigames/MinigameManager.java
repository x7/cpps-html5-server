package org.awesome.game.minigames;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.minigames.replay.GameReplay;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.world.LeaveRoomPacket;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class MinigameManager {
    public static final int NO_SCORE = -1;
    private static final int SPARE_COINS = 20;
    private static final int PUFFLE_HAND_ITEMS = 750;
    private static final JsonNode minigames = JsonUtil.readGameData("minigames.json");
    private static final Map<String, GameSession> sessions = new ConcurrentHashMap<>();

    public static void joinGame(Server server, String username, int gameId) {
        GameWorld world = server.getWorld();
        Room room = server.getRoomManager().getPlayerRoom(username);
        if(room == null || getGame(gameId).isMissingNode()) {
            return;
        }

        Player player = room.getPlayer(username);
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        boolean puffle = hasPuffle(player, getGame(gameId).path("puffle").asInt());
        GameReplay replay = GameReplay.create(gameId, penguin != null && penguin.isMember(), puffle);
        sessions.put(world.getUser(username), new GameSession(gameId, room.getRoomName(), (int) player.getX(), (int) player.getY(), puffle, new GameTrack(getGame(gameId)), replay));
        LeaveRoomPacket.leaveForGame(server, room, username);
    }

    // old puffles are walked as a hand item
    private static boolean hasPuffle(Player player, int type) {
        if(type == 0) {
            return false;
        }

        Object walking = player.getPuffle() == null ? null : player.getPuffle().get("type");

        return Integer.valueOf(type).equals(walking) || player.getItems().getOrDefault("hand", 0) == PUFFLE_HAND_ITEMS + type;
    }

    public static void gameOver(GameWorld world, String username, int score) {
        GameSession session = getSession(world, username);
        if(session == null) {
            awardCoins(world, username, Math.max(WaddleManager.takePayout(world, username), 0), 0, List.of(), false);
            return;
        }

        JsonNode game = getGame(session.game());
        int stampGroup = game.path("stampGroup").asInt();
        if(session.paid() || score < 0) {
            awardCoins(world, username, 0, stampGroup, session.earnedStamps(), false);
            return;
        }

        sessions.put(world.getUser(username), session.payOut());
        int playedScore = session.replay() == null ? score : Math.min(score, session.replay().getScore());
        awardCoins(world, username, getCoins(session, playedScore), stampGroup, session.earnedStamps(), false);
    }

    public static int getCoins(GameSession session, int score) {
        JsonNode game = getGame(session.game());
        int coinsPerMinute = game.path("coinsPerMinute").asInt();
        if(coinsPerMinute > 0) {
            return session.getSeconds() * coinsPerMinute / 60;
        }

        if(!session.track().isTracked()) {
            Logger.log(LogType.WARN, "Game " + session.game() + " has no earnings in minigames.json so it can't pay coins");
            return 0;
        }

        return game.path("scoreIsCoins").asBoolean() ? score : score / 10;
    }

    public static boolean paysByTime(GameSession session) {
        return getGame(session.game()).has("coinsPerMinute");
    }

    public static int getMaxCoins(GameSession session) {
        int coinsPerMinute = getGame(session.game()).path("maxCoinsPerMinute").asInt();
        if(coinsPerMinute == 0) {
            return Integer.MAX_VALUE;
        }

        return SPARE_COINS + session.getSeconds() * coinsPerMinute / 60;
    }

    public static void earnStamp(GameWorld world, String username, int stampId) {
        GameSession session = getSession(world, username);
        if(session == null || !isGameStamp(world, session, stampId) || findStampProblem(world, username, session, stampId) != null) {
            return;
        }

        if(world.getStampManager().giveStamp(world, username, stampId)) {
            session.earnedStamps().add(stampId);
        }
    }

    public static boolean isGameStamp(GameWorld world, GameSession session, int stampId) {
        return getGameStamps(world, getGame(session.game()).path("stampGroup").asInt()).contains(stampId);
    }

    public static String findStampProblem(GameWorld world, String username, GameSession session, int stampId) {
        if(session.replay() != null) {
            return session.replay().hasStamp(stampId) ? null : "didn't do what it needs";
        }

        return StampRules.findProblem(world, username, session, minigames.path("stampRules").path(String.valueOf(stampId)));
    }

    public static void awardCoins(GameWorld world, String username, int coins, int stampGroup, List<Integer> earnedStamps, boolean table) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        Map<String, Object> response = createStampData(world, penguin.getId(), stampGroup, earnedStamps);
        int totalGameStamps = (int) response.get("totalGameStamps");
        boolean hasEveryStamp = totalGameStamps > 0 && response.get("gameStamps").equals(totalGameStamps);
        int earned = hasEveryStamp ? coins * 2 : coins;

        response.put("coins", PenguinOperations.addCoins(world.getSchema(), penguin.getId(), earned));
        response.put("earned", earned);
        response.put("table", table);
        Messenger.sendToPlayer(world, username, "game_over", response);
    }

    public static Map<String, Object> createStampData(GameWorld world, int userId, int stampGroup, List<Integer> earnedStamps) {
        List<Integer> stamps = StampOperations.getStamps(world.getSchema(), userId);
        List<Integer> gameStamps = getGameStamps(world, stampGroup);
        List<Integer> ownedGameStamps = gameStamps.stream().filter(stamps::contains).toList();

        Map<String, Object> stampData = new HashMap<>();
        stampData.put("stamps", earnedStamps);
        stampData.put("gameStamps", ownedGameStamps.size());
        stampData.put("totalGameStamps", gameStamps.size());
        stampData.put("gameStampList", gameStamps);
        stampData.put("ownedStamps", ownedGameStamps);
        stampData.put("totalStamps", stamps.size());

        return stampData;
    }

    public static int[] takeSpawn(GameWorld world, String username, String roomName) {
        GameSession session = sessions.remove(world.getUser(username));
        if(session == null || world != GameWorld.OLD || !session.room().equals(roomName)) {
            return null;
        }

        return new int[] { session.x(), session.y() };
    }

    public static GameSession getSession(GameWorld world, String username) {
        return sessions.get(world.getUser(username));
    }

    public static int getGameId(GameWorld world, String username) {
        GameSession session = getSession(world, username);

        return session == null ? 0 : session.game();
    }

    public static void forget(GameWorld world, String username) {
        sessions.remove(world.getUser(username));
    }

    public static boolean savesProgress(int gameId) {
        return getGame(gameId).path("savesProgress").asBoolean();
    }

    private static JsonNode getGame(int gameId) {
        return minigames.path("games").path(String.valueOf(gameId));
    }

    private static List<Integer> getGameStamps(GameWorld world, int stampGroup) {
        List<Integer> gameStamps = new ArrayList<>();
        for(JsonNode stamp : minigames.path("groups").path(String.valueOf(stampGroup))) {
            if(world.getStampManager().getStamp(stamp.asInt()) != null) {
                gameStamps.add(stamp.asInt());
            }
        }

        return gameStamps;
    }
}
