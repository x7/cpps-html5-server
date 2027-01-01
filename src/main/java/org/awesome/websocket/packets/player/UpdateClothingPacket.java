package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.ItemType;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_CLOTHING, old = true)
public class UpdateClothingPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String slot = packet.getText("slot");
        int itemId = packet.getNumber("item_id", -1);
        ErrorKey error = checkItem(packet, slot, itemId);
        if(error != null) {
            packet.replyError(error);
            return;
        }

        if(!setItem(packet.world(), packet.username(), slot, itemId) || !slot.equals("hand")) {
            return;
        }

        if(packet.world() == GameWorld.OLD) {
            PuffleManager.stopWalking(packet);
            return;
        }

        if(ModernPuffleManager.isPuffleHandItem(itemId)) {
            ModernPuffleManager.stopWalking(packet.findPenguin());
        }
    }

    private ErrorKey checkItem(Packet packet, String slot, int itemId) {
        if(!PenguinData.isWearSlot(slot) || itemId < 0 || (itemId == 0 && PenguinData.COLOR_SLOT.equals(slot))) {
            return ErrorKey.DEFAULT_ERROR;
        }

        if(itemId == 0) {
            return null;
        }

        if(!InventoryOperations.hasItem(packet.schema(), packet.userId(), itemId, ItemType.fromSlot(slot).getId())) {
            return ErrorKey.DEFAULT_ERROR;
        }

        ItemData item = InventoryOperations.getItem(packet.schema(), itemId);
        if(item != null && item.member() && !packet.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        return null;
    }

    public static boolean setItem(GameWorld world, String username, String slot, int itemId) {
        if(!PenguinOperations.updateItem(world.getSchema(), username, slot, itemId)) {
            return false;
        }

        Player player = world.getServerManager().getPlayer(username);
        if(player != null) {
            player.setItem(slot, itemId);
        }

        if(world.getServerManager().getPlayerServer(username) != null) {
            sendItem(world, username, Map.of("penguin", Map.of("username", username), "slot", slot, "item_id", itemId));
            world.getStampManager().onClothing(world, username);
        }

        return true;
    }

    private static void sendItem(GameWorld world, String username, Map<String, Object> message) {
        Room room = world.getServerManager().getPlayerRoom(username);
        if(room == null) {
            Messenger.sendToPlayer(world, username, "update_clothing", message);
            return;
        }

        Messenger.sendToRoom(world, room, "update_clothing", message);
    }
}
