package org.awesome.game.music;

import org.awesome.game.world.GameWorld;

import java.util.Arrays;
import java.util.regex.Pattern;

public class SongFormat {
    private static final int MAX_LENGTH = 40000;
    private static final int MAX_DURATION = 180000;
    private static final Pattern MIX_ACTION = Pattern.compile("\\d{1,6},-?\\d{1,3}");
    private static final Pattern GENRE = Pattern.compile("[0-4]");
    private static final Pattern GRID = Pattern.compile("[0-9a-f]{1,10}\\|[0-9a-f]{1,5}");

    public static boolean isValid(GameWorld world, String song) {
        if(song.length() > MAX_LENGTH) {
            return false;
        }

        if(world == GameWorld.OLD) {
            return hasParts(song.split("\\|", -1), MIX_ACTION);
        }

        String[] parts = song.split(",", 2);

        return parts.length == 2 && GENRE.matcher(parts[0]).matches() && hasParts(parts[1].split(",", -1), GRID);
    }

    public static int getDuration(String song) {
        int duration = Integer.parseInt(song.substring(song.lastIndexOf('|') + 1), 16);

        return Math.min(duration, MAX_DURATION);
    }

    private static boolean hasParts(String[] parts, Pattern pattern) {
        return Arrays.stream(parts).allMatch(part -> pattern.matcher(part).matches());
    }
}
