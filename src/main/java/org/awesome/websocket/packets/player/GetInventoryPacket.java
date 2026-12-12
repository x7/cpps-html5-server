package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_INVENTORY, old = true)
public class GetInventoryPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        int userId = player.id();
        String roomUsername = world.getUser(VerifyPacket.getPacketUsername(data));

        Map<String, Object> response = new HashMap<>();
        response.put("items", InventoryOperations.getInventory(world.getSchema(), userId));
        response.put("careItems", PuffleOperations.getCareItems(world.getSchema(), userId));
        messagingTemplate.convertAndSendToUser(roomUsername, "/queue/inventory", response);
    }
}
