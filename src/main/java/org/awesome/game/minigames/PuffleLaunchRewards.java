package org.awesome.game.minigames;

import org.awesome.database.Database;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.dto.IglooItemData;
import org.awesome.game.items.ItemWhitelist;

import java.util.Map;

public class PuffleLaunchRewards {
    private static final int GAME_ID = 955;
    private static final int LEVEL_COUNT = 36;
    private static final int PUFFLE_CANNON = 683;
    private static final int PUFFLE_CANNON_GOAL = 1029;
    private static final int SUPER_PUFFLE_CANNON = 684;
    private static final int SUPER_PUFFLE_CANNON_GOAL = 4366;

    public static void giveCannons(String schema, int userId, int gameId, Map<?, ?> progress) {
        if(gameId != GAME_ID || !Database.MODERN.equals(schema)) {
            return;
        }

        int puffleOs = countPuffleOs(progress);
        if(puffleOs >= PUFFLE_CANNON_GOAL) {
            giveFurniture(schema, userId, PUFFLE_CANNON);
        }

        if(puffleOs >= SUPER_PUFFLE_CANNON_GOAL) {
            giveFurniture(schema, userId, SUPER_PUFFLE_CANNON);
        }
    }

    private static int countPuffleOs(Map<?, ?> progress) {
        int total = 0;
        for(int number = 1; number <= LEVEL_COUNT; number++) {
            if(progress.get("level" + number) instanceof Map<?, ?> level && level.get("playerPuffleOs") instanceof Number puffleOs) {
                total += puffleOs.intValue();
            }
        }

        return total;
    }

    private static void giveFurniture(String schema, int userId, int itemId) {
        IglooItemData item = IglooInventoryOperations.getItem(schema, ItemWhitelist.FURNITURE, itemId);
        if(item == null || !ItemWhitelist.canEarn(schema, ItemWhitelist.FURNITURE, itemId)) {
            return;
        }

        // only one of each
        IglooInventoryOperations.buyItem(schema, userId, new IglooItemData(itemId, item.type(), item.name(), 0, item.member(), 1));
    }
}
