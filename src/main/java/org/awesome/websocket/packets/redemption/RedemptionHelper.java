package org.awesome.websocket.packets.redemption;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.RedemptionAttempts;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class RedemptionHelper {
    public static final String REDEMPTION_QUEUE = "/queue/redemption";
    public static final String BOOK_QUESTION_QUEUE = "/queue/book_question";
    public static final RedemptionAttempts BOOK_ATTEMPTS = new RedemptionAttempts();

    public static PenguinData getPenguin(Map<String, Object> packet, Map<String, Object> data) {
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null) {
            return null;
        }

        return PenguinOperations.getPenguinByUsername(getSchema(packet), player.username());
    }

    public static String getSchema(Map<String, Object> packet) {
        return GameWorld.fromPacket(packet).getSchema();
    }

    public static String getUser(Map<String, Object> packet, Map<String, Object> data) {
        return GameWorld.fromPacket(packet).getUser(VerifyPacket.getPacketUsername(data));
    }

    public static Map<String, Object> createResponse(ErrorKey errorKey, List<Integer> awards, int coins) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", errorKey == null);
        response.put("awards", awards);
        response.put("coins", coins);
        if(errorKey != null) {
            response.put("errorKey", errorKey.getKey());
        }

        return response;
    }

    public static void sendError(SimpMessagingTemplate messagingTemplate, String user, String queue, ErrorKey errorKey) {
        messagingTemplate.convertAndSendToUser(user, queue, createResponse(errorKey, List.of(), 0));
    }

    public static void send(SimpMessagingTemplate messagingTemplate, String user, String queue, Map<String, Object> response) {
        messagingTemplate.convertAndSendToUser(user, queue, response);
    }
}
