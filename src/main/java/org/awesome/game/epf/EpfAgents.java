package org.awesome.game.epf;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;

public class EpfAgents {
    private static final int SPY_PHONE = 800;
    private static final int ELITE_PUFFLE_WHISTLE = 5060;

    public static boolean isAgent(String schema, int userId) {
        return InventoryOperations.hasItem(schema, userId, SPY_PHONE, ItemType.AWARD.getId());
    }

    public static boolean hasElitePuffleWhistle(String schema, int userId) {
        return InventoryOperations.hasItem(schema, userId, ELITE_PUFFLE_WHISTLE, ItemType.HAND.getId());
    }

    public static void givePhone(String schema, int userId) {
        InventoryOperations.addItem(schema, userId, SPY_PHONE, ItemType.AWARD.getId());
    }
}
