package org.awesome.game.redemption;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class RedemptionAttempts {
    private static final int MAX_ATTEMPTS = 5;
    private static final long LOCK_TIME = 45 * 60 * 1000L;

    private final Map<String, Attempts> attempts = new ConcurrentHashMap<>();

    public boolean isLocked(String user) {
        Attempts tries = attempts.get(user);
        if(tries == null || tries.lockedUntil == 0) {
            return false;
        }

        if(System.currentTimeMillis() < tries.lockedUntil) {
            return true;
        }

        attempts.remove(user);

        return false;
    }

    public boolean addFailure(String user) {
        Attempts tries = attempts.computeIfAbsent(user, key -> new Attempts());
        tries.count++;
        if(tries.count < MAX_ATTEMPTS) {
            return false;
        }

        tries.lockedUntil = System.currentTimeMillis() + LOCK_TIME;

        return true;
    }

    public void clear(String user) {
        attempts.remove(user);
    }

    private static class Attempts {
        int count;
        long lockedUntil;
    }
}
