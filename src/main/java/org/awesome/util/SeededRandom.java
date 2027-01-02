package org.awesome.util;

// gives the same numbers as seededRandom.js in the client
public class SeededRandom {
    private static final long MULTIPLIER = 48271;
    private static final long MODULUS = Integer.MAX_VALUE;

    private long state;

    public SeededRandom(int seed) {
        state = seed;
    }

    public double next() {
        state = state * MULTIPLIER % MODULUS;

        return (double) state / MODULUS;
    }
}
