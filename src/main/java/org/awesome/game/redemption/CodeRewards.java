package org.awesome.game.redemption;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.CodeOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class CodeRewards {
    public static final String ITEMS = "items";
    public static final String CARDS = "cards";
    public static final String PUFFLES = "puffles";
    private static final int MAX_RESULTS = 24;

    private static final Map<Integer, String> cards = readCards();
    private static final Map<Integer, String> puffles = readPuffles();

    private static Map<Integer, String> readCards() {
        Map<Integer, String> names = new TreeMap<>();
        for(JsonNode card : JsonUtil.readGameData("cards.json").path("cards")) {
            names.put(card.path("id").asInt(), toTitle(card.path("name").asText()));
        }

        return names;
    }

    private static Map<Integer, String> readPuffles() {
        Map<Integer, String> names = new TreeMap<>();
        JsonUtil.readGameData("puffles.json").path("puffles").properties()
            .forEach(puffle -> names.put(Integer.parseInt(puffle.getKey()), puffle.getValue().path("name").asText() + " Puffle"));

        return names;
    }

    // cards.json has the names in capitals
    private static String toTitle(String name) {
        return Arrays.stream(name.toLowerCase().split(" "))
            .filter(word -> !word.isEmpty())
            .map(word -> Character.toUpperCase(word.charAt(0)) + word.substring(1))
            .collect(Collectors.joining(" "));
    }

    public static List<Map<String, Object>> search(GameWorld world, String search) {
        String text = search.toLowerCase();
        Stream<Map<String, Object>> foundPuffles = find(PUFFLES, puffles, text).filter(puffle -> RedemptionPuffles.isKind(world, (int) puffle.get("id")));
        Stream<Map<String, Object>> foundItems = CodeOperations.searchItems(world.getSchema(), search, MAX_RESULTS).entrySet().stream()
            .map(item -> describe(ITEMS, item.getKey(), item.getValue()));

        return Stream.of(foundPuffles, foundItems, find(CARDS, cards, text)).flatMap(found -> found).limit(MAX_RESULTS).toList();
    }

    private static Stream<Map<String, Object>> find(String kind, Map<Integer, String> names, String text) {
        return names.entrySet().stream()
            .filter(reward -> reward.getValue().toLowerCase().contains(text) || String.valueOf(reward.getKey()).equals(text))
            .map(reward -> describe(kind, reward.getKey(), reward.getValue()));
    }

    private static Map<String, Object> describe(String kind, int id, String name) {
        return Map.of("kind", kind, "id", id, "name", name);
    }

    public static boolean isReward(GameWorld world, String kind, int id) {
        return switch(kind) {
            case CARDS -> cards.containsKey(id);
            case PUFFLES -> RedemptionPuffles.isKind(world, id);
            default -> !CodeOperations.getItemNames(world.getSchema(), List.of(id)).isEmpty();
        };
    }

    public static List<Map<String, Object>> describeAll(Map<Integer, String> itemNames, Map<String, Object> code) {
        return Stream.of(
            describeIds(PUFFLES, puffles, code),
            describeIds(ITEMS, itemNames, code),
            describeIds(CARDS, cards, code)
        ).flatMap(Collection::stream).toList();
    }

    @SuppressWarnings("unchecked")
    private static List<Map<String, Object>> describeIds(String kind, Map<Integer, String> names, Map<String, Object> code) {
        List<Integer> ids = (List<Integer>) code.get(kind);

        return ids.stream().map(id -> describe(kind, id, names.getOrDefault(id, "Unknown " + id))).toList();
    }
}
