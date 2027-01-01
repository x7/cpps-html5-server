package org.awesome.game.tables;

import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.util.RateLimit;
import org.awesome.websocket.Messenger;

import java.time.Duration;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class TableManager {
    private static final String LODGE = "SkiLodgeScene";
    private static final String ATTIC = "AtticScene";
    private static final String BOOK_ROOM = "BookRoomScene";
    private static final String SHIP_QUARTERS = "ShipQuartersScene";

    // the coins have to drop and the board closes after 1.5 seconds, so the game cant even go this fast
    private static final RateLimit gameLimit = new RateLimit(15, Duration.ofSeconds(30));
    private static final Map<Server, Map<Integer, Table>> tables = new HashMap<>();
    private static final Map<String, Table> playerTables = new HashMap<>();

    private interface TableCreator {
        Table create(Server server, int id, String room);
    }

    private static Map<Integer, Table> getServerTables(Server server) {
        return tables.computeIfAbsent(server, TableManager::createTables);
    }

    private static Map<Integer, Table> createTables(Server server) {
        Map<Integer, Table> serverTables = new LinkedHashMap<>();
        addTables(serverTables, server, LODGE, FourTable::new, 205, 206, 207);
        addTables(serverTables, server, ATTIC, FourTable::new, 200, 201, 202, 203);
        addTables(serverTables, server, BOOK_ROOM, MancalaTable::new, 100, 101, 103, 104);
        addTables(serverTables, server, SHIP_QUARTERS, TreasureTable::new, 300, 301, 302, 303, 304, 305, 306, 307);
        if(server.getWorld() == GameWorld.OLD) {
            addTables(serverTables, server, ATTIC, FourTable::new, 204);
            addTables(serverTables, server, BOOK_ROOM, MancalaTable::new, 102);
        }

        return serverTables;
    }

    private static void addTables(Map<Integer, Table> serverTables, Server server, String room, TableCreator creator, int... ids) {
        for(int id : ids) {
            serverTables.put(id, creator.create(server, id, room));
        }
    }

    public static synchronized Map<String, Object> getTables(Server server, String roomName) {
        Map<String, Object> roomTables = new LinkedHashMap<>();
        for(Table table : getServerTables(server).values()) {
            if(table.room().equals(roomName)) {
                roomTables.put(String.valueOf(table.id()), table.getPlayerCount());
            }
        }

        return roomTables;
    }

    public static synchronized void joinTable(Server server, String username, int tableId) {
        GameWorld world = server.getWorld();
        Table table = getServerTables(server).get(tableId);
        Room room = server.getRoomManager().getPlayerRoom(username);
        if(table == null || room == null || !room.getRoomName().equals(table.room()) || playerTables.containsKey(world.getUser(username))) {
            return;
        }

        String displayName = room.getPlayer(username).getDisplayName();
        int seat = table.sit(username, displayName);
        playerTables.put(world.getUser(username), table);
        Messenger.sendToPlayer(world, username, "join_table", Map.of(
            "table", table.id(),
            "seat", seat,
            "names", table.getNames(),
            "board", table.getBoard(),
            "turn", table.getTurn(),
            "started", table.isStarted()
        ));
        if(seat < 0) {
            return;
        }

        sendToOthers(table, username, "table_update", Map.of("seat", seat, "name", displayName));
        sendPlayerCount(table);
        if(table.isStarted()) {
            sendToTable(table, "table_start", Map.of("table", tableId, "board", table.getBoard()));
        }
    }

    public static synchronized void leaveTable(GameWorld world, String username) {
        Table table = playerTables.remove(world.getUser(username));
        if(table == null) {
            return;
        }

        int seat = table.seatOf(username);
        if(seat >= 0 && table.isStarted()) {
            sendToOthers(table, username, "table_close", Map.of("name", table.nameOf(seat)));
            closeTable(table);
            return;
        }

        table.stand(username);
        if(seat >= 0) {
            sendToTable(table, "table_update", Map.of("seat", seat, "name", ""));
            sendPlayerCount(table);
        }
    }

    public static synchronized void playMove(GameWorld world, String username, int moveId) {
        Table table = playerTables.get(world.getUser(username));
        Map<String, Object> move = table == null ? null : table.move(table.seatOf(username), moveId);
        if(move == null) {
            return;
        }

        sendToTable(table, "table_move", move);
        Map<String, Object> result = table.getResult();
        if(result == null) {
            return;
        }

        sendToTable(table, "table_over", result);
        int[] payouts = table.getPayouts();
        for(int seat = 0; seat < payouts.length; seat++) {
            String player = table.playerAt(seat);
            gameLimit.tryUse(world.getUser(player));
            List<Integer> newStamps = table.getEarnedStamps().stream().filter(stamp -> world.getStampManager().giveStamp(world, player, stamp)).toList();
            MinigameManager.awardCoins(world, player, payouts[seat], table.getStampGroup(), newStamps, true);
        }

        closeTable(table);
    }

    public static boolean isPlayingTooFast(GameWorld world, String username) {
        return gameLimit.isUsedUp(world.getUser(username));
    }

    private static void closeTable(Table table) {
        GameWorld world = table.server().getWorld();
        table.getMembers().forEach(member -> playerTables.remove(world.getUser(member)));
        table.reset();
        sendPlayerCount(table);
    }

    private static void sendToTable(Table table, String queue, Map<String, Object> message) {
        sendToOthers(table, null, queue, message);
    }

    private static void sendToOthers(Table table, String username, String queue, Map<String, Object> message) {
        for(String member : table.getMembers()) {
            if(!member.equals(username)) {
                Messenger.sendToPlayer(table.server().getWorld(), member, queue, message);
            }
        }
    }

    private static void sendPlayerCount(Table table) {
        Server server = table.server();
        Messenger.sendToRoom(server.getWorld(), server.getRoomManager().getRoom(table.room()), "update_table", Map.of("room", table.room(), "table", table.id(), "count", table.getPlayerCount()));
    }
}
