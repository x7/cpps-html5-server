package org.awesome.game.chat;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class ChatFilter {
    private static final Path bannedWordsConfig = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data", "banned_words.json");
    public static final int AUTO_BAN_HOURS = 24;
    public static final int MAX_WARNINGS = 3;
    private static final Map<String, Integer> warnings = new ConcurrentHashMap<>(); // username > warnings
    private static final Set<String> blockedWords = new HashSet<>();
    private static final Set<String> banWords = new HashSet<>();
    private static boolean loaded = false;

    private static void loadWords() {
        if(loaded) {
            return;
        }

        JsonNode config = JsonUtil.readJsonFile(bannedWordsConfig);
        if(config == null) {
            System.out.println("Banned words config does not exist. Chat wont be filtered");
            return;
        }

        addWords(config.get("blocked"), blockedWords);
        addWords(config.get("ban"), banWords);
        loaded = true;
    }

    private static void addWords(JsonNode list, Set<String> words) {
        if(list == null) {
            return;
        }

        for(JsonNode word : list) {
            words.add(word.asText().toLowerCase());
        }
    }

    // checks each word so "class" doesnt get caught by "ass"
    private static String findWord(String message, Set<String> words) {
        loadWords();

        String[] messageWords = message.toLowerCase().split("[^a-z0-9]+");
        for(String word : messageWords) {
            if(words.contains(word)) {
                return word;
            }
        }

        return null;
    }

    public static boolean isBlocked(String message) {
        return findWord(message, blockedWords) != null;
    }

    public static String findBanWord(String message) {
        return findWord(message, banWords);
    }

    public static int addWarning(String username) {
        return warnings.merge(username, 1, Integer::sum);
    }

    public static int getWarnings(String username) {
        for(Map.Entry<String, Integer> entry : warnings.entrySet()) {
            if(entry.getKey().equalsIgnoreCase(username)) {
                return entry.getValue();
            }
        }

        return 0;
    }

    public static void clearWarnings(String username) {
        warnings.keySet().removeIf(name -> name.equalsIgnoreCase(username));
    }
}
