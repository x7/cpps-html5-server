package org.awesome.websocket.packets.player;

import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.websocket.packets.Packet;

import java.util.HashMap;
import java.util.Map;
import java.util.function.IntSupplier;

public class PurchaseHelper {
    public static Map<String, Object> buy(Packet packet, PenguinData penguin, ErrorKey error, Map<String, Object> item, IntSupplier purchase) {
        if(error != null || !packet.isTrue("confirm")) {
            return createResponse(error, item, penguin.getCoins(), false);
        }

        int coins = purchase.getAsInt();
        if(coins < 0) {
            return createResponse(ErrorKey.NOT_ENOUGH_COINS, item, penguin.getCoins(), false);
        }

        return createResponse(null, item, coins, true);
    }

    private static Map<String, Object> createResponse(ErrorKey error, Map<String, Object> item, int coins, boolean bought) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", error == null);
        response.put("bought", bought);
        response.put("coins", coins);
        if(error != null) {
            response.put("errorKey", error.getKey());
        }

        if(item != null) {
            response.put("item", item);
        }

        return response;
    }
}
