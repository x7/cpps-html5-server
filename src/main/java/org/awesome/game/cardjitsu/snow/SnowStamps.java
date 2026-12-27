package org.awesome.game.cardjitsu.snow;

import org.awesome.game.world.GameWorld;

import java.util.List;
import java.util.Map;

public class SnowStamps {
    public static final int FULL_HEALTH = 472;
    public static final int BONUS_WIN = 473;
    public static final int REVIVE = 474;
    public static final int UP_AND_AT_EM = 475;
    public static final int TEAM_REVIVAL = 476;
    public static final int HEAL_15 = 477;
    public static final int FINAL_BATTLE = 486;
    public static final int SNOW_PRO = 487;
    private static final int THREE_NINJA_COMBO = 467;
    private static final int FOUR_NINJA_COMBO = 468;
    private static final int HUGE_HEAL = 478;
    private static final int SNOW_SHIELD = 479;
    private static final int TIDAL_WAVE = 480;
    private static final int WAVE_BOOST = 481;
    private static final int FIRE_BLAST = 482;
    private static final int FIRE_BLAST_COMBO = 483;
    private static final int POWER_CARD_PRO = 484;
    private static final int THREE_COMBOS = 485;
    private static final int GROUP_SIZE = 3;

    private final GameWorld world;
    private final SnowBoard board;
    private final SnowSteps steps;

    public SnowStamps(GameWorld world, SnowBoard board, SnowSteps steps) {
        this.world = world;
        this.board = board;
        this.steps = steps;
    }

    public void give(SnowNinja ninja, int stampId) {
        SnowPlayer player = ninja.player();
        if(!player.hasLeft() && world.getStampManager().giveStamp(world, player.username(), stampId)) {
            player.earnedStamps().add(stampId);
            steps.addFor(player, "stamp", Map.of("stamp", stampId));
        }
    }

    public void giveAll(int stampId) {
        board.ninjas().forEach(ninja -> give(ninja, stampId));
    }

    public void onCombo(int ninjas, int elements, int combos) {
        if(ninjas >= GROUP_SIZE) {
            giveAll(THREE_NINJA_COMBO);
        }

        if(elements > GROUP_SIZE) {
            giveAll(FOUR_NINJA_COMBO);
        }

        if(combos >= GROUP_SIZE) {
            giveAll(THREE_COMBOS);
        }
    }

    public void onCard(SnowNinja ninja, int playedCards, List<SnowFighter> targets, boolean isCombo) {
        int ninjas = (int) targets.stream().filter(target -> target instanceof SnowNinja other && other.isPlaying()).count();
        int enemies = (int) targets.stream().filter(SnowEnemy.class::isInstance).count();
        SnowElement element = ninja.element();
        giveIf(ninja, playedCards >= GROUP_SIZE, POWER_CARD_PRO);
        giveIf(ninja, element == SnowElement.SNOW && ninjas >= GROUP_SIZE, HUGE_HEAL);
        giveIf(ninja, element == SnowElement.SNOW && ninjas > 0 && isCombo, SNOW_SHIELD);
        giveIf(ninja, element == SnowElement.WATER && ninjas > 0 && isCombo, WAVE_BOOST);
        giveIf(ninja, element == SnowElement.WATER && enemies >= GROUP_SIZE, TIDAL_WAVE);
        giveIf(ninja, element == SnowElement.FIRE && enemies >= GROUP_SIZE, FIRE_BLAST);
        giveIf(ninja, element == SnowElement.FIRE && enemies >= GROUP_SIZE && isCombo, FIRE_BLAST_COMBO);
    }

    private void giveIf(SnowNinja ninja, boolean earned, int stampId) {
        if(earned) {
            give(ninja, stampId);
        }
    }
}
