package org.awesome.game.minigames;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.packets.world.LeaveRoomPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class MinigameManager {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "minigames.json");
    private static final int MAX_GAME_SCORE = 999999999;

    private static final JsonNode data = JsonUtil.readJsonFile(DATA);
    private static final Map<GameWorld, Map<String, GameSession>> sessions = new EnumMap<>(GameWorld.class);

    static {
        for(GameWorld world : GameWorld.values()) {
            sessions.put(world, new ConcurrentHashMap<>());
        }
    }

    public static void joinGame(GameWorld world, String username, int gameId, SimpMessagingTemplate messagingTemplate) {
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        Player player = room == null ? null : room.getPlayerByUsername(username);
        if(player == null || getGame(gameId) == null) {
            return;
        }

        sessions.get(world).put(username, new GameSession(gameId, room.getRoomName(), (int) player.getX(), (int) player.getY(), false));
        LeaveRoomPacket.leaveRoom(world, room, username, messagingTemplate);
    }

    public static void gameOver(GameWorld world, String username, int score, SimpMessagingTemplate messagingTemplate) {
        GameSession session = sessions.get(world).get(username);
        if(session == null) {
            awardCoins(world, username, Math.max(WaddleManager.takePayout(world, username), 0), 0, false, messagingTemplate);
            return;
        }

        JsonNode game = getGame(session.game());
        int stampGroup = game.path("stampGroup").asInt(0);
        if(session.paid() || score < 0 || score >= MAX_GAME_SCORE) {
            awardCoins(world, username, 0, stampGroup, false, messagingTemplate);
            return;
        }

        int coins = game.path("scoreIsCoins").asBoolean() ? score : score / 10;
        sessions.get(world).put(username, session.payOut());
        awardCoins(world, username, coins, stampGroup, false, messagingTemplate);
    }

    public static void awardCoins(GameWorld world, String username, int coins, int stampGroup, boolean table, SimpMessagingTemplate messagingTemplate) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null) {
            return;
        }

        List<Integer> owned = StampOperations.getStamps(world.getSchema(), penguin.getId());
        List<Integer> gameStamps = getGameStamps(world, stampGroup);
        int ownedGame = (int) gameStamps.stream().filter(owned::contains).count();
        int earned = !gameStamps.isEmpty() && ownedGame == gameStamps.size() ? coins * 2 : coins;
        int total = PenguinOperations.addCoins(world.getSchema(), penguin.getId(), earned);

        Map<String, Object> response = new HashMap<>();
        response.put("coins", total);
        response.put("earned", earned);
        // TODO: game stamps earned this session, once games save their stamps
        response.put("stamps", List.of());
        response.put("gameStamps", ownedGame);
        response.put("totalGameStamps", gameStamps.size());
        response.put("gameStampList", gameStamps);
        response.put("ownedStamps", gameStamps.stream().filter(owned::contains).toList());
        response.put("totalStamps", owned.size());
        response.put("table", table);
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/game_over", response);
    }

    public static int[] takeSpawn(GameWorld world, String username, String roomId) {
        GameSession session = sessions.get(world).remove(username);
        if(session == null || world != GameWorld.OLD || !session.room().equals(roomId)) {
            return null;
        }

        return new int[] { session.x(), session.y() };
    }

    public static int getGameId(GameWorld world, String username) {
        GameSession session = sessions.get(world).get(username);

        return session == null ? 0 : session.game();
    }

    public static void forget(GameWorld world, String username) {
        sessions.get(world).remove(username);
    }

    private static JsonNode getGame(int gameId) {
        return data == null ? null : data.path("games").get(String.valueOf(gameId));
    }

    private static List<Integer> getGameStamps(GameWorld world, int stampGroup) {
        List<Integer> ret = new ArrayList<>();
        JsonNode group = data == null ? null : data.path("groups").get(String.valueOf(stampGroup));
        if(group == null) {
            return ret;
        }

        for(JsonNode stamp : group) {
            if(world.getStampManager().getStamp(stamp.asInt()) != null) {
                ret.add(stamp.asInt());
            }
        }

        return ret;
    }
}
