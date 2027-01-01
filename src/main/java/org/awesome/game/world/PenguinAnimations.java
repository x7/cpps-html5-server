package org.awesome.game.world;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class PenguinAnimations {
    public static final Set<String> POSES = Set.of("down", "bottom_left", "left", "top_left", "up", "top_right", "right", "bottom_right");
    private static final String READING = "penguin_reading";
    private static final String LOOK = "penguin_idle_look_";
    private static final String WADDLE = "penguin_waddle_";
    private static final Set<String> OLD_KEYS = createOldKeys();
    private static final Set<String> MODERN_KEYS = createModernKeys();

    public static Map<String, Object> find(GameWorld world, String key) {
        if(world == GameWorld.OLD) {
            return OLD_KEYS.contains(key) ? createAnimation(key, "", "") : null;
        }

        if(!MODERN_KEYS.contains(key)) {
            return null;
        }

        // they read the newspaper standing still
        String art = key.equals(READING) ? LOOK + "down" : key;

        return createAnimation(key, art + "_body", art + "_overlay");
    }

    public static boolean isWaddle(String key) {
        return key.startsWith(WADDLE);
    }

    // looking at the mouse and walking play by themselves, the rest is a key or a button
    public static boolean isAction(String key) {
        return !key.startsWith(LOOK) && !isWaddle(key);
    }

    private static Map<String, Object> createAnimation(String key, String body, String overlay) {
        return Map.of("animationKey", key, "body", body, "overlay", overlay);
    }

    private static Set<String> createOldKeys() {
        Set<String> keys = new HashSet<>(Set.of("wave", "dance"));
        addAll(keys, "sit_", POSES);

        return keys;
    }

    private static Set<String> createModernKeys() {
        Set<String> keys = new HashSet<>(Set.of("penguin_dance_wave", "penguin_dance_default", READING));
        addAll(keys, LOOK, POSES);
        addAll(keys, "penguin_sitting_look_", POSES);
        addAll(keys, WADDLE, List.of("down", "up", "left", "right", "up_top_left", "up_top_right", "down_bottom_left", "down_bottom_right"));
        addAll(keys, "penguin_throw_snowball_", List.of("top_left", "top_right", "bottom_left", "bottom_right"));

        return keys;
    }

    private static void addAll(Set<String> keys, String prefix, Iterable<String> names) {
        for(String name : names) {
            keys.add(prefix + name);
        }
    }
}
