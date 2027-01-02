package org.awesome.game.spydrills;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.game.epf.EpfAgents;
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
    private static final JsonNode data = JsonUtil.readGameData("spydrills.json");
    private static final JsonNode difficulties = data.path("difficulty");
    private static final Map<String, DrillChallenge> challenges = new ConcurrentHashMap<>();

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
        challenges.put(world.getUser(username), new DrillChallenge(challenge, medals));

        return Map.of("drills", challenge, "medals", medals);
    }

    public static DrillPuzzle startDrill(GameWorld world, String username, String drill) {
        DrillChallenge challenge = challenges.get(world.getUser(username));

        return challenge == null ? null : challenge.start(drill);
    }

    public static String findProblem(GameWorld world, String username, String drill, Object moves) {
        DrillChallenge challenge = challenges.get(world.getUser(username));

        return challenge == null ? "won " + drill + " without a challenge" : challenge.win(drill, JsonUtil.objectMapper.valueToTree(moves));
    }

    public static void payChallenge(GameWorld world, String username, int userId) {
        DrillChallenge challenge = challenges.get(world.getUser(username));
        if(challenge != null && challenge.isWon()) {
            forget(world, username);
            EpfAgents.addMedals(world, username, userId, challenge.getMedals());
        }
    }

    public static void forget(GameWorld world, String username) {
        challenges.remove(world.getUser(username));
    }

    // no drill can be won faster than this, even with perfect play
    static int getShortestTime(String drill) {
        return data.path("countdown").asInt() + getSeconds(drill);
    }

    public static int getSeconds(String drill) {
        return data.path("seconds").path(drill).asInt();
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
