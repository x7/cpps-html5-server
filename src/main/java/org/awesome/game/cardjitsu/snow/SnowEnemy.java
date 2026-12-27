package org.awesome.game.cardjitsu.snow;

import java.util.Map;

public abstract class SnowEnemy extends SnowFighter {
    private static final int FLAME_ROUNDS = 2;
    private static final int NO_FLAME = -1;

    private final String look;
    private boolean stunned;
    private int flameRounds = NO_FLAME;

    protected SnowEnemy(String id, String look, int maxHealth, int range, int attack, int moves) {
        super(id, maxHealth, range, attack, moves);
        this.look = look;
    }

    public boolean isStunned() {
        return stunned;
    }

    public void setStunned(boolean stunned) {
        this.stunned = stunned;
    }

    public boolean isBurning() {
        return flameRounds != NO_FLAME;
    }

    public void setOnFire() {
        flameRounds = FLAME_ROUNDS;
    }

    public boolean burnsOut() {
        flameRounds--;

        return flameRounds == NO_FLAME;
    }

    public Map<String, Object> toMap() {
        return Map.of("id", id(), "kind", look, "health", maxHealth(), "x", tile().x(), "y", tile().y());
    }
}
