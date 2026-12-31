package org.awesome.util;

import java.time.Duration;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;

public class RateLimit {
    private final Map<String, Deque<Long>> uses = new HashMap<>();
    private final int maxUses;
    private final long window;

    public RateLimit(int maxUses, Duration window) {
        this.maxUses = maxUses;
        this.window = window.toNanos();
    }

    public synchronized boolean tryUse(String user) {
        Deque<Long> times = getRecentUses(user);
        if(times.size() >= maxUses) {
            return false;
        }

        times.add(System.nanoTime());

        return true;
    }

    public synchronized boolean isUsedUp(String user) {
        return getRecentUses(user).size() >= maxUses;
    }

    private Deque<Long> getRecentUses(String user) {
        Deque<Long> times = uses.computeIfAbsent(user, key -> new ArrayDeque<>());
        while(!times.isEmpty() && System.nanoTime() - times.peek() >= window) {
            times.poll();
        }

        return times;
    }

    public synchronized void forget(String user) {
        uses.remove(user);
    }
}
