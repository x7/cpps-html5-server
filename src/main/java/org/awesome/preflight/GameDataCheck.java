package org.awesome.preflight;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.util.ArrayList;
import java.util.List;

public class GameDataCheck {
    private static final List<String> SHARED_FILES = List.of("cards.json", "emojis.json", "items.json", "minigames.json", "puffles.json", "redemption_books.json", "rinks.json", "treasure_book.json");
    private static final List<String> VERSION_FILES = List.of("banned_words.json", "card_whitelist.json", "igloo_items.json", "igloo_whitelist.json", "item_whitelist.json", "mascots.json", "postcard_whitelist.json", "puffle_whitelist.json", "rooms.json", "safe_chat.json", "servers.json", "stamps.json", "stamp_whitelist.json");
    private static final List<String> ROOM_SETTINGS = List.of("display_name", "available", "max_players", "spawn_x", "spawn_y");
    private static final List<String> SERVER_SETTINGS = List.of("display_name", "safe_chat_only", "max_players");
    private static final int MAX_PORT = 65535;
    private static final List<String> VERSION_FOLDERS = List.of("", "old/");

    public static boolean checkGameData() {
        List<String> problems = new ArrayList<>();
        checkFiles("", SHARED_FILES, problems);
        VERSION_FOLDERS.forEach(folder -> checkFiles(folder, VERSION_FILES, problems));

        if(problems.isEmpty()) {
            checkCards(problems);
            checkPuffles(problems);
            VERSION_FOLDERS.forEach(folder -> checkVersion(folder, problems));
        }

        problems.forEach(problem -> Logger.log(LogType.ERROR, "Game data problem: " + problem));

        return problems.isEmpty();
    }

    private static void checkFiles(String folder, List<String> fileNames, List<String> problems) {
        for(String fileName : fileNames) {
            JsonNode gameData = JsonUtil.readJsonFile(JsonUtil.GAME_DATA.resolve(folder + fileName));
            if(gameData == null || gameData.isEmpty()) {
                problems.add(folder + fileName + " is missing, empty or broken");
            }
        }
    }

    private static void checkCards(List<String> problems) {
        if(CardData.getDeckCards(CardData.STARTER_DECK).isEmpty()) {
            problems.add("cards.json has no starter deck");
        }

        for(int[] starterCard : CardData.getDeckCards(CardData.STARTER_DECK)) {
            if(CardData.getCard(starterCard[0]) == null) {
                problems.add("cards.json is missing starter card " + starterCard[0]);
            }
        }
    }

    private static void checkPuffles(List<String> problems) {
        JsonNode puffleData = JsonUtil.readGameData("puffles.json");
        for(JsonNode puffle : puffleData.path("puffles")) {
            checkId(puffleData.path("items"), puffle.path("food"), "puffles.json " + puffle.path("name").asText() + " food", problems);
            checkId(puffleData.path("items"), puffle.path("toy"), "puffles.json " + puffle.path("name").asText() + " toy", problems);
        }
    }

    private static void checkVersion(String folder, List<String> problems) {
        JsonNode items = JsonUtil.readGameData("items.json");
        JsonNode stamps = JsonUtil.readGameData(folder + "stamps.json");

        JsonUtil.readGameData(folder + "mascots.json").properties().forEach(mascot -> {
            String source = folder + "mascots.json " + mascot.getKey();
            checkId(stamps, mascot.getValue().path("stamp"), source + " stamp", problems);
            mascot.getValue().path("worn").forEach(itemId -> checkId(items, itemId, source + " worn item", problems));
            mascot.getValue().path("items").forEach(itemId -> checkId(items, itemId, source + " item", problems));
        });

        checkSettings(folder + "rooms.json", ROOM_SETTINGS, problems);
        checkSettings(folder + "servers.json", SERVER_SETTINGS, problems);
        checkPorts(folder + "servers.json", problems);
    }

    private static void checkSettings(String fileName, List<String> settings, List<String> problems) {
        JsonUtil.readGameData(fileName).properties().forEach(entry -> {
            List<String> missingSettings = settings.stream().filter(setting -> !entry.getValue().has(setting)).toList();
            if(!missingSettings.isEmpty()) {
                problems.add(fileName + " " + entry.getKey() + " is missing " + String.join(", ", missingSettings));
            }
        });
    }

    private static void checkPorts(String fileName, List<String> problems) {
        JsonUtil.readGameData(fileName).properties().forEach(server -> {
            JsonNode port = server.getValue().path("port");
            if(!port.isMissingNode() && (port.asInt() < 1 || port.asInt() > MAX_PORT)) {
                problems.add(fileName + " " + server.getKey() + " port must be a number between 1 and " + MAX_PORT);
            }
        });
    }

    private static void checkId(JsonNode gameData, JsonNode id, String source, List<String> problems) {
        if(!gameData.has(id.asText())) {
            problems.add(source + " " + id.asText() + " doesn't exist");
        }
    }
}
