package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

public class EmojiManager {
    private static final JsonNode emojis = JsonUtil.readGameData("emojis.json");

    public static boolean isAvailable(String emojiName) {
        return emojis.path(emojiName).path("available").asBoolean();
    }
}
