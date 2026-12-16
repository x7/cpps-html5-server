package org.awesome.game.redemption;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class RedemptionAttempts {
    private static final int MAX_ATTEMPTS = 5;
    private static final Duration LOCK_TIME = Duration.ofMinutes(45);

    private final Map<String, Integer> failures = new ConcurrentHashMap<>();
    private final Map<String, Instant> lockedUntil = new ConcurrentHashMap<>();

    public boolean isLocked(String user) {
        Instant lockEnd = lockedUntil.get(user);
        if(lockEnd == null) {
            return false;
        }

        if(Instant.now().isBefore(lockEnd)) {
            return true;
        }

        clear(user);

        return false;
    }

    public boolean addFailure(String user) {
        if(failures.merge(user, 1, Integer::sum) < MAX_ATTEMPTS) {
            return false;
        }

        lockedUntil.put(user, Instant.now().plus(LOCK_TIME));

        return true;
    }

    public void clear(String user) {
        failures.remove(user);
        lockedUntil.remove(user);
    }
}
