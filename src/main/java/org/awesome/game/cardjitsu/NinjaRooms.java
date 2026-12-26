package org.awesome.game.cardjitsu;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;
import org.awesome.dto.PenguinData;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;

import java.util.List;

public class NinjaRooms {
    private static final String HIDEOUT_ROOM = "DojoHideoutScene";
    private static final List<String> SUIT_DOJOS = List.of(WaddleManager.FIRE_DOJO_ROOM, WaddleManager.WATER_DOJO_ROOM);

    public static boolean canEnter(GameWorld world, String roomName, PenguinData penguin) {
        boolean suitDojo = SUIT_DOJOS.contains(roomName);
        if(world != GameWorld.OLD || (!suitDojo && !HIDEOUT_ROOM.equals(roomName))) {
            return true;
        }

        if(!hasItem(world, penguin, CardData.NINJA_MASK, ItemType.FACE)) {
            return false;
        }

        return !suitDojo || (penguin.isMember() && hasItem(world, penguin, CardData.AMULET, ItemType.NECK));
    }

    private static boolean hasItem(GameWorld world, PenguinData penguin, int itemId, ItemType type) {
        return InventoryOperations.hasItem(world.getSchema(), penguin.getId(), itemId, type.getId());
    }
}
