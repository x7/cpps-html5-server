package org.awesome.util.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.awesome.Main;
import org.awesome.util.JsonUtil;
import org.awesome.util.file.FileCache;
import org.awesome.util.file.FileHelper;

import java.nio.file.Path;
import java.util.List;

/*
    create - create a basic config if 1 isnt setup (if fails to create it exit program)
    load - this will read the configuration and store it into the local cache on start (based on the environment mode)
    getValue - gets a value from a key like database.host (returns null if its missing or an object)
    addValue - adds or replaces a value (supports keys like this.is.the.key) and saves it
    save - writes the whole config back to the file and the cache
*/

public class ConfigHelper {
    private static final String configurationFileName = "config.json";
    private static final Path configurationPath = Path.of("").toAbsolutePath().resolve(configurationFileName);
    private static ObjectNode rootConfig = null;

    public static final String defaultConfig =
            "{"
            + "\"development\":{"
            +   "\"logging\":{"
            +     "\"success\":true,"
            +     "\"info\":true,"
            +     "\"warn\":true,"
            +     "\"error\":true,"
            +     "\"default\":true,"
            +     "\"database\":true,"
            +     "\"api\":true,"
            +     "\"websocket\":true"
            +   "},"
            +   "\"database\":{"
            +     "\"host\":\"\","
            +     "\"port\":5432,"
            +     "\"username\":\"\","
            +     "\"password\":\"you_should_change_this_for_production\","
            +     "\"database_name\":\"\""
            +   "},"
            +   "\"jwt_secret\":\"\""
            + "},"
            + "\"production\":{"
            +   "\"logging\":{"
            +     "\"success\":true,"
            +     "\"info\":true,"
            +     "\"warn\":true,"
            +     "\"error\":true,"
            +     "\"default\":true,"
            +     "\"database\":true,"
            +     "\"api\":true,"
            +     "\"websocket\":true"
            +   "},"
            +   "\"database\":{"
            +     "\"host\":\"\","
            +     "\"port\":5432,"
            +     "\"username\":\"\","
            +     "\"password\":\"you_should_change_this_for_production\","
            +     "\"database_name\":\"\""
            +   "},"
            +   "\"jwt_secret\":\"\""
            + "}"
            + "}";

    public static boolean create() {
        if(FileHelper.doesFileExist(configurationPath)) {
            return true;
        }

        boolean success = FileHelper.createFile(configurationPath, false);
        if(!success) {
            System.out.println("Failed to create file!!!!");
            return false;
        }

        JsonNode jsonNode = JsonUtil.readJsonString(defaultConfig);
        String json = JsonUtil.writeJsonAsString(jsonNode, true);
        if(json == null) {
            System.out.println("Error writing json");
            return false;
        }

        if(!FileHelper.writeFile(configurationPath, json, null)) {
            return false;
        }

        System.out.println("Created a new config at " + configurationPath + " fill it in before starting again");

        return true;
    }

    public static boolean load() {
        if(!create()) {
            System.out.println("Failed to create config exiting program");
            return false;
        }

        List<String> lines = FileHelper.readFile(configurationPath);
        if(lines == null || lines.isEmpty()) {
            System.out.println("Cannot read config");
            return false;
        }

        return read();
    }

    public static boolean read() {
        List<String> lines = FileCache.getInstance().get(FileHelper.getCacheKey(configurationPath));
        if(lines == null) {
            return false;
        }

        JsonNode jsonNode = JsonUtil.readJsonString(String.join("\n", lines));
        if(jsonNode == null || !jsonNode.isObject()) {
            System.out.println("Failed to convert config file to a json node");
            return false;
        }

        JsonNode environmentNode = jsonNode.get(Main.environment);
        if(environmentNode == null || !environmentNode.isObject()) {
            System.out.println("Node did not exist in the config " + Main.environment);
            return false;
        }

        rootConfig = (ObjectNode) jsonNode;
        Config.getInstance().set(environmentNode);

        return true;
    }

    public static boolean save() {
        if(rootConfig == null) {
            return false;
        }

        String json = JsonUtil.writeJsonAsString(rootConfig, true);
        if(json == null) {
            return false;
        }

        return FileHelper.writeFile(configurationPath, json, null);
    }

    public static boolean addValue(String key, Object value, boolean replaceIfExist) {
        JsonNode config = Config.getInstance().get();
        if(config == null) {
            return false;
        }

        if(keyExist(key) && !replaceIfExist) {
            return false;
        }

        String[] keys = key.split("\\.");
        ObjectNode parent = (ObjectNode) config;

        for(int i = 0; i < keys.length - 1; i++) {
            parent = getOrCreateObject(parent, keys[i]);
            if(parent == null) {
                return false;
            }
        }

        parent.set(keys[keys.length - 1], JsonUtil.valueAsNode(value));

        return save();
    }

    private static ObjectNode getOrCreateObject(ObjectNode parent, String key) {
        JsonNode child = parent.get(key);
        if(child == null) {
            return parent.putObject(key);
        }

        if(!child.isObject()) {
            return null;
        }

        return (ObjectNode) child;
    }

    public static JsonNode getValue(String key) {
        JsonNode node = Config.getInstance().get();
        if(node == null) {
            return null;
        }

        for(String part : key.split("\\.")) {
            node = node.get(part);
            if(node == null) {
                return null;
            }
        }

        if(node.isObject()) {
            return null;
        }

        return node;
    }

    public static boolean keyExist(String key) {
        return getValue(key) != null;
    }
}
