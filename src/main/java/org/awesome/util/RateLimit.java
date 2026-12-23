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
        long now = System.nanoTime();
        Deque<Long> times = uses.computeIfAbsent(user, key -> new ArrayDeque<>());
        while(!times.isEmpty() && now - times.peek() >= window) {
            times.poll();
        }

        if(times.size() >= maxUses) {
            return false;
        }

        times.add(now);

        return true;
    }

    public synchronized void forget(String user) {
        uses.remove(user);
    }
}
