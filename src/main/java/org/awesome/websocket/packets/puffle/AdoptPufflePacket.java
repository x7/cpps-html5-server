package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.ADOPT_PUFFLE, old = true, modern = false)
public class AdoptPufflePacket extends PufflePacket {
    @Override
    protected void handle(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null || !(data.get("type") instanceof Number type)) {
            return;
        }

        String name = data.get("name") instanceof String text ? text : "";
        boolean confirm = Boolean.TRUE.equals(data.get("confirm"));
        Map<String, Object> response = PuffleManager.adopt(world, penguin, type.intValue(), name, confirm, messagingTemplate);
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/adopt_puffle", response);
    }
}
