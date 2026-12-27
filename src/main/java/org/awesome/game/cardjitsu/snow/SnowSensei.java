package org.awesome.game.cardjitsu.snow;

import java.util.List;
import java.util.Map;

public class SnowSensei {
    public static final String ID = "sensei";
    public static final SnowTile TILE = new SnowTile(0, 2);
    private static final List<SnowElement> ELEMENTS = List.of(SnowElement.SNOW, SnowElement.FIRE, SnowElement.WATER);
    private static final List<SnowTile> CARD_TILES = List.of(new SnowTile(1, 2), new SnowTile(4, 2), new SnowTile(7, 2));
    private static final int CARD_VALUE = 10;
    private static final int TURNS_PER_CARD = 3;

    private final SnowBoard board;
    private final SnowSteps steps;
    private final SnowNinjaTurn ninjaTurn;
    private int turn;

    public SnowSensei(SnowBoard board, SnowSteps steps, SnowNinjaTurn ninjaTurn) {
        this.board = board;
        this.steps = steps;
        this.ninjaTurn = ninjaTurn;
    }

    public boolean isCharged() {
        return turn % TURNS_PER_CARD == TURNS_PER_CARD - 1;
    }

    public void play(boolean isCombo) {
        boolean wasCharged = isCharged();
        SnowElement element = ELEMENTS.get(turn / TURNS_PER_CARD % ELEMENTS.size());
        turn++;
        if(isCharged()) {
            steps.add("sensei_charge", Map.of("element", element.id()));
        }

        if(wasCharged) {
            playCards(element, isCombo);
        }
    }

    private void playCards(SnowElement element, boolean isCombo) {
        steps.add("sensei_attack", Map.of("element", element.id(), "tiles", CARD_TILES.stream().map(SnowTile::toList).toList()));
        CARD_TILES.forEach(tile -> ninjaTurn.useCard(element, CARD_VALUE, board.getFightersAround(tile), isCombo));
        steps.waitForAnimations();
    }
}
