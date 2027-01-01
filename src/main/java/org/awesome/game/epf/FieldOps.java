package org.awesome.game.epf;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.FieldOpOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.spydrills.SpyDrills;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.packets.Packet;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class FieldOps {
    public static final String COMMAND_ROOM = "EpfCommandRoomScene";
    private static final int MEDALS = 1;
    private static final int SPOT_SIZE = 70;
    private static final LocalDate FIRST_WEEK = LocalDate.of(2026, 12, 27);
    private static final JsonNode data = JsonUtil.readGameData("old/field_ops.json");
    private static final Map<String, Long> startTimes = new ConcurrentHashMap<>();

    public static Map<String, Object> getFieldOp(GameWorld world, int userId) {
        int week = getWeek();
        JsonNode fieldOp = getFieldOp(week);
        Map<String, Object> info = new HashMap<>();
        info.put("room", fieldOp.path("room").asText());
        info.put("x", fieldOp.path("x").asInt());
        info.put("y", fieldOp.path("y").asInt());
        info.put("game", fieldOp.path("game").asText());
        info.put("orders", fieldOp.path("orders").asText());
        info.put("message", fieldOp.path("message").asText());
        info.put("character", getCharacter(fieldOp.path("character").asText()));
        info.put("status", FieldOpOperations.getStatus(world.getSchema(), userId, week));

        return info;
    }

    private static Map<String, Object> getCharacter(String name) {
        JsonNode character = data.path("characters").path(name);

        return Map.of(
            "portrait", character.path("portrait").asInt(),
            "name", character.path("name").asText(),
            "title", character.path("title").asText()
        );
    }

    public static void sendFieldOp(Packet packet) {
        packet.reply("field_op", Map.of(
            "fieldOp", getFieldOp(packet.world(), packet.userId()),
            "medals", PenguinOperations.getEpfMedals(packet.schema(), packet.userId()),
            "careerMedals", PenguinOperations.getEpfCareerMedals(packet.schema(), packet.userId())
        ));
    }

    public static void accept(GameWorld world, String username, int userId) {
        Room room = world.getServerManager().getPlayerRoom(username);
        if(room == null || !room.getRoomName().equals(COMMAND_ROOM) || !EpfAgents.isAgent(world.getSchema(), userId)) {
            return;
        }

        FieldOpOperations.accept(world.getSchema(), userId, getWeek());
    }

    public static boolean isInProgress(GameWorld world, int userId) {
        return FieldOpOperations.isInProgress(world.getSchema(), userId, getWeek());
    }

    public static void start(GameWorld world, String username) {
        startTimes.putIfAbsent(world.getUser(username), System.nanoTime());
    }

    public static String findProblem(GameWorld world, String username) {
        Long startedAt = startTimes.get(world.getUser(username));
        if(startedAt == null) {
            return "finished the field op without playing it";
        }

        String game = getFieldOp(getWeek()).path("game").asText();
        long seconds = AnimationWatch.getMillisSince(startedAt) / 1000;
        int shortestTime = SpyDrills.getSeconds(game);

        return seconds >= shortestTime ? null : "finished " + game + " in " + seconds + " of at least " + shortestTime + " seconds";
    }

    public static void forget(GameWorld world, String username) {
        startTimes.remove(world.getUser(username));
    }

    public static void finish(GameWorld world, String username, int userId) {
        int week = getWeek();
        if(!isOnSpot(world, username, getFieldOp(week)) || findProblem(world, username) != null) {
            return;
        }

        forget(world, username);

        if(FieldOpOperations.complete(world.getSchema(), userId, week)) {
            EpfAgents.addMedals(world, username, userId, MEDALS);
        }
    }

    private static boolean isOnSpot(GameWorld world, String username, JsonNode fieldOp) {
        Room room = world.getServerManager().getPlayerRoom(username);
        if(room == null || !room.getRoomName().equals(fieldOp.path("room").asText())) {
            return false;
        }

        Player player = room.getPlayer(username);
        int x = fieldOp.path("x").asInt();
        int y = fieldOp.path("y").asInt();

        return player != null && player.isStandingIn(x - SPOT_SIZE, y - SPOT_SIZE, x + SPOT_SIZE, y + SPOT_SIZE);
    }

    private static int getWeek() {
        return (int) Math.floorDiv(ChronoUnit.DAYS.between(FIRST_WEEK, LocalDate.now()), 7L) + 1;
    }

    private static JsonNode getFieldOp(int week) {
        JsonNode fieldOps = data.path("fieldOps");

        return fieldOps.get(Math.floorMod(week - 1, fieldOps.size()));
    }
}
