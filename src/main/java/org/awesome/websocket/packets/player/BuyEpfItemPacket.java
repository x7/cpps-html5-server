package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.epf.EpfAgents;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_EPF_ITEM, old = true)
public class BuyEpfItemPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        String schema = packet.schema();
        Integer itemId = packet.getNumber("item_id");
        ItemData item = itemId == null || !EpfAgents.isGear(packet.world(), itemId) ? null : InventoryOperations.getItem(schema, itemId);
        int medals = PenguinOperations.getEpfMedals(schema, penguin.getId());
        ErrorKey error = checkPurchase(schema, penguin, item, medals);
        boolean bought = error == null && packet.isTrue("confirm");
        if(bought) {
            int left = InventoryOperations.buyEpfItem(schema, penguin.getId(), item);
            bought = left >= 0;
            error = bought ? null : ErrorKey.NOT_ENOUGH_MEDALS;
            medals = bought ? left : medals;
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", error == null);
        response.put("bought", bought);
        response.put("medals", medals);
        if(error != null) {
            response.put("errorKey", error.getKey());
        }

        if(item != null) {
            response.put("item", item.toMap());
        }

        packet.reply("buy_epf_item", response);
    }

    private ErrorKey checkPurchase(String schema, PenguinData penguin, ItemData item, int medals) {
        if(item == null || !ItemWhitelist.canEarn(schema, ItemWhitelist.ITEMS, item.id()) || !EpfAgents.isAgent(schema, penguin.getId())) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(InventoryOperations.hasItem(schema, penguin.getId(), item.id(), item.type())) {
            return ErrorKey.ITEM_IN_HOUSE;
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        return medals < item.cost() ? ErrorKey.NOT_ENOUGH_MEDALS : null;
    }
}
