package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.quests.SafetyQuiz;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_ITEM, old = true)
public class BuyItemPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        ItemData item = findItem(packet);
        ErrorKey error = checkPurchase(packet.schema(), penguin, item);
        packet.reply("buy_item", PurchaseHelper.buy(packet, penguin, error, item == null ? null : item.toMap(),
            () -> InventoryOperations.buyItem(packet.schema(), penguin.getId(), item)));
    }

    private ItemData findItem(Packet packet) {
        if(packet.data().get("mascot") instanceof String mascot) {
            ItemData background = InventoryOperations.getItem(packet.schema(), MascotManager.getBackground(packet.world(), mascot));

            return background == null ? null : new ItemData(background.id(), background.name(), background.type(), 0, false);
        }

        Integer itemId = packet.getNumber("item_id");

        return itemId == null ? null : InventoryOperations.getItem(packet.schema(), itemId);
    }

    private ErrorKey checkPurchase(String schema, PenguinData penguin, ItemData item) {
        if(item == null || item.id() == SafetyQuiz.SWEATER) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(InventoryOperations.hasItem(schema, penguin.getId(), item.id(), item.type())) {
            return ErrorKey.ITEM_IN_HOUSE;
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        return penguin.getCoins() < item.cost() ? ErrorKey.NOT_ENOUGH_COINS : null;
    }
}
