package org.awesome.websocket.packets.igloo;

import io.jsonwebtoken.Claims;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

public abstract class IglooLayoutPacket extends IglooUpdatePacket {
    private static final String QUEUE = "/queue/igloo_layouts";

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        super.handle(packet, messagingTemplate);
        sendLayouts(packet, messagingTemplate);
    }

    public static void sendLayouts(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        int userId = Integer.parseInt(jwt.get("user_id").toString());
        Map<String, Object> response = Map.of("layouts", IglooLayoutOperations.getLayouts(world.getSchema(), userId));
        messagingTemplate.convertAndSendToUser(world.getUser(VerifyPacket.getPacketUsername(data)), QUEUE, response);
    }

    protected static Integer getLayoutId(Map<String, Object> data) {
        return getInt(data, "layout_id");
    }
}
