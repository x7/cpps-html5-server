package org.awesome.game.spydrills;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.IntStream;

// the server deals the puzzle, so it can tell if the moves really solve it
public record DrillPuzzle(String drill, JsonNode setup) {
    private static final JsonNode data = JsonUtil.readGameData("drill_puzzles.json");

    public static DrillPuzzle deal(String drill) {
        Object setup = switch(drill) {
            case "codebreak" -> Map.of("code", roll(4, 2, 6));
            case "circuitmatch" -> Map.of("paths", shuffle(1, data.path("circuits").asInt()).subList(0, 5));
            case "passcodedecrypt" -> Map.of("matches", roll(10, 0, 20));
            case "firewall" -> Map.of("rows", IntStream.range(0, 10).mapToObj(row -> shuffle(2, 6)).toList(), "picks", roll(10, 0, 4));
            case "gridcommand" -> Map.of("spots", roll(25, 0, 1000));
            case "radarstrike" -> Map.of("turns", roll(10, 0, 3));
            case "rhythmhack" -> Map.of("measures", IntStream.range(0, 3).mapToObj(loop -> pick("measures")).toList());
            case "tumblers" -> Map.of("targets", createTargets());
            case "commandline" -> pick("maps");
            case "chipmaze" -> pick("mazes");
            default -> throw new IllegalArgumentException("There is no drill called " + drill);
        };

        return new DrillPuzzle(drill, JsonUtil.objectMapper.valueToTree(setup));
    }

    // the websocket can't send a JsonNode
    public Object toMessage() {
        return JsonUtil.objectMapper.convertValue(setup, Object.class);
    }

    public boolean isSolvedBy(JsonNode moves) {
        return DrillSolutions.isSolved(drill, setup, moves);
    }

    private static List<Integer> createTargets() {
        List<Integer> targets = new ArrayList<>();
        for(JsonNode step : data.path("tumblerSteps")) {
            targets.add(ThreadLocalRandom.current().nextInt(361) / step.asInt() * step.asInt());
        }

        return targets;
    }

    private static JsonNode pick(String name) {
        JsonNode options = data.path(name);

        return options.get(ThreadLocalRandom.current().nextInt(options.size()));
    }

    private static List<Integer> roll(int count, int from, int limit) {
        return ThreadLocalRandom.current().ints(count, from, limit).boxed().toList();
    }

    private static List<Integer> shuffle(int from, int to) {
        List<Integer> numbers = new ArrayList<>(IntStream.rangeClosed(from, to).boxed().toList());
        Collections.shuffle(numbers);

        return numbers;
    }
}
