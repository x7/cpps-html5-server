package org.awesome.game.chat;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashSet;
import java.util.Set;

public class ChatFilter {
    public static final int AUTO_BAN_HOURS = 24;
    public static final int MAX_WARNINGS = 3;
    public static final ChatFilter MODERN = new ChatFilter("banned_words.json");
    public static final ChatFilter OLD = new ChatFilter("old/banned_words.json");

    private final Set<String> blockedWords = new HashSet<>();
    private final Set<String> banWords = new HashSet<>();

    private ChatFilter(String wordsFile) {
        JsonNode words = JsonUtil.readGameData(wordsFile);
        words.path("blocked").forEach(word -> blockedWords.add(word.asText().toLowerCase()));
        words.path("ban").forEach(word -> banWords.add(word.asText().toLowerCase()));
    }

    public boolean isBlocked(String message) {
        return findWord(message, blockedWords) != null;
    }

    public String findBanWord(String message) {
        return findWord(message, banWords);
    }

    public boolean isNameAllowed(String name) {
        return !isBlocked(name) && findBanWord(name) == null;
    }

    private String findWord(String message, Set<String> words) {
        for(String messageWord : message.toLowerCase().split("[^a-z0-9]+")) {
            if(words.contains(messageWord)) {
                return messageWord;
            }
        }

        return null;
    }
}
