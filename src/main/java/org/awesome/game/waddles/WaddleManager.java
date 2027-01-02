package org.awesome.game.waddles;

import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.world.LeaveRoomPacket;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class WaddleManager {
    public static final String DOJO_ROOM = "DojoScene";
    public static final String FIRE_DOJO_ROOM = "FireDojoScene";
    public static final String WATER_DOJO_ROOM = "WaterDojoScene";
    public static final String CARD = "card";
    public static final String FIRE = "fire";
    public static final String WATER = "water";
    private static final String SLED_ROOM = "SkiHillScene";
    private static final String SLED = "sled";
    private static final int MODE_MATCH = 2;
    private static final int MODE_SENSEI = 3;
    private static final int NO_WADDLE = -1;

    private static final Map<Server, Map<Integer, Waddle>> waddles = new HashMap<>();
    private static final Map<String, Waddle> seatedPlayers = new HashMap<>();
    private static final Map<String, SledGame> sledGames = new HashMap<>();

    private static Map<Integer, Waddle> getServerWaddles(Server server) {
        return waddles.computeIfAbsent(server, WaddleManager::createWaddles);
    }

    private static Map<Integer, Waddle> createWaddles(Server server) {
        List<Waddle> serverWaddles = new ArrayList<>(List.of(
            new Waddle(server, 100, SLED_ROOM, SLED, 4),
            new Waddle(server, 101, SLED_ROOM, SLED, 3),
            new Waddle(server, 102, SLED_ROOM, SLED, 2),
            new Waddle(server, 103, SLED_ROOM, SLED, 2),
            new Waddle(server, 300, FIRE_DOJO_ROOM, FIRE, 2),
            new Waddle(server, 301, FIRE_DOJO_ROOM, FIRE, 2),
            new Waddle(server, 302, FIRE_DOJO_ROOM, FIRE, 3),
            new Waddle(server, 303, FIRE_DOJO_ROOM, FIRE, 4),
            new Waddle(server, 400, WATER_DOJO_ROOM, WATER, 2),
            new Waddle(server, 401, WATER_DOJO_ROOM, WATER, 2),
            new Waddle(server, 402, WATER_DOJO_ROOM, WATER, 3),
            new Waddle(server, 403, WATER_DOJO_ROOM, WATER, 4)
        ));
        for(int id = 200; id <= 203; id++) {
            serverWaddles.add(new Waddle(server, id, DOJO_ROOM, CARD, 2));
        }

        Map<Integer, Waddle> waddlesById = new LinkedHashMap<>();
        serverWaddles.forEach(waddle -> waddlesById.put(waddle.id(), waddle));

        return waddlesById;
    }

    public static synchronized Map<String, Object> getWaddles(Server server, String roomName) {
        Map<String, Object> roomWaddles = new LinkedHashMap<>();
        for(Waddle waddle : getServerWaddles(server).values()) {
            if(waddle.room().equals(roomName)) {
                roomWaddles.put(String.valueOf(waddle.id()), waddle.getSeats());
            }
        }

        return roomWaddles;
    }

    public static synchronized void joinWaddle(Server server, String username, int waddleId) {
        GameWorld world = server.getWorld();
        Waddle waddle = getServerWaddles(server).get(waddleId);
        Room room = server.getRoomManager().getPlayerRoom(username);
        boolean canSit = waddle != null && room != null && room.getRoomName().equals(waddle.room()) && !seatedPlayers.containsKey(world.getUser(username));
        int seat = canSit ? waddle.sit(room.getPlayer(username)) : -1;

        Messenger.sendToPlayer(world, username, "join_waddle", Map.of("waddle", waddleId, "seat", seat));
        if(seat < 0) {
            return;
        }

        seatedPlayers.put(world.getUser(username), waddle);
        sendWaddleUpdate(waddle);
        if(waddle.isFull()) {
            startWaddle(waddle);
        }
    }

    public static synchronized void leaveWaddle(GameWorld world, String username) {
        Waddle waddle = seatedPlayers.remove(world.getUser(username));
        if(waddle != null) {
            waddle.stand(username);
            sendWaddleUpdate(waddle);
        }
    }

    public static synchronized void sendMove(GameWorld world, String username, Map<String, Object> data) {
        SledGame sledGame = sledGames.get(world.getUser(username));
        if(sledGame == null || sledGame.hasCheated(username)) {
            return;
        }

        Map<String, Object> move = new HashMap<>();
        move.put("seat", sledGame.seatOf(username));
        move.put("code", data.get("code"));
        move.put("y", data.get("y"));
        move.put("time", data.get("time"));

        for(String player : getPlayersInGame(world, sledGame)) {
            if(!player.equals(username)) {
                Messenger.sendToPlayer(world, player, "sled_move", move);
            }
        }
    }

    public static synchronized String playSledMove(GameWorld world, String username, Object code, Double y, Double time) {
        SledGame sledGame = sledGames.get(world.getUser(username));

        return sledGame == null ? null : sledGame.playMove(username, code, y, time);
    }

    public static synchronized String finishSled(GameWorld world, String username) {
        SledGame sledGame = sledGames.get(world.getUser(username));

        return sledGame == null ? null : sledGame.finish(username);
    }

    public static synchronized void setReady(GameWorld world, String username) {
        SledGame sledGame = sledGames.get(world.getUser(username));
        if(sledGame != null) {
            sledGame.setReady(username);
            tryStartSledding(world, sledGame);
        }
    }

    public static synchronized int takePayout(GameWorld world, String username) {
        SledGame sledGame = sledGames.get(world.getUser(username));

        return sledGame == null ? -1 : sledGame.takePayout(username);
    }

    public static synchronized void leaveGame(GameWorld world, String username) {
        SledGame sledGame = sledGames.remove(world.getUser(username));
        if(sledGame != null) {
            tryStartSledding(world, sledGame);
        }
    }

    public static synchronized boolean isSledding(GameWorld world, String username) {
        return sledGames.containsKey(world.getUser(username));
    }

    private static List<String> getPlayersInGame(GameWorld world, SledGame sledGame) {
        return sledGame.players().stream().filter(player -> sledGames.get(world.getUser(player)) == sledGame).toList();
    }

    private static void tryStartSledding(GameWorld world, SledGame sledGame) {
        List<String> playersInGame = getPlayersInGame(world, sledGame);
        if(playersInGame.isEmpty() || !sledGame.tryStart(playersInGame)) {
            return;
        }

        for(String player : playersInGame) {
            Messenger.sendToPlayer(world, player, "sled_start", Map.of("waddle", sledGame.waddleId()));
        }
    }

    private static void startWaddle(Waddle waddle) {
        Server server = waddle.server();
        GameWorld world = server.getWorld();
        List<Player> players = waddle.empty();
        List<String> usernames = players.stream().map(Player::getUsername).toList();
        usernames.forEach(username -> seatedPlayers.remove(world.getUser(username)));

        createCardGame(world, waddle.game(), players);
        if(waddle.game().equals(SLED)) {
            SledGame sledGame = new SledGame(waddle.id(), usernames);
            usernames.forEach(username -> sledGames.put(world.getUser(username), sledGame));
        }

        sendWaddleUpdate(waddle);
        sendStart(server, waddle.id(), waddle.game(), MODE_MATCH, players.stream().map(WaddleManager::getPlayerInfo).toList());
    }

    private static void createCardGame(GameWorld world, String game, List<Player> players) {
        switch(game) {
            case CARD -> CardJitsuManager.createGame(world, players);
            case FIRE -> FireManager.createGame(world, players);
            case WATER -> WaterManager.createGame(world, players);
        }
    }

    public static void startCardMatch(Server server, String game, List<Player> players) {
        createCardGame(server.getWorld(), game, players);
        sendStart(server, NO_WADDLE, game, MODE_MATCH, players.stream().map(WaddleManager::getPlayerInfo).toList());
    }

    public static void startSenseiMatch(Server server, String game, Player player) {
        switch(game) {
            case CARD -> CardJitsuManager.createSenseiGame(server.getWorld(), player);
            case FIRE -> FireManager.createSenseiGame(server.getWorld(), player);
            case WATER -> WaterManager.createSenseiGame(server.getWorld(), player);
        }

        if(!game.equals(CARD)) {
            sendStart(server, NO_WADDLE, game, MODE_SENSEI, List.of(getPlayerInfo(player)));
            return;
        }

        Map<String, Object> sensei = Map.of(
            "username", CardJitsuManager.SENSEI_NAME,
            "displayName", CardJitsuManager.SENSEI_NAME,
            "color", CardJitsuManager.SENSEI_COLOR,
            "hand", 0,
            "bot", true
        );
        sendStart(server, NO_WADDLE, CARD, MODE_SENSEI, List.of(sensei, getPlayerInfo(player)));
    }

    private static Map<String, Object> getPlayerInfo(Player player) {
        return Map.of(
            "username", player.getUsername(),
            "displayName", player.getDisplayName(),
            "color", player.getColor(),
            "hand", player.getItems().getOrDefault("hand", 0)
        );
    }

    private static void sendStart(Server server, int waddleId, String game, int mode, List<Map<String, Object>> players) {
        for(int seat = 0; seat < players.size(); seat++) {
            if(players.get(seat).containsKey("bot")) {
                continue;
            }

            String username = players.get(seat).get("username").toString();
            LeaveRoomPacket.leaveForGame(server, server.getRoomManager().getPlayerRoom(username), username);
            Messenger.sendToPlayer(server.getWorld(), username, "start_waddle", Map.of("waddle", waddleId, "game", game, "seat", seat, "mode", mode, "players", players));
        }
    }

    private static void sendWaddleUpdate(Waddle waddle) {
        Server server = waddle.server();
        Messenger.sendToRoom(server.getWorld(), server.getRoomManager().getRoom(waddle.room()), "update_waddle", Map.of("room", waddle.room(), "waddle", waddle.id(), "seats", waddle.getSeats()));
    }
}
