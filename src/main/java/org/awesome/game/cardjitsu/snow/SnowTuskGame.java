package org.awesome.game.cardjitsu.snow;

import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

public class SnowTuskGame extends SnowGame {
    private static final List<SnowTile> START_TILES = List.of(new SnowTile(0, 1), new SnowTile(1, 2), new SnowTile(0, 3));
    private static final int TITLE_ROUND = 4;

    private final SnowTuskTurn tuskTurn;
    private final SnowSensei sensei;
    private SnowTusk tusk;

    private record Reward(int healthLeft, int coins, int experience) {}

    private static final List<Reward> REWARDS = List.of(
        new Reward(0, 660, 2100),
        new Reward(10, 420, 1290),
        new Reward(20, 300, 1050),
        new Reward(30, 180, 340),
        new Reward(99, 60, 90),
        new Reward(100, 0, 0)
    );

    public SnowTuskGame(GameWorld world, List<SnowPlayer> players) {
        super(world, players, START_TILES, Stream.concat(SnowTusk.BODY.stream(), Stream.of(SnowSensei.TILE)).toList());
        tuskTurn = new SnowTuskTurn(board, steps, health);
        sensei = new SnowSensei(board, steps, ninjaTurn);
    }

    @Override
    protected String getMap() {
        return "cave";
    }

    @Override
    protected void startRound() {
        int playing = (int) players.stream().filter(player -> !player.hasLeft()).count();
        tusk = new SnowTusk(playing);
        board.enemies().add(tusk);
        steps.add("round", Map.of("round", TITLE_ROUND, "enemies", List.of(tusk.toMap())));
        play(this::startTurn);
    }

    @Override
    protected boolean isFightOver() {
        return tusk.isDown();
    }

    @Override
    protected void playCards() {
        if(isFightOver()) {
            return;
        }

        boolean isCombo = ninjaTurn.showCombo(sensei.isCharged() ? List.of(SnowSensei.ID) : List.of());
        sensei.play(!ninjaTurn.getCardNinjas().isEmpty());
        ninjaTurn.playCards(isCombo);
    }

    @Override
    protected void playEnemies() {
        if(!isFightOver()) {
            tuskTurn.play(tusk);
        }
    }

    @Override
    protected void finishRound() {
        end();
    }

    @Override
    protected void end() {
        int healthLeft = 100 - tusk.getDamagePercent();
        Reward reward = REWARDS.stream().filter(other -> healthLeft <= other.healthLeft()).findFirst().orElseThrow();
        coins = reward.coins();
        experience = reward.experience();
        super.end();
    }

    @Override
    protected void celebrate() {
        super.celebrate();
        steps.add("celebrate", Map.of("id", SnowSensei.ID));
    }

    @Override
    protected void lose() {
        steps.add("tusk_win", tusk);
    }

    @Override
    protected void giveWinStamps() {
        super.giveWinStamps();
        stamps.giveAll(SnowStamps.FINAL_BATTLE);
        players.stream().filter(player -> !player.hasLeft()).forEach(player -> SnowProgress.giveCloak(world, player));
    }

    @Override
    protected Map<String, Object> getResult(boolean won) {
        return Map.of("damage", tusk.getDamagePercent());
    }
}
