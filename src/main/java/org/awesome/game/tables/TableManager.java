package org.awesome.game.tables;

import org.awesome.dto.Player;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.EnumMap;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public class TableManager {
    private static final String LODGE = "SkiLodgeScene";
    private static final String ATTIC = "AtticScene";
    private static final String BOOK = "BookRoomScene";
    private static final String SHIP_QUARTERS = "ShipQuartersScene";

    private static final Map<GameWorld, TableWorld> worlds = new EnumMap<>(GameWorld.class);

    static {
        for(GameWorld world : GameWorld.values()) {
            TableWorld state = new TableWorld();
            state.add(LODGE, FourTable::new, 205, 206, 207);
            state.add(ATTIC, FourTable::new, 200, 201, 202, 203);
            state.add(BOOK, MancalaTable::new, 100, 101, 103, 104);
            state.add(SHIP_QUARTERS, TreasureTable::new, 300, 301, 302, 303, 304, 305, 306, 307);
            if(world == GameWorld.OLD) {
                state.add(ATTIC, FourTable::new, 204);
                state.add(BOOK, MancalaTable::new, 102);
            }

            worlds.put(world, state);
        }
    }

    public static synchronized Map<String, Object> getTables(GameWorld world, String roomName) {
        Map<String, Object> ret = new LinkedHashMap<>();
        for(Table table : worlds.get(world).tables().values()) {
            if(table.room().equals(roomName)) {
                ret.put(String.valueOf(table.id()), table.count());
            }
        }

        return ret;
    }

    public static synchronized void joinTable(GameWorld world, String username, int id, SimpMessagingTemplate messagingTemplate) {
        TableWorld state = worlds.get(world);
        Table table = state.tables().get(id);
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        if(table == null || room == null || !room.getRoomName().equals(table.room()) || state.members().containsKey(username)) {
            return;
        }

        Player player = room.getPlayerByUsername(username);
        int seat = table.sit(username, player.getDisplayName());
        if(seat < 0) {
            table.watch(username);
        }

        state.members().put(username, table);
        sendJoin(world, username, table, seat, messagingTemplate);
        if(seat < 0) {
            return;
        }

        sendToTable(world, table, username, "table_update", Map.of("seat", seat, "name", player.getDisplayName()), messagingTemplate);
        broadcastTable(world, table, messagingTemplate);
        if(table.isStarted()) {
            sendToTable(world, table, null, "table_start", Map.of("table", id, "board", table.getBoard()), messagingTemplate);
        }
    }

    public static synchronized void leaveTable(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        TableWorld state = worlds.get(world);
        Table table = state.members().remove(username);
        if(table == null) {
            return;
        }

        int seat = table.seatOf(username);
        if(seat < 0) {
            table.stand(username);
            return;
        }

        if(table.isStarted()) {
            sendToTable(world, table, username, "table_close", Map.of("name", table.nameOf(seat)), messagingTemplate);
            closeTable(world, table, messagingTemplate);
            return;
        }

        table.stand(username);
        Map<String, Object> update = new HashMap<>();
        update.put("seat", seat);
        update.put("name", "");
        sendToTable(world, table, null, "table_update", update, messagingTemplate);
        broadcastTable(world, table, messagingTemplate);
    }

    public static synchronized void sendMove(GameWorld world, String username, int value, SimpMessagingTemplate messagingTemplate) {
        Table table = worlds.get(world).members().get(username);
        if(table == null) {
            return;
        }

        Map<String, Object> move = table.move(table.seatOf(username), value);
        if(move == null) {
            return;
        }

        sendToTable(world, table, null, "table_move", move, messagingTemplate);

        Map<String, Object> result = table.getResult();
        if(result == null) {
            return;
        }

        sendToTable(world, table, null, "table_over", result, messagingTemplate);
        payPlayers(world, table, messagingTemplate);
        closeTable(world, table, messagingTemplate);
    }

    private static void payPlayers(GameWorld world, Table table, SimpMessagingTemplate messagingTemplate) {
        int[] payouts = table.getPayouts();
        for(int seat = 0; seat < payouts.length; seat++) {
            String player = table.playerAt(seat);
            if(player == null) {
                continue;
            }

            MinigameManager.awardCoins(world, player, payouts[seat], 0, true, messagingTemplate);
        }
    }

    public static synchronized void onDisconnect(GameWorld world, String username, SimpMessagingTemplate messagingTemplate) {
        leaveTable(world, username, messagingTemplate);
    }

    private static void closeTable(GameWorld world, Table table, SimpMessagingTemplate messagingTemplate) {
        Map<String, Table> members = worlds.get(world).members();
        for(String member : table.members()) {
            members.remove(member);
        }

        table.reset();
        broadcastTable(world, table, messagingTemplate);
    }

    private static void sendJoin(GameWorld world, String username, Table table, int seat, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("table", table.id());
        ret.put("seat", seat);
        ret.put("names", table.getNames());
        ret.put("board", table.getBoard());
        ret.put("turn", table.getTurn());
        ret.put("started", table.isStarted());
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/join_table", ret);
    }

    private static void sendToTable(GameWorld world, Table table, String skip, String queue, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        List<String> members = table.members();
        for(String member : members) {
            if(member.equals(skip)) {
                continue;
            }

            messagingTemplate.convertAndSendToUser(world.getUser(member), "/queue/" + queue, data);
        }
    }

    private static void broadcastTable(GameWorld world, Table table, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> update = new HashMap<>();
        update.put("room", table.room());
        update.put("table", table.id());
        update.put("count", table.count());
        messagingTemplate.convertAndSend(world.getTopic("update_table"), Optional.of(update));
    }
}
