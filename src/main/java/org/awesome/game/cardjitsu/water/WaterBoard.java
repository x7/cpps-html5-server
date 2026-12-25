package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.Card;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.IntStream;

public class WaterBoard {
    private static final int MAX_ROWS = 9;
    private static final int ROWS_ABOVE_GONG = 2;
    private static final int RANDOM_START_ROWS = 5;
    private static final int FIRST_AMOUNT = 2;
    private static final int POWER_CARD_VALUE = 9;
    private static final int POWER_CARD_SPLASH = 4;
    private static final List<String> ELEMENTS = List.of("f", "w", "s");
    private static final List<Integer> AMOUNTS = List.of(2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 7, 8);

    private final int columns;
    private final List<List<WaterCell>> rows = new ArrayList<>();
    private int rowCount;

    public WaterBoard(int columns) {
        this.columns = columns;
        addEmptyRow();
        addEmptyRow();
        addRow(List.of(FIRST_AMOUNT));
        for(int row = 0; row < RANDOM_START_ROWS; row++) {
            addRow();
        }
    }

    private void addEmptyRow() {
        rowCount++;
        rows.add(IntStream.range(0, columns).mapToObj(column -> WaterCell.createEmpty(rowCount, column)).toList());
    }

    public void addRow() {
        addRow(AMOUNTS);
    }

    private void addRow(List<Integer> amounts) {
        rowCount++;
        rows.add(IntStream.range(0, columns).mapToObj(column -> new WaterCell(rowCount, column, pickRandom(ELEMENTS), pickRandom(amounts))).toList());
    }

    public List<WaterCell> dropOldRow() {
        return rows.size() > MAX_ROWS ? rows.remove(0) : List.of();
    }

    public boolean isEdge(WaterCell cell) {
        return rows.size() == MAX_ROWS && rows.get(0).contains(cell);
    }

    public int columns() {
        return columns;
    }

    public WaterCell getStartCell(int column) {
        return rows.get(1).get(column);
    }

    public boolean isGongRow(WaterCell cell) {
        return cell.row() == rowCount - ROWS_ABOVE_GONG;
    }

    public List<WaterCell> getCellsAround(WaterCell cell) {
        return rows.stream().flatMap(List::stream).filter(cell::isNextTo).toList();
    }

    public List<WaterCell> play(Card card, WaterCell cell) {
        List<WaterCell> changedCells = new ArrayList<>(List.of(cell));
        cell.play(card, card.value());
        if(card.value() < POWER_CARD_VALUE) {
            return changedCells;
        }

        for(WaterCell neighbour : getCellsAround(cell)) {
            if(!neighbour.isEmpty() && neighbour.accepts(card)) {
                neighbour.play(card, POWER_CARD_SPLASH);
                changedCells.add(neighbour);
            }
        }

        return changedCells;
    }

    public List<Map<String, Object>> getNewestRow() {
        return getCellData(rows.get(rows.size() - 1));
    }

    public List<List<Map<String, Object>>> getRows() {
        return rows.stream().map(WaterBoard::getCellData).toList();
    }

    public static List<Map<String, Object>> getCellData(List<WaterCell> cells) {
        return cells.stream().map(WaterCell::toMap).toList();
    }

    public static <T> T pickRandom(List<T> choices) {
        return choices.get(ThreadLocalRandom.current().nextInt(choices.size()));
    }
}
