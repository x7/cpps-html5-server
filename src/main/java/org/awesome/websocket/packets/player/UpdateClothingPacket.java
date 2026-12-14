package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemType;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_CLOTHING, old = true)
public class UpdateClothingPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null) {
            return;
        }

        String slot = String.valueOf(data.get("slot"));
        if(!PenguinData.isWearSlot(slot) || !(data.get("item_id") instanceof Number number) || number.intValue() < 0) {
            return;
        }

        if(PenguinData.COLOR_SLOT.equals(slot) && number.intValue() == 0) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String schema = world.getSchema();
        int itemId = number.intValue();
        int userId = player.id();
        if(itemId > 0 && !InventoryOperations.hasItem(schema, userId, itemId, ItemType.fromSlot(slot).getId())) {
            return;
        }

        String username = VerifyPacket.getPacketUsername(data);
        if(!setItem(world, username, slot, itemId, messagingTemplate)) {
            return;
        }

        if(world == GameWorld.OLD && "hand".equals(slot)) {
            PuffleManager.stopWalking(world, userId, username, messagingTemplate);
        }

        if(world == GameWorld.MODERN && "hand".equals(slot) && ModernPuffleManager.isPuffleHandItem(itemId)) {
            ModernPuffleManager.stopWalking(username, messagingTemplate);
        }
    }

    public static boolean setItem(GameWorld world, String username, String slot, int itemId, SimpMessagingTemplate messagingTemplate) {
        if(!PenguinOperations.updateItem(world.getSchema(), username, slot, itemId)) {
            return false;
        }

        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        Player player = room == null ? null : room.getPlayerByUsername(username);
        if(player != null) {
            player.setItem(slot, itemId);
        }

        Map<String, Object> penguin = new HashMap<>();
        penguin.put("username", username);

        Map<String, Object> response = new HashMap<>();
        response.put("penguin", penguin);
        response.put("slot", slot);
        response.put("item_id", itemId);
        messagingTemplate.convertAndSend(world.getTopic("update_clothing"), Optional.of(response));

        return true;
    }
}
