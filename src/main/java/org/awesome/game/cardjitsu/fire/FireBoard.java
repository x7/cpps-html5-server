package org.awesome.game.cardjitsu.fire;

import java.util.List;

public class FireBoard {
    public static final String FIRE = "f";
    public static final String WATER = "w";
    public static final String SNOW = "s";
    public static final String CHOOSE_ELEMENT = "element";
    public static final String CHOOSE_OPPONENT = "opponent";
    public static final List<String> ELEMENTS = List.of(FIRE, WATER, SNOW);

    private static final List<String> SPACES = List.of(
        CHOOSE_OPPONENT, SNOW, WATER, FIRE,
        CHOOSE_ELEMENT, SNOW, FIRE, WATER,
        CHOOSE_OPPONENT, SNOW, WATER, FIRE,
        CHOOSE_ELEMENT, WATER, SNOW, FIRE
    );
    private static final List<Integer> START_SPACES = List.of(0, 8, 4, 12);

    public static String getSpace(int space) {
        return SPACES.get(space);
    }

    public static int getStartSpace(int seat) {
        return START_SPACES.get(seat);
    }

    public static int move(int space, int steps) {
        return Math.floorMod(space + steps, SPACES.size());
    }
}
