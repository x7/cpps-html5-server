package org.awesome.game.chat;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class SafeChat {
    public static final SafeChat MODERN = new SafeChat("safe_chat.json");
    public static final SafeChat OLD = new SafeChat("old/safe_chat.json");

    private final Set<String> safeMessages = new HashSet<>();

    private SafeChat(String messagesFile) {
        for(JsonNode messages : JsonUtil.readGameData(messagesFile)) {
            messages.forEach(message -> addMessage(message.asText()));
        }
    }

    public boolean isSafe(String message) {
        return message.isEmpty() || safeMessages.contains(message);
    }

    private void addMessage(String message) {
        // jokes and tours are sent one bubble at a time
        safeMessages.addAll(List.of(message.split("\\|")));
    }
}
