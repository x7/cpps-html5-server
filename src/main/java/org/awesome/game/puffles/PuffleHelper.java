package org.awesome.game.puffles;

import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.util.Logger;

import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class PuffleHelper {
    private static final int MAX_NAME_LENGTH = 12;

    public static ErrorKey checkName(GameWorld world, String name) {
        boolean valid = !name.isEmpty() && name.length() <= MAX_NAME_LENGTH && name.chars().allMatch(Character::isLetter);

        return valid && world.getChatFilter().isNameAllowed(name) ? null : ErrorKey.NAME_NOT_ALLOWED;
    }

    public static String formatName(String name) {
        return name.substring(0, 1).toUpperCase() + name.substring(1).toLowerCase();
    }

    public static int clamp(int value, int min) {
        return Math.clamp(value, min, 100);
    }

    public static void startDecay(Runnable decay, long seconds) {
        Executors.newSingleThreadScheduledExecutor().scheduleAtFixedRate(() -> {
            try {
                decay.run();
            } catch(Exception error) {
                Logger.error("Error running puffle decay", error);
            }
        }, seconds, seconds, TimeUnit.SECONDS);
    }
}
