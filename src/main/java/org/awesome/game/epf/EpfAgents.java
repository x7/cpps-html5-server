package org.awesome.game.epf;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemType;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.world.GameWorld;

import java.util.Map;
import java.util.Set;

public class EpfAgents {
    private static final int SPY_PHONE = 800;
    private static final int ELITE_PUFFLE_WHISTLE = 5060;
    public static final Map<Integer, Integer> MEDAL_STAMPS = Map.of(1, 197, 5, 198, 10, 199, 25, 200, 50, 201);
    private static final Set<Integer> OLD_GEAR = Set.of(
        1148, 1149, 2021, 4223, 6042, 1150, 2022, 4224, 6043,
        1170, 1171, 3055, 5075, 4258, 6049,
        1201, 3061, 4282, 6057,
        1217, 4300, 3063, 5089,
        102, 3073, 4367, 6072
    );
    private static final Set<Integer> MODERN_GEAR = Set.of(
        21029, 21030, 2169, 24313, 6266, 21031, 2170, 24314, 6267,
        1170, 1171, 3055, 5075, 4258, 6049,
        1201, 3061, 4282, 6057,
        1217, 4300, 3063, 5089,
        102, 3073, 4367, 6072
    );

    public static boolean isAgent(String schema, int userId) {
        return InventoryOperations.hasItem(schema, userId, SPY_PHONE, ItemType.AWARD.getId());
    }

    public static boolean hasElitePuffleWhistle(String schema, int userId) {
        return InventoryOperations.hasItem(schema, userId, ELITE_PUFFLE_WHISTLE, ItemType.HAND.getId());
    }

    public static boolean isGear(GameWorld world, int itemId) {
        if(world == GameWorld.OLD) {
            return OLD_GEAR.contains(itemId);
        }

        return MODERN_GEAR.contains(itemId);
    }

    public static void addMedals(GameWorld world, String username, int userId, int amount) {
        PenguinOperations.addEpfMedals(world.getSchema(), userId, amount);
        giveMedalStamps(world, username, userId);
    }

    private static void giveMedalStamps(GameWorld world, String username, int userId) {
        int careerMedals = PenguinOperations.getEpfCareerMedals(world.getSchema(), userId);
        MEDAL_STAMPS.forEach((medals, stampId) -> {
            if(careerMedals >= medals) {
                world.getStampManager().giveStamp(world, username, stampId);
            }
        });
    }

    public static void givePhone(String schema, int userId) {
        if(ItemWhitelist.canEarn(schema, ItemWhitelist.ITEMS, SPY_PHONE)) {
            InventoryOperations.addItem(schema, userId, SPY_PHONE, ItemType.AWARD.getId());
        }
    }
}
