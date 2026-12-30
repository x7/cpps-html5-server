package org.awesome.game.items;

import org.awesome.dto.ItemType;

import java.util.Set;

public class Pins {
    private static final int LAST_FLAG = 548;
    private static final Set<Integer> NEW_FLAGS = Set.of(7095, 7096, 7148, 7182, 7183, 7184, 7185, 7186, 7187, 7188, 7189);

    // flags share the pin slot but arent pins
    public static boolean isPin(int itemId, int type) {
        return type == ItemType.PIN.getId() && itemId > LAST_FLAG && !NEW_FLAGS.contains(itemId);
    }
}
