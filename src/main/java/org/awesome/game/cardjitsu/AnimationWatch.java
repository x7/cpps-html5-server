package org.awesome.game.cardjitsu;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.concurrent.TimeUnit;

public class AnimationWatch {
    // the game clock can run ahead a bit on a slow pc
    private static final long SPARE_MILLIS = 1000;

    private record Animation(long startedAt, long shortestTime) {}

    private final Deque<Animation> unfinished = new ArrayDeque<>();

    public void start(long shortestTime) {
        unfinished.add(new Animation(System.nanoTime(), unfinished.isEmpty() ? shortestTime : 0));
    }

    // a game that's behind skips through its animations
    public void allowSkipping() {
        int count = unfinished.size();
        for(int idx = 0; idx < count; idx++) {
            unfinished.add(new Animation(unfinished.remove().startedAt(), 0));
        }
    }

    public String finish() {
        Animation animation = unfinished.poll();
        if(animation == null) {
            return null;
        }

        long millis = getMillisSince(animation.startedAt());
        long shortestTime = animation.shortestTime();
        if(millis >= Math.min(shortestTime / 2, shortestTime - SPARE_MILLIS)) {
            return null;
        }

        return "watched " + shortestTime + " ms of animations in " + millis + " ms";
    }

    public static long getMillisSince(long time) {
        return TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - time);
    }
}
