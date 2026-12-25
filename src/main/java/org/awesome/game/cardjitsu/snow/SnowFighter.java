package org.awesome.game.cardjitsu.snow;

public abstract class SnowFighter {
    private final String id;
    private final int maxHealth;
    private final int range;
    private final int moves;
    private final int attack;
    private int health;
    private SnowTile tile;

    protected SnowFighter(String id, int maxHealth, int range, int attack, int moves) {
        this.id = id;
        this.maxHealth = maxHealth;
        this.range = range;
        this.attack = attack;
        this.moves = moves;
        this.health = maxHealth;
    }

    public String id() {
        return id;
    }

    public int maxHealth() {
        return maxHealth;
    }

    public int range() {
        return range;
    }

    public int attack() {
        return attack;
    }

    public int moves() {
        return moves;
    }

    public int health() {
        return health;
    }

    public void setHealth(int health) {
        this.health = Math.clamp(health, 0, maxHealth);
    }

    public boolean isDown() {
        return health <= 0;
    }

    public SnowTile tile() {
        return tile;
    }

    public void setTile(SnowTile tile) {
        this.tile = tile;
    }
}
