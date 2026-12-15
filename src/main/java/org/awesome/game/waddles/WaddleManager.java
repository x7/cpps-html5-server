package org.awesome.game.waddles;

import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.world.LeaveRoomPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.*;

public class WaddleManager {
    public static final String SLED_ROOM = "SkiHillScene";
    public static final String DOJO_ROOM = "DojoScene";
    private static final String GAME_SLED = "sled";
    private static final String GAME_CARD = "card";
    private static final int MODE_MATCH = 2;
    private static final int MODE_SENSEI = 3;

    private static final Map<GameWorld, WaddleWorld> worlds = new EnumMap<>(GameWorld.class);

    static {
        for(GameWorld world : GameWorld.values()) {
            WaddleWorld state = new WaddleWorld();
            state.add(new Waddle(100, SLED_ROOM, GAME_SLED, 4));
            state.add(new Waddle(101, SLED_ROOM, GAME_SLED, 3));
            state.add(new Waddle(102, SLED_ROOM, GAME_SLED, 2));
            state.add(new Waddle(103, SLED_ROOM, GAME_SLED, 2));
            for(int id = 200; id <= 203; id++) {
                state.add(new Waddle(id, DOJO_ROOM, GAME_CARD, 2));
            }

            worlds.put(world, state);
        }
    }

    public static synchronized Map<String, Object> getWaddles(GameWorld world, String roomName) {
        Map<String, Object> ret = new LinkedHashMap<>();
        for(Waddle waddle : worlds.get(world).waddles().values()) {
            if(waddle.room().equals(roomName)) {
                ret.put(String.valueOf(waddle.id()), waddle.getSeats());
            }
        }

        return ret;
    }

    public static synchronized void joinWaddle(GameWorld world, String username, int id, SimpMessagingTemplate messagingTemplate) {
        WaddleWorld state = worlds.get(world);
        Waddle waddle = state.waddles().get(id);
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        if(waddle == null || room == null || !room.getRoomName().equals(waddle.room()) || state.seated().containsKey(username)) {
            sendJoin(world, username, id, -1, messagingTemplate);
            return;
        }

        Player player = room.getPlayerByUsername(username);
        int seat = waddle.sit(player);
        if(seat < 0) {
            sendJoin(world, username, id, -1, messagingTemplate);
            return;
        }

        state.seated().put(username, waddle);
        sendJoin(world, username, id, seat, messagingTemplate);
        broadcastWaddle(world, waddle, messagingTemplate);

        if(waddle.isFull()) {
            startGame(world, waddle, messagingTemplate);
        }
    }

    public static synchronized void leaveWaddle(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        Waddle waddle = worlds.get(world).seated().remove(username);
        if(waddle == null) {
            return;
        }

        waddle.stand(username);
        broadcastWaddle(world, waddle, messagingTemplate);
    }

    public static synchronized void sendMove(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        Map<String, SledGame> games = worlds.get(world).games();
        SledGame game = games.get(username);
        if(game == null) {
            return;
        }

        Map<String, Object> move = new HashMap<>();
        move.put("seat", game.seatOf(username));
        move.put("code", data.get("code"));
        move.put("y", data.get("y"));
        move.put("time", data.get("time"));
        for(String other : game.players()) {
            if(other.equals(username) || games.get(other) != game) {
                continue;
            }

            messagingTemplate.convertAndSendToUser(world.getUser(other), "/queue/sled_move", move);
        }
    }

    public static synchronized void setReady(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        SledGame game = worlds.get(world).games().get(username);
        if(game == null) {
            return;
        }

        game.setReady(username);
        tryStart(world, game, messagingTemplate);
    }

    public static synchronized int takePayout(GameWorld world, String username) {
        SledGame game = worlds.get(world).games().get(username);
        if(game == null) {
            return -1;
        }

        return game.takePayout(username);
    }

    public static synchronized void leaveGame(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        SledGame game = worlds.get(world).games().remove(username);
        if(game == null) {
            return;
        }

        tryStart(world, game, messagingTemplate);
    }

    private static void tryStart(GameWorld world, SledGame game, SimpMessagingTemplate messagingTemplate) {
        Map<String, SledGame> games = worlds.get(world).games();
        Set<String> inGame = new HashSet<>();
        for(String player : game.players()) {
            if(games.get(player) == game) {
                inGame.add(player);
            }
        }

        if(inGame.isEmpty() || !game.tryStart(inGame)) {
            return;
        }

        for(String player : inGame) {
            messagingTemplate.convertAndSendToUser(world.getUser(player), "/queue/sled_start", Map.of("waddle", game.waddle()));
        }
    }

    public static synchronized boolean isSledding(GameWorld world, String username) {
        return worlds.get(world).games().containsKey(username);
    }

    public static synchronized void onDisconnect(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        leaveWaddle(world, username, messagingTemplate);
        leaveGame(world, username, messagingTemplate);
    }

    private static void startGame(GameWorld world, Waddle waddle, SimpMessagingTemplate messagingTemplate) {
        WaddleWorld state = worlds.get(world);
        List<Player> players = waddle.empty();
        boolean card = waddle.game().equals(GAME_CARD);
        if(card) {
            CardJitsuManager.createGame(world, players, messagingTemplate);
        }

        SledGame game = card ? null : new SledGame(waddle.id(), players.stream().map(Player::getUsername).toList());
        List<Map<String, Object>> list = new ArrayList<>();
        for(Player player : players) {
            state.seated().remove(player.getUsername());
            if(game != null) {
                state.games().put(player.getUsername(), game);
            }

            list.add(playerInfo(player));
        }

        broadcastWaddle(world, waddle, messagingTemplate);
        sendStart(world, waddle.id(), waddle.game(), MODE_MATCH, list, messagingTemplate);
    }

    public static void startCard(GameWorld world, List<Player> players, SimpMessagingTemplate messagingTemplate) {
        CardJitsuManager.createGame(world, players, messagingTemplate);
        sendStart(world, -1, GAME_CARD, MODE_MATCH, players.stream().map(WaddleManager::playerInfo).toList(), messagingTemplate);
    }

    public static void startSensei(GameWorld world, Player player, SimpMessagingTemplate messagingTemplate) {
        CardJitsuManager.createSenseiGame(world, player, messagingTemplate);

        Map<String, Object> sensei = new HashMap<>();
        sensei.put("username", CardJitsuManager.SENSEI_NAME);
        sensei.put("displayName", CardJitsuManager.SENSEI_NAME);
        sensei.put("color", CardJitsuManager.SENSEI_COLOR);
        sensei.put("hand", 0);
        sensei.put("bot", true);
        sendStart(world, -1, GAME_CARD, MODE_SENSEI, List.of(sensei, playerInfo(player)), messagingTemplate);
    }

    private static Map<String, Object> playerInfo(Player player) {
        Map<String, Object> info = new HashMap<>();
        info.put("username", player.getUsername());
        info.put("displayName", player.getDisplayName());
        info.put("color", player.getColor());
        info.put("hand", player.getItems().getOrDefault("hand", 0));

        return info;
    }

    private static void sendStart(GameWorld world, int waddleId, String game, int mode, List<Map<String, Object>> players, SimpMessagingTemplate messagingTemplate) {
        for(int seat = 0; seat < players.size(); seat++) {
            if(Boolean.TRUE.equals(players.get(seat).get("bot"))) {
                continue;
            }

            String username = (String) players.get(seat).get("username");
            Map<String, Object> start = new HashMap<>();
            start.put("waddle", waddleId);
            start.put("game", game);
            start.put("seat", seat);
            start.put("mode", mode);
            start.put("players", players);

            Room room = world.getRoomManager().getRoomByPlayerUsername(username);
            if(room != null) {
                LeaveRoomPacket.leaveRoom(world, room, username, messagingTemplate);
            }

            messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/start_waddle", start);
        }
    }

    private static void sendJoin(GameWorld world, String username, int id, int seat, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("waddle", id);
        ret.put("seat", seat);
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/join_waddle", ret);
    }

    private static void broadcastWaddle(GameWorld world, Waddle waddle, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> update = new HashMap<>();
        update.put("room", waddle.room());
        update.put("waddle", waddle.id());
        update.put("seats", waddle.getSeats());
        messagingTemplate.convertAndSend(world.getTopic("update_waddle"), Optional.of(update));
    }
}
