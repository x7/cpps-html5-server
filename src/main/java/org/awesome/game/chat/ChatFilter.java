package org.awesome.game.chat;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.nio.file.Path;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class ChatFilter {
    private static final Path dataFolder = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");
    public static final ChatFilter MODERN = new ChatFilter(dataFolder.resolve("banned_words.json"));
    public static final ChatFilter OLD = new ChatFilter(dataFolder.resolve("old", "banned_words.json"));

    public static final int AUTO_BAN_HOURS = 24;
    public static final int MAX_WARNINGS = 3;
    private static final Map<String, Integer> warnings = new ConcurrentHashMap<>(); // username > warnings

    private final Path bannedWordsConfig;
    private final Set<String> blockedWords = new HashSet<>();
    private final Set<String> banWords = new HashSet<>();
    private boolean loaded = false;

    private ChatFilter(Path bannedWordsConfig) {
        this.bannedWordsConfig = bannedWordsConfig;
    }

    private synchronized void loadWords() {
        if(loaded) {
            return;
        }

        JsonNode config = JsonUtil.readJsonFile(bannedWordsConfig);
        if(config == null) {
            System.out.println("Banned words config " + bannedWordsConfig + " does not exist. Chat wont be filtered");
            return;
        }

        addWords(config.get("blocked"), blockedWords);
        addWords(config.get("ban"), banWords);
        loaded = true;
    }

    private void addWords(JsonNode list, Set<String> words) {
        if(list == null) {
            return;
        }

        for(JsonNode word : list) {
            words.add(word.asText().toLowerCase());
        }
    }

    // checks each word so "class" doesnt get caught by "ass"
    private String findWord(String message, Set<String> words) {
        loadWords();

        String[] messageWords = message.toLowerCase().split("[^a-z0-9]+");
        for(String word : messageWords) {
            if(words.contains(word)) {
                return word;
            }
        }

        return null;
    }

    public boolean isBlocked(String message) {
        return findWord(message, blockedWords) != null;
    }

    public String findBanWord(String message) {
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
