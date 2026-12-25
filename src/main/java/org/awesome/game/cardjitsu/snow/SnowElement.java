package org.awesome.game.cardjitsu.snow;

public enum SnowElement {
    FIRE("f", 30, 2, 8, 2, 470),
    WATER("w", 40, 1, 10, 2, 471),
    SNOW("s", 25, 3, 6, 3, 469);

    private final String cardElement;
    private final int health;
    private final int range;
    private final int attack;
    private final int moves;
    private final int winStamp;

    SnowElement(String cardElement, int health, int range, int attack, int moves, int winStamp) {
        this.cardElement = cardElement;
        this.health = health;
        this.range = range;
        this.attack = attack;
        this.moves = moves;
        this.winStamp = winStamp;
    }

    public static SnowElement find(String id) {
        for(SnowElement element : values()) {
            if(element.id().equals(id)) {
                return element;
            }
        }

        return null;
    }

    public String id() {
        return name().toLowerCase();
    }

    public String cardElement() {
        return cardElement;
    }

    public int health() {
        return health;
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

    public int winStamp() {
        return winStamp;
    }
}
