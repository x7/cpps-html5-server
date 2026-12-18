package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardRules;

import java.util.Map;

public class WaterCell {
    private static final String EMPTY = "e";
    private static final int MAX_AMOUNT = 20;

    private final int row;
    private final int column;
    private String element;
    private int amount;
    private boolean occupied;

    public WaterCell(int row, int column, String element, int amount) {
        this.row = row;
        this.column = column;
        this.element = element;
        this.amount = amount;
    }

    public static WaterCell createEmpty(int row, int column) {
        return new WaterCell(row, column, EMPTY, 0);
    }

    public int id() {
        return row * 10 + column;
    }

    public int row() {
        return row;
    }

    public int column() {
        return column;
    }

    public String element() {
        return element;
    }

    public boolean isEmpty() {
        return element.equals(EMPTY);
    }

    public boolean isOccupied() {
        return occupied;
    }

    public void setOccupied(boolean occupied) {
        this.occupied = occupied;
    }

    public boolean isNextTo(WaterCell cell) {
        return cell != this && Math.abs(cell.row - row) <= 1 && Math.abs(cell.column - column) <= 1;
    }

    public boolean accepts(Card card) {
        return !occupied && (isEmpty() || !CardRules.beats(element, card.element()));
    }

    public void play(Card card, int strength) {
        if(isEmpty()) {
            return;
        }

        int change = card.element().equals(element) ? strength : -strength;
        amount = Math.clamp(amount + change, 0, MAX_AMOUNT);
        if(amount == 0) {
            element = EMPTY;
        }
    }

    public Map<String, Object> toMap() {
        return Map.of("id", id(), "element", element, "amount", amount);
    }
}
