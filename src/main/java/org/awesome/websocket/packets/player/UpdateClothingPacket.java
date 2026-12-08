package org.awesome.websocket.packets.player;

import io.jsonwebtoken.Claims;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemType;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_CLOTHING)
public class UpdateClothingPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Claims jwt = VerifyPacket.getPacketClaims(data);
        if(jwt == null) {
            return;
        }

        String slot = String.valueOf(data.get("slot"));
        if(!PenguinData.ITEM_SLOTS.contains(slot) || !(data.get("item_id") instanceof Number number) || number.intValue() < 0) {
            return;
        }

        int itemId = number.intValue();
        int userId = Integer.parseInt(jwt.get("user_id").toString());
        if(itemId > 0 && !InventoryOperations.hasItem(userId, itemId, ItemType.fromSlot(slot).getId())) {
            return;
        }

        String username = jwt.get("username").toString();
        if(!PenguinOperations.updateItem(username, slot, itemId)) {
            return;
        }

        String roomUsername = VerifyPacket.getPacketUsername(data);
        Room room = RoomManager.MODERN.getRoomByPlayerUsername(roomUsername);
        Player player = room == null ? null : room.getPlayerByUsername(roomUsername);
        if(player != null) {
            player.setItem(slot, itemId);
        }

        Map<String, Object> penguin = new HashMap<>();
        penguin.put("username", roomUsername);

        Map<String, Object> response = new HashMap<>();
        response.put("penguin", penguin);
        response.put("slot", slot);
        response.put("item_id", itemId);
        messagingTemplate.convertAndSend("/client/update_clothing", Optional.of(response));
    }
}
