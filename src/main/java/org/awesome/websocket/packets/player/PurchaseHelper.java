package org.awesome.websocket.packets.player;

import org.awesome.game.errors.ErrorKey;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

public class PurchaseHelper {
    public static Map<String, Object> createResponse(ErrorKey errorKey, Map<String, Object> item, int coins) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", errorKey == null);
        response.put("bought", false);
        response.put("coins", coins);
        if(errorKey != null) {
            response.put("errorKey", errorKey.getKey());
        }

        if(item != null) {
            response.put("item", item);
        }

        return response;
    }

    public static void send(SimpMessagingTemplate messagingTemplate, String username, String queue, Map<String, Object> response) {
        messagingTemplate.convertAndSendToUser(username, queue, response);
    }
}
