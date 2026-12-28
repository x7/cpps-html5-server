package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.ItemType;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;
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
        if(!canWear(packet, slot, itemId) || !setItem(packet.world(), packet.username(), slot, itemId) || !slot.equals("hand")) {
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

    private boolean canWear(Packet packet, String slot, int itemId) {
        if(!PenguinData.isWearSlot(slot) || itemId < 0) {
            return false;
        }

        if(itemId == 0) {
            return !PenguinData.COLOR_SLOT.equals(slot);
        }

        if(!InventoryOperations.hasItem(packet.schema(), packet.userId(), itemId, ItemType.fromSlot(slot).getId())) {
            return false;
        }

        ItemData item = InventoryOperations.getItem(packet.schema(), itemId);
        PenguinData penguin = packet.findPenguin();

        return item == null || !item.member() || (penguin != null && penguin.isMember());
    }

    public static boolean setItem(GameWorld world, String username, String slot, int itemId) {
        if(!PenguinOperations.updateItem(world.getSchema(), username, slot, itemId)) {
            return false;
        }

        Player player = world.getServerManager().getPlayer(username);
        if(player != null) {
            player.setItem(slot, itemId);
        }

        Server server = world.getServerManager().getPlayerServer(username);
        if(server != null) {
            Messenger.sendToServer(server, "update_clothing", Map.of("penguin", Map.of("username", username), "slot", slot, "item_id", itemId));
            world.getStampManager().onClothing(world, username);
        }

        return true;
    }
}
