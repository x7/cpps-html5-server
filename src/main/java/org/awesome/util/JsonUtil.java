package org.awesome.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class JsonUtil {
    public static final ObjectMapper objectMapper = new ObjectMapper();
    public static final Path GAME_DATA = Path.of("src/main/java/org/awesome/game/data").toAbsolutePath();

    public static JsonNode readGameData(String fileName) {
        JsonNode gameData = readJsonFile(GAME_DATA.resolve(fileName));
        if(gameData == null) {
            throw new IllegalStateException("Couldn't read the game data file " + fileName);
        }

        return gameData;
    }

    public static JsonNode readJsonFile(Path path) {
        try {
            JsonNode json = objectMapper.readTree(Files.readString(path));

            return json.isMissingNode() ? null : json;
        } catch(IOException error) {
            Logger.error("Failed to read json file " + path, error);
            return null;
        }
    }

    public static String toJson(Object value) {
        return objectMapper.valueToTree(value).toString();
    }
}
