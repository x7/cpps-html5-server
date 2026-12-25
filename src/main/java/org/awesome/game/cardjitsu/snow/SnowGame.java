package org.awesome.game.cardjitsu.snow;

import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.ThreadLocalRandom;

public class SnowGame {
    private static final List<String> MAPS = List.of("mountain", "forest", "crag");
    private static final List<Integer> START_ROWS = List.of(0, 2, 4);
    private static final List<Integer> ROUND_COINS = List.of(60, 120, 120, 120);
    private static final List<Integer> ROUND_EXPERIENCE = List.of(100, 200, 300, 180);
    private static final int LAST_ROUND = 2;
    private static final int BONUS_ROUND = 3;
    private static final int BONUS_ENEMIES = 4;
    private static final int BONUS_COINS = 60;
    private static final int BONUS_EXPERIENCE = 75;
    private static final int MAX_SAME_ENEMIES = 3;
    private static final int TURN_SECONDS = 10;
    private static final int BONUS_TIME = 300000;
    private static final int LOADING_TIME = 35000;
    private static final int PLAY_TIME = 120000;
    private static final int LATE_TIME = 6000;
    private static final int TURN_PAUSE = 1250;
    private static final int END_PAUSE = 2000;
    private static final int WIN_PAUSE = 3500;

    private enum Step { PLAYING, CHOOSING, OVER }

    private enum Bonus { NO_KO, FULL_HEALTH, UNDER_TIME }

    private final GameWorld world;
    private final List<SnowPlayer> players;
    private final SnowBoard board;
    private final SnowSteps steps;
    private final SnowHealth health;
    private final SnowStamps stamps;
    private final SnowChoices choices;
    private final SnowNinjaTurn ninjaTurn;
    private final SnowEnemyTurn enemyTurn;
    private final Bonus bonus = Bonus.values()[ThreadLocalRandom.current().nextInt(Bonus.values().length)];
    private Step step = Step.PLAYING;
    private Runnable nextStep = this::start;
    private ScheduledFuture<?> timer;
    private boolean isStarted;
    private long bonusDeadline;
    private int secondsLeft;
    private int round;
    private int spawnedEnemies;
    private int coins;
    private int experience;

    public SnowGame(GameWorld world, List<SnowPlayer> players) {
        this.world = world;
        this.players = players;

        List<Integer> rows = new ArrayList<>(START_ROWS);
        Collections.shuffle(rows);
        List<SnowNinja> ninjas = players.stream().map(SnowNinja::new).toList();
        ninjas.forEach(ninja -> ninja.setTile(new SnowTile(0, rows.remove(0))));

        board = new SnowBoard(ninjas);
        steps = new SnowSteps(players);
        health = new SnowHealth(board, steps);
        stamps = new SnowStamps(world, board, steps);
        choices = new SnowChoices(board);
        ninjaTurn = new SnowNinjaTurn(board, steps, health, stamps);
        enemyTurn = new SnowEnemyTurn(board, steps, health);
    }

    public List<SnowPlayer> players() {
        return players;
    }

    private SnowNinja getNinja(String username) {
        return board.ninjas().stream().filter(ninja -> ninja.player().username().equals(username)).findFirst().orElse(null);
    }

    public void load() {
        sendToAll(Map.of(
            "type", "match",
            "map", MAPS.get(ThreadLocalRandom.current().nextInt(MAPS.size())),
            "ninjas", board.ninjas().stream().map(SnowNinja::toMap).toList()
        ));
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
        if(players.stream().allMatch(SnowPlayer::isReady)) {
            continueGame();
            return;
        }

        if(isStarted) {
            startTimer(this::continueGame, LATE_TIME);
        }
    }

    private void continueWhenReady() {
        if(players.stream().allMatch(SnowPlayer::isReady)) {
            continueGame();
        }
    }

    private void continueGame() {
        stopTimer();
        Runnable next = nextStep;
        nextStep = null;
        if(step == Step.PLAYING && next != null) {
            next.run();
        }
    }

    private SnowPlayer findPlayer(String username) {
        return players.stream().filter(player -> player.username().equals(username)).findFirst().orElseThrow();
    }

    private void start() {
        isStarted = true;
        bonusDeadline = System.currentTimeMillis() + BONUS_TIME;
        startRound();
    }

    private void startRound() {
        removeLeftNinjas();
        int enemyCount = round == BONUS_ROUND ? BONUS_ENEMIES : ThreadLocalRandom.current().nextInt(1, BONUS_ENEMIES);
        for(int count = 0; count < enemyCount; count++) {
            board.placeEnemy(new SnowEnemy("enemy" + spawnedEnemies++, pickEnemy()));
        }

        steps.add("round", Map.of(
            "round", round,
            "bonus", bonus.name().toLowerCase(),
            "timeLeft", Math.max(0, bonusDeadline - System.currentTimeMillis()),
            "enemies", board.enemies().stream().map(SnowEnemy::toMap).toList()
        ));
        play(this::startTurn);
    }

    private SnowEnemy.Kind pickEnemy() {
        List<SnowEnemy.Kind> kinds = new ArrayList<>(List.of(SnowEnemy.Kind.values()));
        kinds.removeIf(kind -> board.enemies().stream().filter(enemy -> enemy.kind() == kind).count() >= MAX_SAME_ENEMIES);

        return kinds.get(ThreadLocalRandom.current().nextInt(kinds.size()));
    }

    private void removeLeftNinjas() {
        List<SnowNinja> leftNinjas = board.ninjas().stream().filter(ninja -> !ninja.isPlaying()).toList();
        leftNinjas.forEach(ninja -> steps.add("remove", ninja));
        board.ninjas().removeAll(leftNinjas);
    }

    private void play(Runnable next) {
        waitForPlayers(PLAY_TIME, next);
        sendSteps("play");
    }

    private void sendSteps(String type) {
        players.forEach(player -> SnowManager.send(world, player, Map.of("type", type, "steps", steps.take(player))));
    }

    private void startTurn() {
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
        ninjaTurn.playCards();
        ninjaTurn.useReviveCards();
        steps.waitForAnimations();

        List.copyOf(board.enemies()).forEach(enemyTurn::play);
        board.enemies().stream().filter(SnowEnemy::isStunned).forEach(this::wakeUp);
        ninjaTurn.reviveNinjas();
        ninjaTurn.burnEnemies();
        steps.waitForAnimations();
        board.ninjas().forEach(SnowNinja::clearChoices);
        play(this::finishTurn);
    }

    private void wakeUp(SnowEnemy enemy) {
        enemy.setStunned(false);
        steps.add("idle", enemy);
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

        coins += ROUND_COINS.get(round);
        experience += ROUND_EXPERIENCE.get(round);
        if(round == BONUS_ROUND || (round == LAST_ROUND && !hasEarnedBonus())) {
            end();
            return;
        }

        round++;
        if(round == BONUS_ROUND && bonus == Bonus.FULL_HEALTH) {
            stamps.giveAll(SnowStamps.FULL_HEALTH);
        }

        startRound();
    }

    private boolean hasEarnedBonus() {
        List<SnowNinja> playingNinjas = board.ninjas().stream().filter(SnowNinja::isPlaying).toList();

        return switch(bonus) {
            case NO_KO -> playingNinjas.stream().noneMatch(ninja -> ninja.player().wasKnockedOut());
            case FULL_HEALTH -> playingNinjas.stream().allMatch(ninja -> ninja.health() == ninja.maxHealth());
            case UNDER_TIME -> System.currentTimeMillis() < bonusDeadline;
        };
    }

    private void end() {
        boolean won = board.enemies().isEmpty();
        if(round == BONUS_ROUND) {
            int beatenEnemies = BONUS_ENEMIES - board.enemies().size();
            coins += beatenEnemies * BONUS_COINS;
            experience += beatenEnemies * BONUS_EXPERIENCE;
        }

        steps.add("game_end", Map.of());
        steps.add("pause", Map.of("time", END_PAUSE));
        if(!board.getStandingNinjas().isEmpty()) {
            celebrate();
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

    private void celebrate() {
        for(SnowNinja ninja : board.ninjas()) {
            if(!ninja.isPlaying()) {
                continue;
            }

            if(ninja.isDown()) {
                health.heal(ninja, 1);
            }

            steps.add("celebrate", ninja);
        }

        steps.add("pause", Map.of("time", WIN_PAUSE));
    }

    private void giveWinStamps() {
        List<SnowNinja> fallenNinjas = board.ninjas().stream().filter(ninja -> ninja.player().wasKnockedOut()).toList();
        fallenNinjas.forEach(ninja -> stamps.give(ninja, SnowStamps.UP_AND_AT_EM));
        if(players.stream().allMatch(SnowPlayer::wasKnockedOut)) {
            stamps.giveAll(SnowStamps.TEAM_REVIVAL);
        }

        if(round == BONUS_ROUND) {
            stamps.giveAll(SnowStamps.BONUS_WIN);
        }
    }

    private void pay(SnowNinja ninja, boolean won) {
        Map<String, Object> payout = SnowProgress.pay(world, ninja, stamps, won, coins, experience);
        steps.addFor(ninja.player(), "payout", Map.of("payout", payout, "round", getPayoutRound(won)));
    }

    private int getPayoutRound(boolean won) {
        if(round == BONUS_ROUND) {
            return BONUS_ROUND + 2 + BONUS_ENEMIES - board.enemies().size();
        }

        return won ? BONUS_ROUND + 1 : round + 1;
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
