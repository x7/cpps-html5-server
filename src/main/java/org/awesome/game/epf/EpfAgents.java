package org.awesome.game.epf;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;

public class EpfAgents {
    private static final int SPY_PHONE = 800;

    public static boolean isAgent(String schema, int userId) {
        return InventoryOperations.hasItem(schema, userId, SPY_PHONE, ItemType.AWARD.getId());
    }

    public static void givePhone(String schema, int userId) {
        InventoryOperations.addItem(schema, userId, SPY_PHONE, ItemType.AWARD.getId());
    }
}
