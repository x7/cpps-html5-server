package org.awesome.preflight;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JwtUtil;
import org.awesome.util.ConfigHelper;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class ConfigCheck {
    public static boolean checkConfig() {
        try {
            if(!ConfigHelper.load()) {
                Logger.log(LogType.ERROR, "Failed to load the configuration file exiting program");
                return false;
            }

            List<String> missingKeys = new ArrayList<>();
            findMissingKeys(ConfigHelper.getConfig(), ConfigHelper.getDefaultConfig(), "", missingKeys);
            if(!missingKeys.isEmpty()) {
                Logger.log(LogType.ERROR, "Config is missing or has the wrong type for: " + String.join(", ", missingKeys));
                return false;
            }
        } catch(IOException error) {
            Logger.error("Failed to create or read the config", error);
            return false;
        }

        return JwtUtil.loadSecret();
    }

    private static void findMissingKeys(JsonNode config, JsonNode defaultConfig, String parentKey, List<String> missingKeys) {
        for(Map.Entry<String, JsonNode> entry : defaultConfig.properties()) {
            String key = parentKey + entry.getKey();
            JsonNode defaultValue = entry.getValue();
            JsonNode value = config.path(entry.getKey());

            if(value.getNodeType() != defaultValue.getNodeType()) {
                missingKeys.add(key);
                continue;
            }

            findMissingKeys(value, defaultValue, key + ".", missingKeys);
        }
    }
}
