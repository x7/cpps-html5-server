package org.awesome.game.puffles.modern;

import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;

import java.time.LocalDate;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class PuffleDigStamps {
    private static final GameWorld WORLD = GameWorld.MODERN;
    private static final int PUFFLE_DIG = 489;
    private static final int FIRST_DIG = 490;
    private static final int EVERY_COLOR = 491;
    private static final int DIG_ALL_DAY = 492;
    private static final int BIG_DIG = 493;
    private static final int TREASURE_BOX = 494;
    private static final int TASTY_TREASURE = 495;

    private static final Map<String, DigDay> digDays = new ConcurrentHashMap<>();

    private record DigDay(LocalDate date, int digs) {
        private DigDay add(DigDay other) {
            return date.equals(other.date) ? new DigDay(date, digs + other.digs) : other;
        }
    }

    public static void onTreasure(PenguinData penguin, ModernPuffleData puffle, Map<String, Object> treasure) {
        String username = penguin.getUsername();
        give(username, PUFFLE_DIG);
        if(!puffle.hasDug()) {
            giveWatchers(username);
        }

        if(ModernPuffleOperations.countDugKinds(penguin.getId()) >= 11) {
            give(username, EVERY_COLOR);
        }

        if(digDays.merge(username, new DigDay(LocalDate.now(), 1), DigDay::add).digs() >= 5) {
            give(username, DIG_ALL_DAY);
        }

        giveTreasureStamp(username, puffle, treasure);
    }

    private static void giveTreasureStamp(String username, ModernPuffleData puffle, Map<String, Object> treasure) {
        int item = (int) treasure.get("item");
        switch((int) treasure.get("treasure")) {
            case PuffleDig.COINS -> {
                if((int) treasure.get("quantity") > 50) {
                    give(username, BIG_DIG);
                }
            }
            case PuffleDig.FOOD -> {
                if(item == PuffleCatalog.getFavouriteFood(puffle.getKind())) {
                    give(username, TASTY_TREASURE);
                }
            }
            case PuffleDig.GOLD_NUGGETS -> {}
            default -> give(username, TREASURE_BOX);
        }
    }

    private static void giveWatchers(String username) {
        Room room = WORLD.getServerManager().getPlayerRoom(username);
        if(room == null) {
            return;
        }

        for(Player player : room.getPlayers()) {
            if(!player.getUsername().equals(username)) {
                give(player.getUsername(), FIRST_DIG);
            }
        }
    }

    private static void give(String username, int stampId) {
        WORLD.getStampManager().giveStamp(WORLD, username, stampId);
    }
}
