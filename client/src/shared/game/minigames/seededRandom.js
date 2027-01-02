const MODULUS = 0x7fffffff;

// the server gets the same numbers out of SeededRandom.java
export function createSeededRandom(seed) {
    let state = seed;

    return () => {
        state = state * 48271 % MODULUS;

        return state / MODULUS;
    };
}

export function pickSeed() {
    return 1 + Math.floor(Math.random() * (MODULUS - 1));
}
