package org.awesome.preflight;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.Main;
import org.awesome.util.JsonUtil;
import org.awesome.util.JwtUtil;
import org.awesome.util.config.Config;
import org.awesome.util.config.ConfigHelper;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class ConfigCheck {
    public static boolean checkConfig() {
        boolean loadConfig = ConfigHelper.load();
        if(!loadConfig) {
            System.out.println("Failed to load the configuration file exiting program");
            return false;
        }

        JsonNode config = Config.getInstance().get();
        if(config == null) {
            System.out.println("Config is null exiting program");
            return false;
        }

        JsonNode defaultConfig = JsonUtil.readJsonString(ConfigHelper.defaultConfig).get(Main.environment);
        if(defaultConfig == null) {
            System.out.println("no environment object found in the default config for " + Main.environment);
            return false;
        }

        List<String> missingKeys = new ArrayList<>();
        findMissingKeys(config, defaultConfig, "", missingKeys);
        if(!missingKeys.isEmpty()) {
            System.out.println("Config is missing or has the wrong type for: " + String.join(", ", missingKeys));
            return false;
        }

        return JwtUtil.loadSecret();
    }

    private static void findMissingKeys(JsonNode config, JsonNode defaultConfig, String path, List<String> missingKeys) {
        Iterator<String> fieldNames = defaultConfig.fieldNames();

        while(fieldNames.hasNext()) {
            String field = fieldNames.next();
            String fullKey = path + field;
            JsonNode expected = defaultConfig.get(field);
            JsonNode actual = config.get(field);

            if(actual == null || actual.getNodeType() != expected.getNodeType()) {
                missingKeys.add(fullKey);
                continue;
            }

            if(expected.isObject()) {
                findMissingKeys(actual, expected, fullKey + ".", missingKeys);
            }
        }
    }
}
