package org.awesome.game.cardjitsu.snow;

import org.awesome.game.cardjitsu.AnimationWatch;
import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ScheduledFuture;

public abstract class SnowGame {
    private static final int TURN_SECONDS = 10;
    private static final int LOADING_TIME = 35000;
    private static final int PLAY_TIME = 120000;
    private static final int LATE_TIME = 6000;
    private static final int TURN_PAUSE = 1250;
    private static final int END_PAUSE = 2000;
    private static final int WIN_PAUSE = 3500;

    private enum Step { PLAYING, CHOOSING, OVER }

    protected final GameWorld world;
    protected final List<SnowPlayer> players;
    protected final SnowBoard board;
    protected final SnowSteps steps;
    protected final SnowHealth health;
    protected final SnowStamps stamps;
    private final SnowChoices choices;
    protected final SnowNinjaTurn ninjaTurn;
    private Step step = Step.PLAYING;
    private Runnable nextStep = this::start;
    private ScheduledFuture<?> timer;
    private boolean isStarted;
    private int secondsLeft;
    private long playStartedAt;
    private int shortestTime;
    protected int coins;
    protected int experience;

    protected SnowGame(GameWorld world, List<SnowPlayer> players, List<SnowTile> startTiles, List<SnowTile> blockedTiles) {
        this.world = world;
        this.players = players;

        List<SnowTile> tiles = new ArrayList<>(startTiles);
        Collections.shuffle(tiles);
        List<SnowNinja> ninjas = players.stream().map(SnowNinja::new).toList();
        ninjas.forEach(ninja -> ninja.setTile(tiles.remove(0)));

        board = new SnowBoard(ninjas, blockedTiles);
        steps = new SnowSteps(players);
        health = new SnowHealth(board, steps);
        stamps = new SnowStamps(world, board, steps);
        choices = new SnowChoices(board);
        ninjaTurn = new SnowNinjaTurn(board, steps, health, stamps, this::isFightOver);
    }

    public GameWorld world() {
        return world;
    }

    public List<SnowPlayer> players() {
        return players;
    }

    protected abstract String getMap();

    protected abstract void startRound();

    protected abstract void playEnemies();

    protected abstract void finishRound();

    protected abstract Map<String, Object> getResult(boolean won);

    private SnowNinja getNinja(String username) {
        return board.ninjas().stream().filter(ninja -> ninja.player().username().equals(username)).findFirst().orElse(null);
    }

    public void load() {
        sendToAll(Map.of(
            "type", "match",
            "map", getMap(),
            "ninjas", board.ninjas().stream().map(SnowNinja::toMap).toList()
        ));
        players.forEach(player -> player.animations().start(0));
        waitForPlayers(LOADING_TIME, this::start);
    }

    private void waitForPlayers(int delay, Runnable next) {
        step = Step.PLAYING;
        nextStep = next;
        players.forEach(player -> player.setReady(false));
        startTimer(this::continueGame, delay);
    }

    private void startTimer(Runnable task, int delay) {
        stopTimer();
        timer = SnowManager.schedule(task, delay);
    }

    private void stopTimer() {
        if(timer != null) {
            timer.cancel(false);
        }
    }

    public void ready(String username) {
        SnowPlayer player = findPlayer(username);
        if(step != Step.PLAYING || player.isReady()) {
            return;
        }

        player.setReady(true);
        if(isEveryoneReady()) {
            continueWhenReady();
            return;
        }

        if(isStarted) {
            startTimer(this::continueGame, LATE_TIME);
        }
    }

    private void continueWhenReady() {
        if(!isEveryoneReady()) {
            return;
        }

        long timeLeft = shortestTime - AnimationWatch.getMillisSince(playStartedAt);
        if(timeLeft > 0) {
            startTimer(this::continueGame, (int) timeLeft);
            return;
        }

        continueGame();
    }

    private boolean isEveryoneReady() {
        return players.stream().allMatch(SnowPlayer::isReady);
    }

    public String finishAnimation(String username) {
        String problem = findPlayer(username).animations().finish();
        if(problem != null) {
            // still counts, or the others would have to wait for the cheater
            ready(username);
        }

        return problem;
    }

    private void continueGame() {
        stopTimer();
        players.stream().filter(player -> !player.isReady()).forEach(player -> player.animations().allowSkipping());
        Runnable next = nextStep;
        nextStep = null;
        if(step == Step.PLAYING && next != null) {
            next.run();
        }
    }

    private SnowPlayer findPlayer(String username) {
        return players.stream().filter(player -> player.username().equals(username)).findFirst().orElseThrow();
    }

    protected void start() {
        isStarted = true;
        startRound();
    }

    protected void play(Runnable next) {
        playStartedAt = System.nanoTime();
        shortestTime = 0;
        for(SnowPlayer player : players) {
            int time = steps.getShortestTime(player);
            player.animations().start(time);
            shortestTime = Math.max(shortestTime, time);
        }

        waitForPlayers(PLAY_TIME, next);
        sendSteps("play");
    }

    private void sendSteps(String type) {
        players.forEach(player -> SnowManager.send(world, player, Map.of("type", type, "steps", steps.take(player))));
    }

    protected void startTurn() {
        knockOutLeftNinjas();
        if(isOver()) {
            finishTurn();
            return;
        }

        step = Step.CHOOSING;
        secondsLeft = TURN_SECONDS;
        board.ninjas().forEach(SnowNinja::clearChoices);
        players.forEach(player -> player.setReady(false));
        sendSteps("update");
        sendToAll(Map.of("type", "turn"));
        board.ninjas().forEach(this::sendOptions);
        startTimer(this::tick, 1000);
    }

    private void tick() {
        if(step != Step.CHOOSING) {
            return;
        }

        secondsLeft--;
        sendToAll(Map.of("type", "tick", "seconds", secondsLeft));
        if(secondsLeft <= 0) {
            playTurn();
            return;
        }

        startTimer(this::tick, 1000);
    }

    private void sendOptions(SnowNinja ninja) {
        SnowManager.send(world, ninja.player(), choices.getOptions(ninja));
    }

    public void choose(String username, String choice, int value, SnowTile tile) {
        SnowNinja ninja = getNinja(username);
        if(step != Step.CHOOSING || ninja == null || ninja.player().isReady()) {
            return;
        }

        switch(choice) {
            case "tile" -> choices.clickTile(ninja, tile);
            case "target" -> choices.clickTarget(ninja, tile);
            case "card" -> choices.clickCard(ninja, value);
            case "revive" -> choices.clickReviveCard(ninja);
            case "confirm" -> ninja.player().setReady(!ninja.isDown());
        }

        sendOptions(ninja);
        sendToAll(Map.of("type", "choice", "choice", ninja.getChoices()));
        playTurnWhenReady();
    }

    private void playTurnWhenReady() {
        if(board.getStandingNinjas().stream().allMatch(ninja -> ninja.player().isReady())) {
            playTurn();
        }
    }

    private void playTurn() {
        steps.add("turn_end", Map.of());
        steps.add("pause", Map.of("time", TURN_PAUSE));
        ninjaTurn.move();
        ninjaTurn.act();
        playCards();
        ninjaTurn.useReviveCards();
        steps.waitForAnimations();

        playEnemies();
        board.enemies().stream().filter(SnowEnemy::isStunned).forEach(this::wakeUp);
        ninjaTurn.reviveNinjas();
        ninjaTurn.burnEnemies();
        steps.waitForAnimations();
        board.ninjas().forEach(SnowNinja::clearChoices);
        play(this::finishTurn);
    }

    protected void playCards() {
        ninjaTurn.playCards(ninjaTurn.showCombo(List.of()));
    }

    private void wakeUp(SnowEnemy enemy) {
        enemy.setStunned(false);
        steps.add("idle", enemy);
    }

    protected boolean isFightOver() {
        return false;
    }

    private boolean isOver() {
        return board.enemies().isEmpty() || board.getStandingNinjas().isEmpty();
    }

    private void finishTurn() {
        knockOutLeftNinjas();
        if(!isOver()) {
            startTurn();
            return;
        }

        if(board.getStandingNinjas().isEmpty()) {
            end();
            return;
        }

        finishRound();
    }

    protected void end() {
        boolean won = board.enemies().isEmpty();
        steps.add("game_end", Map.of());
        steps.add("pause", Map.of("time", END_PAUSE));
        if(!board.getStandingNinjas().isEmpty()) {
            celebrate();
            steps.add("pause", Map.of("time", WIN_PAUSE));
        }

        if(board.getStandingNinjas().isEmpty() && !won) {
            lose();
        }

        if(won) {
            giveWinStamps();
        }

        for(SnowNinja ninja : board.ninjas()) {
            if(ninja.isPlaying()) {
                pay(ninja, won);
            }
        }

        step = Step.OVER;
        stopTimer();
        sendSteps("play");
    }

    protected void celebrate() {
        for(SnowNinja ninja : board.ninjas()) {
            if(!ninja.isPlaying()) {
                continue;
            }

            if(ninja.isDown()) {
                health.heal(ninja, 1);
            }

            steps.add("celebrate", ninja);
        }
    }

    protected void lose() {}

    protected void giveWinStamps() {
        List<SnowNinja> fallenNinjas = board.ninjas().stream().filter(ninja -> ninja.player().wasKnockedOut()).toList();
        fallenNinjas.forEach(ninja -> stamps.give(ninja, SnowStamps.UP_AND_AT_EM));
        if(players.stream().allMatch(SnowPlayer::wasKnockedOut)) {
            stamps.giveAll(SnowStamps.TEAM_REVIVAL);
        }
    }

    private void pay(SnowNinja ninja, boolean won) {
        Map<String, Object> result = new HashMap<>(getResult(won));
        result.put("payout", SnowProgress.pay(world, ninja, stamps, won, coins, experience));
        steps.addFor(ninja.player(), "payout", result);
    }

    private void knockOutLeftNinjas() {
        List<SnowNinja> leftNinjas = board.ninjas().stream().filter(ninja -> !ninja.isPlaying()).toList();
        leftNinjas.forEach(ninja -> {
            ninja.clearChoices();
            health.leave(ninja);
        });
    }

    public void leave(String username) {
        findPlayer(username).setLeft();
        if(players.stream().allMatch(SnowPlayer::hasLeft)) {
            step = Step.OVER;
            stopTimer();

            return;
        }

        if(step == Step.PLAYING) {
            continueWhenReady();
            return;
        }

        if(step == Step.CHOOSING) {
            leaveTurn(username);
        }
    }

    private void leaveTurn(String username) {
        SnowNinja ninja = getNinja(username);
        if(ninja == null) {
            return;
        }

        knockOutLeftNinjas();
        sendToAll(Map.of("type", "choice", "choice", ninja.getChoices()));
        sendSteps("update");
        playTurnWhenReady();
    }

    private void sendToAll(Map<String, Object> message) {
        players.forEach(player -> SnowManager.send(world, player, message));
    }
}
