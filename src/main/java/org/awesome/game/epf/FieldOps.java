package org.awesome.game.epf;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.FieldOpOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.spydrills.DrillPuzzle;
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
    private static final Map<String, StartedGame> startedGames = new ConcurrentHashMap<>();

    private record StartedGame(DrillPuzzle puzzle, long startedAt) {
    }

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
        packet.reply("field_op", createStatus(packet));
    }

    private static Map<String, Object> createStatus(Packet packet) {
        Map<String, Object> status = new HashMap<>();
        status.put("fieldOp", getFieldOp(packet.world(), packet.userId()));
        status.put("medals", PenguinOperations.getEpfMedals(packet.schema(), packet.userId()));
        status.put("careerMedals", PenguinOperations.getEpfCareerMedals(packet.schema(), packet.userId()));

        return status;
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

    // every try gets its own puzzle, the attempt number tells the client which one this is
    public static void start(Packet packet) {
        DrillPuzzle puzzle = DrillPuzzle.deal(getFieldOp(getWeek()).path("game").asText());
        startedGames.put(packet.world().getUser(packet.username()), new StartedGame(puzzle, System.nanoTime()));

        Map<String, Object> status = createStatus(packet);
        status.put("puzzle", puzzle.toMessage());
        status.put("attempt", packet.getNumber("attempt", 0));
        packet.reply("field_op", status);
    }

    public static String findProblem(Packet packet) {
        StartedGame started = startedGames.get(packet.world().getUser(packet.username()));
        if(started == null) {
            return "finished the field op without playing it";
        }

        String game = started.puzzle().drill();
        long seconds = AnimationWatch.getMillisSince(started.startedAt()) / 1000;
        int shortestTime = SpyDrills.getSeconds(game);
        if(seconds < shortestTime) {
            return "finished " + game + " in " + seconds + " of at least " + shortestTime + " seconds";
        }

        JsonNode moves = JsonUtil.objectMapper.valueToTree(packet.data().get("moves"));

        return started.puzzle().isSolvedBy(moves) ? null : "finished " + game + " without solving it";
    }

    public static void forget(GameWorld world, String username) {
        startedGames.remove(world.getUser(username));
    }

    public static void finish(Packet packet) {
        int week = getWeek();
        if(!isOnSpot(packet.world(), packet.username(), getFieldOp(week)) || findProblem(packet) != null) {
            return;
        }

        forget(packet.world(), packet.username());

        if(FieldOpOperations.complete(packet.schema(), packet.userId(), week)) {
            EpfAgents.addMedals(packet.world(), packet.username(), packet.userId(), MEDALS);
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
