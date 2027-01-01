package org.awesome.game.missions;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.StampOperations;
import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class PsaMissions {
    private static final int FIRST_STAMP = 159;
    // the story can't be finished without these rooms, the seconds are half of a perfect run
    private static final JsonNode missions = JsonUtil.readGameData("psa_missions.json");
    private static final Map<String, Run> runs = new ConcurrentHashMap<>();
    private static final Map<String, Set<Integer>> earnedItems = new ConcurrentHashMap<>();

    private record Run(int mission, long startedAt, Set<String> rooms) {}

    public static void visitRoom(GameWorld world, String username, int mission, String room) {
        JsonNode data = getMission(mission);
        if(data.isMissingNode()) {
            return;
        }

        Run run = runs.get(world.getUser(username));
        if(run == null || run.mission() != mission) {
            run = new Run(mission, System.nanoTime(), ConcurrentHashMap.newKeySet());
            runs.put(world.getUser(username), run);
        }

        if(getRooms(data, true).contains(room)) {
            run.rooms().add(room);
        }
    }

    public static String findProblem(GameWorld world, String username, int mission, boolean extraTask) {
        Run run = runs.get(world.getUser(username));
        if(run == null || run.mission() != mission) {
            return "finished mission " + mission + " without playing it";
        }

        JsonNode data = getMission(mission);
        List<String> skipped = getRooms(data, extraTask);
        skipped.removeAll(run.rooms());
        if(!skipped.isEmpty()) {
            return "finished mission " + mission + " without going to " + String.join(", ", skipped);
        }

        long seconds = AnimationWatch.getMillisSince(run.startedAt()) / 1000;

        return seconds < data.path("seconds").asInt() ? "finished mission " + mission + " in " + seconds + " seconds" : null;
    }

    public static void finish(GameWorld world, String username, int mission, boolean extraTask) {
        String user = world.getUser(username);
        JsonNode data = getMission(mission);
        runs.remove(user);

        Set<Integer> items = earnedItems.computeIfAbsent(user, key -> ConcurrentHashMap.newKeySet());
        items.add(data.path("medal").asInt());
        world.getStampManager().giveStamp(world, username, getMedalStamp(mission));
        if(extraTask) {
            items.add(data.path("gift").asInt());
            world.getStampManager().giveStamp(world, username, getMedalStamp(mission) + 1);
        }
    }

    public static boolean isReward(int itemId) {
        return getRewardStamp(itemId) != 0;
    }

    public static boolean hasEarned(GameWorld world, String username, int userId, int itemId) {
        return earnedItems.getOrDefault(world.getUser(username), Set.of()).contains(itemId)
            || StampOperations.getStamps(world.getSchema(), userId).contains(getRewardStamp(itemId));
    }

    public static void forget(GameWorld world, String username) {
        runs.remove(world.getUser(username));
        earnedItems.remove(world.getUser(username));
    }

    private static int getRewardStamp(int itemId) {
        for(Map.Entry<String, JsonNode> entry : missions.properties()) {
            int medalStamp = getMedalStamp(Integer.parseInt(entry.getKey()));
            if(entry.getValue().path("medal").asInt() == itemId) {
                return medalStamp;
            }

            if(entry.getValue().path("gift").asInt() == itemId) {
                return medalStamp + 1;
            }
        }

        return 0;
    }

    private static int getMedalStamp(int mission) {
        return FIRST_STAMP + (mission - 1) * 2;
    }

    private static List<String> getRooms(JsonNode mission, boolean extraTask) {
        List<String> rooms = new ArrayList<>();
        mission.path("rooms").forEach(room -> rooms.add(room.asText()));
        if(extraTask) {
            mission.path("extraRooms").forEach(room -> rooms.add(room.asText()));
        }

        return rooms;
    }

    private static JsonNode getMission(int mission) {
        return missions.path(String.valueOf(mission));
    }
}
