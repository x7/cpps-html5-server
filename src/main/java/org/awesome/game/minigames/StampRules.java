package org.awesome.game.minigames;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.GameSaveOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;

import java.util.Arrays;
import java.util.Iterator;
import java.util.Map;
import java.util.function.ToIntFunction;

// for the games that aren't replayed, the least a player has to do before a stamp makes sense
public class StampRules {
    public static String findProblem(GameWorld world, String username, GameSession session, JsonNode rule) {
        if(rule.path("puffle").asBoolean() && !session.puffle()) {
            return "didn't bring the right puffle";
        }

        Map<?, ?> saved = loadSave(world, username, session.game());
        int savedPuffleOs = session.game() == PuffleLaunchRewards.GAME_ID ? PuffleLaunchRewards.countPuffleOs(saved) : 0;

        // Puffle Launch gives the stamps of earlier games as soon as it opens
        int seconds = session.getSeconds();
        if(savedPuffleOs == 0 && seconds < rule.path("seconds").asInt()) {
            return "only played for " + seconds + " seconds";
        }

        if(saved.size() < rule.path("savedLevels").asInt()) {
            return "only finished " + saved.size() + " levels";
        }

        String problem = findMissing(rule.path("count"), type -> savedPuffleOs + session.track().countEarned(type));

        return problem != null ? problem : findMissing(rule.path("points"), session.track()::getPoints);
    }

    private static Map<?, ?> loadSave(GameWorld world, String username, int gameId) {
        PenguinData penguin = MinigameManager.savesProgress(gameId) ? PenguinOperations.getPenguinByUsername(world.getSchema(), username) : null;

        return penguin == null ? Map.of() : GameSaveOperations.getProgress(world.getSchema(), penguin.getId(), gameId);
    }

    // a type can be a few types together, like "fish,grayFish"
    private static String findMissing(JsonNode needs, ToIntFunction<String> counter) {
        for(Iterator<Map.Entry<String, JsonNode>> fields = needs.fields(); fields.hasNext();) {
            Map.Entry<String, JsonNode> need = fields.next();
            int found = Arrays.stream(need.getKey().split(",")).mapToInt(counter).sum();
            if(found < need.getValue().asInt()) {
                return "only got " + found + " of " + need.getValue() + " " + need.getKey();
            }
        }

        return null;
    }
}
