package org.awesome.game.cardjitsu.water;

import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.SuitProgress;
import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ScheduledFuture;

public class WaterGame {
    private static final int SMALL_BOARD = 5;
    private static final int LARGE_BOARD = 7;
    private static final List<Integer> START_COLUMNS = List.of(1, 3, 5);
    private static final List<Integer> FOUR_PLAYER_START_COLUMNS = List.of(1, 2, 4, 5);
    private static final int LOADING_SECONDS = 60;
    private static final int START_SECONDS = 3;
    private static final int COUNTDOWN_DELAY = 1000;
    private static final int ROW_DELAY = 7000;
    private static final int CARD_DELAY = 2000;
    private static final int SENSEI_DELAY = 500;
    private static final int SLOW_SENSEI_DELAY = 3000;
    private static final long SHORTEST_RACE = 2000;

    private enum Step { LOADING, RACING, OVER }

    private final GameWorld world;
    private final List<WaterPlayer> players;
    private final WaterBoard board;
    private final List<ScheduledFuture<?>> timers = new ArrayList<>();
    private Step step = Step.LOADING;
    private int secondsLeft = LOADING_SECONDS;
    private long startedAt;

    public WaterGame(GameWorld world, List<WaterPlayer> players) {
        this.world = world;
        this.players = players;
        this.board = new WaterBoard(players.size() <= 2 ? SMALL_BOARD : LARGE_BOARD);

        List<Integer> startColumns = players.size() == 4 ? FOUR_PLAYER_START_COLUMNS : START_COLUMNS;
        for(WaterPlayer player : players) {
            player.jumpTo(board.getStartCell(startColumns.get(player.seat())));
        }
    }

    public List<WaterPlayer> players() {
        return players;
    }

    public WaterPlayer getPlayer(String username) {
        return players.stream().filter(player -> player.username().equals(username)).findFirst().orElse(null);
    }

    private List<WaterPlayer> getRacingPlayers() {
        return players.stream().filter(WaterPlayer::isRacing).toList();
    }

    private List<WaterPlayer> getActivePlayers() {
        return getRacingPlayers().stream().filter(player -> !player.isBot() && !player.hasLeft()).toList();
    }

    private WaterPlayer getSensei() {
        return players.stream().filter(WaterPlayer::isBot).findFirst().orElse(null);
    }

    public void ready(WaterPlayer player) {
        if(step == Step.OVER) {
            return;
        }

        player.setReady();
        send(player, Map.of("type", "board", "columns", board.columns(), "rows", board.getRows(), "hand", player.getHandData()));
        if(step == Step.RACING) {
            send(player, createStartMessage());
            return;
        }

        if(timers.isEmpty()) {
            timers.add(WaterManager.repeat(this::countDown, 0, COUNTDOWN_DELAY));
        }

        hurryCountdown();
    }

    private void hurryCountdown() {
        if(getActivePlayers().stream().allMatch(WaterPlayer::isReady)) {
            secondsLeft = Math.min(secondsLeft, START_SECONDS);
        }
    }

    private void countDown() {
        if(step != Step.LOADING) {
            return;
        }

        if(secondsLeft < 0) {
            start();
            return;
        }

        sendToRacing(Map.of("type", "countdown", "seconds", secondsLeft));
        secondsLeft--;
    }

    private void start() {
        step = Step.RACING;
        startedAt = System.nanoTime();
        stopTimers();
        sendToRacing(createStartMessage());

        timers.add(WaterManager.repeat(this::addRow, ROW_DELAY, ROW_DELAY));
        timers.add(WaterManager.repeat(this::dealCards, CARD_DELAY, CARD_DELAY));
        if(getSensei() != null) {
            startSensei();
        }
    }

    private void startSensei() {
        WaterSensei sensei = new WaterSensei(this, board, getSensei());
        int delay = players.get(0).rank() < SuitProgress.FULL_SUIT_RANK ? SENSEI_DELAY : SLOW_SENSEI_DELAY;
        timers.add(WaterManager.repeat(sensei::act, delay, delay));
    }

    private Map<String, Object> createStartMessage() {
        return Map.of("type", "start", "players", getRacingPlayers().stream().map(WaterPlayer::toMap).toList());
    }

    private void addRow() {
        board.addRow();
        List<WaterCell> droppedRow = board.dropOldRow();
        List<WaterPlayer> racingPlayers = getRacingPlayers();
        int lastPlace = racingPlayers.size();
        List<WaterPlayer> fallenPlayers = racingPlayers.stream().filter(player -> droppedRow.contains(player.cell())).toList();

        for(WaterPlayer player : fallenPlayers) {
            giveExperience(player, lastPlace, true);
            racingPlayers.forEach(racer -> send(racer, Map.of("type", "fall", "seat", player.seat(), "place", lastPlace)));
        }

        racingPlayers.forEach(player -> send(player, Map.of("type", "row", "cells", board.getNewestRow())));
        getRacingPlayers().stream().filter(player -> board.isEdge(player.cell())).forEach(WaterPlayer::addCloseCall);
        if(getActivePlayers().isEmpty()) {
            end();
        }
    }

    private void dealCards() {
        for(WaterPlayer player : getActivePlayers()) {
            send(player, Map.of("type", "card", "card", player.dealCard().toData()));
        }
    }

    public void chooseCard(WaterPlayer player, int cardId) {
        player.chooseCard(cardId);
    }

    public void playCard(WaterPlayer player, int cellId) {
        WaterCell cell = findCell(player, cellId);
        Card card = player.chosenCard();
        if(cell == null || card == null || !cell.accepts(card)) {
            fizzle(player, cellId);
            return;
        }

        player.useCard();
        throwCard(player, card, cell);
    }

    void throwCard(WaterPlayer player, Card card, WaterCell cell) {
        boolean wasEmpty = cell.isEmpty();
        List<WaterCell> changedCells = board.play(card, cell);
        sendToRacing(Map.of(
            "type", "throw",
            "seat", player.seat(),
            "element", card.element(),
            "cell", cell.id(),
            "cells", WaterBoard.getCellData(changedCells)
        ));

        int emptyCells = (int) changedCells.stream().filter(WaterCell::isEmpty).count();
        player.addClearedStones(wasEmpty ? emptyCells - 1 : emptyCells);
        WaterProgress.onStonesCleared(world, player);
    }

    public void move(WaterPlayer player, int cellId) {
        WaterCell cell = findCell(player, cellId);
        if(!canJumpTo(cell) || player.isInAir() || isTooSoonForGong(cell)) {
            fizzle(player, cellId);
            return;
        }

        player.startJump();
        jump(player, cell);
    }

    private static boolean canJumpTo(WaterCell cell) {
        return cell != null && cell.isEmpty() && !cell.isOccupied();
    }

    private boolean isTooSoonForGong(WaterCell cell) {
        return board.isGongRow(cell) && AnimationWatch.getMillisSince(startedAt) < SHORTEST_RACE;
    }

    public String findProblem(WaterPlayer player, int cellId) {
        WaterCell cell = findCell(player, cellId);
        if(!canJumpTo(cell)) {
            return null;
        }

        if(isTooSoonForGong(cell) && !player.wasTooFast()) {
            player.setTooFast();

            return "reached the gong in " + AnimationWatch.getMillisSince(startedAt) + " ms";
        }

        return player.couldReach(cell) ? null : "jumped again before landing";
    }

    void jump(WaterPlayer player, WaterCell cell) {
        player.jumpTo(cell);
        sendToRacing(Map.of("type", "jump", "seat", player.seat(), "cell", cell.id()));
        if(board.isGongRow(cell)) {
            win(player);
        }
    }

    private WaterCell findCell(WaterPlayer player, int cellId) {
        if(step != Step.RACING || !player.isRacing()) {
            return null;
        }

        return board.getCellsAround(player.cell()).stream().filter(cell -> cell.id() == cellId).findFirst().orElse(null);
    }

    private void fizzle(WaterPlayer player, int cellId) {
        send(player, Map.of("type", "fizzle", "cell", cellId));
    }

    private void win(WaterPlayer winner) {
        List<WaterPlayer> racingPlayers = getRacingPlayers().stream().sorted(Comparator.comparing(player -> player.cell().row())).toList();
        int nextPlace = racingPlayers.size();
        for(WaterPlayer player : racingPlayers) {
            if(player != winner) {
                giveExperience(player, nextPlace, false);
                nextPlace--;
            }
        }

        giveExperience(winner, 1, false);
        racingPlayers.forEach(player -> send(player, Map.of("type", "gong", "seat", winner.seat(), "place", player.place())));
        end();
    }

    private void giveExperience(WaterPlayer player, int place, boolean fell) {
        player.setPlace(place);
        if(player.isBot() || player.hasLeft()) {
            return;
        }

        boolean againstSensei = getSensei() != null;
        if(!againstSensei) {
            WaterManager.countRace(world, player);
            WaterProgress.addExperience(world, player, players.size(), fell);
        }

        if(againstSensei && place == 1) {
            WaterProgress.PROGRESS.beatSensei(world, player);
        }

        WaterProgress.giveStamps(world, player, fell);
    }

    public void leave(WaterPlayer player) {
        player.setLeft();
        if(step == Step.OVER) {
            return;
        }

        if(getActivePlayers().isEmpty()) {
            end();
            return;
        }

        if(step == Step.LOADING) {
            startWithout(player);
        }
    }

    private void startWithout(WaterPlayer player) {
        player.setPlace(players.size());
        player.cell().setOccupied(false);
        if(getRacingPlayers().size() < 2) {
            sendToRacing(Map.of("type", "close"));
            end();

            return;
        }

        hurryCountdown();
    }

    private void end() {
        step = Step.OVER;
        stopTimers();
    }

    private void stopTimers() {
        timers.forEach(timer -> timer.cancel(false));
        timers.clear();
    }

    private void send(WaterPlayer player, Map<String, Object> message) {
        WaterManager.send(world, player, message);
    }

    private void sendToRacing(Map<String, Object> message) {
        getRacingPlayers().forEach(player -> send(player, message));
    }
}
