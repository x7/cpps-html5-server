package org.awesome.game.cardjitsu.snow;

import org.awesome.game.world.GameWorld;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

public class SnowmanGame extends SnowGame {
    private static final List<String> MAPS = List.of("mountain", "forest", "crag");
    private static final List<SnowTile> START_TILES = List.of(new SnowTile(0, 0), new SnowTile(0, 2), new SnowTile(0, 4));
    private static final List<SnowTile> ROCKS = List.of(new SnowTile(2, 0), new SnowTile(6, 0), new SnowTile(2, 4), new SnowTile(6, 4));
    private static final List<Integer> ROUND_COINS = List.of(60, 120, 120, 120);
    private static final List<Integer> ROUND_EXPERIENCE = List.of(100, 200, 300, 180);
    private static final int LAST_ROUND = 2;
    private static final int BONUS_ROUND = 3;
    private static final int BONUS_ENEMIES = 4;
    private static final int BONUS_COINS = 60;
    private static final int BONUS_EXPERIENCE = 75;
    private static final int BONUS_TIME = 300000;
    private static final int MAX_SAME_ENEMIES = 3;

    private enum Bonus { NO_KO, FULL_HEALTH, UNDER_TIME }

    private final SnowmanTurn snowmanTurn;
    private final Bonus bonus = Bonus.values()[ThreadLocalRandom.current().nextInt(Bonus.values().length)];
    private long bonusDeadline;
    private int round;
    private int spawnedEnemies;

    public SnowmanGame(GameWorld world, List<SnowPlayer> players) {
        super(world, players, START_TILES, ROCKS);
        snowmanTurn = new SnowmanTurn(board, steps, health);
    }

    @Override
    protected String getMap() {
        return MAPS.get(ThreadLocalRandom.current().nextInt(MAPS.size()));
    }

    @Override
    protected void start() {
        bonusDeadline = System.currentTimeMillis() + BONUS_TIME;
        super.start();
    }

    @Override
    protected void startRound() {
        removeLeftNinjas();
        int enemyCount = round == BONUS_ROUND ? BONUS_ENEMIES : ThreadLocalRandom.current().nextInt(1, BONUS_ENEMIES);
        for(int count = 0; count < enemyCount; count++) {
            board.placeEnemy(new Snowman("enemy" + spawnedEnemies++, pickKind()));
        }

        steps.add("round", Map.of(
            "round", round,
            "bonus", bonus.name().toLowerCase(),
            "timeLeft", Math.max(0, bonusDeadline - System.currentTimeMillis()),
            "enemies", board.enemies().stream().map(SnowEnemy::toMap).toList()
        ));
        play(this::startTurn);
    }

    private void removeLeftNinjas() {
        List<SnowNinja> leftNinjas = board.ninjas().stream().filter(ninja -> !ninja.isPlaying()).toList();
        leftNinjas.forEach(ninja -> steps.add("remove", ninja));
        board.ninjas().removeAll(leftNinjas);
    }

    private Snowman.Kind pickKind() {
        List<Snowman.Kind> kinds = new ArrayList<>(List.of(Snowman.Kind.values()));
        kinds.removeIf(kind -> getSnowmen().stream().filter(snowman -> snowman.kind() == kind).count() >= MAX_SAME_ENEMIES);

        return kinds.get(ThreadLocalRandom.current().nextInt(kinds.size()));
    }

    private List<Snowman> getSnowmen() {
        return board.enemies().stream().map(Snowman.class::cast).toList();
    }

    @Override
    protected void playEnemies() {
        getSnowmen().forEach(snowmanTurn::play);
    }

    @Override
    protected void finishRound() {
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

    @Override
    protected void end() {
        if(round == BONUS_ROUND) {
            coins += countBeatenEnemies() * BONUS_COINS;
            experience += countBeatenEnemies() * BONUS_EXPERIENCE;
        }

        super.end();
    }

    private int countBeatenEnemies() {
        return BONUS_ENEMIES - board.enemies().size();
    }

    @Override
    protected void giveWinStamps() {
        super.giveWinStamps();
        if(round == BONUS_ROUND) {
            stamps.giveAll(SnowStamps.BONUS_WIN);
        }
    }

    @Override
    protected Map<String, Object> getResult(boolean won) {
        if(round == BONUS_ROUND) {
            return Map.of("round", BONUS_ROUND + 2 + countBeatenEnemies());
        }

        return Map.of("round", won ? BONUS_ROUND + 1 : round + 1);
    }
}
