package org.awesome.game.spydrills;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class SpyDrills {
    private static final int GAME_ID = 963;
    private static final int DRILLS_PER_CHALLENGE = 3;
    private static final JsonNode difficulties = JsonUtil.readGameData("spydrills.json").path("difficulty");
    private static final Map<String, Integer> rewards = new ConcurrentHashMap<>();

    public static boolean isPlaying(GameWorld world, String username) {
        return MinigameManager.getGameId(world, username) == GAME_ID;
    }

    public static Map<String, Object> rollChallenge(GameWorld world, String username) {
        List<String> names = new ArrayList<>();
        difficulties.fieldNames().forEachRemaining(names::add);
        Collections.shuffle(names);

        List<String> challenge = names.stream()
            .limit(DRILLS_PER_CHALLENGE)
            .sorted(Comparator.comparingInt(SpyDrills::getDifficulty))
            .toList();
        int medals = getMedals(challenge.stream().mapToInt(SpyDrills::getDifficulty).sum());
        rewards.put(world.getUser(username), medals);

        return Map.of("drills", challenge, "medals", medals);
    }

    public static void completeChallenge(GameWorld world, String username, int userId) {
        Integer medals = rewards.remove(world.getUser(username));
        if(medals != null) {
            PenguinOperations.addEpfMedals(world.getSchema(), userId, medals);
        }
    }

    public static void forget(GameWorld world, String username) {
        rewards.remove(world.getUser(username));
    }

    private static int getDifficulty(String drill) {
        return difficulties.path(drill).asInt();
    }

    private static int getMedals(int totalDifficulty) {
        if(totalDifficulty <= 5) {
            return 1;
        }

        if(totalDifficulty <= 7) {
            return 2;
        }

        return Math.min(totalDifficulty - 5, 5);
    }
}
