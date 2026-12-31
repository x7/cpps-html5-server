package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.items.Pins;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.Room;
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
        ErrorKey error = checkPurchase(packet, penguin, item);
        packet.reply("buy_item", PurchaseHelper.buy(packet, penguin, error, item == null ? null : item.toMap(),
            () -> InventoryOperations.buyItem(packet.schema(), penguin.getId(), item)));
    }

    private ItemData findItem(Packet packet) {
        if(packet.data().get("mascot") instanceof String mascot) {
            ItemData background = InventoryOperations.getItem(packet.schema(), MascotManager.getBackground(packet.world(), mascot));

            return background == null ? null : new ItemData(background.id(), background.name(), background.type(), 0, false);
        }

        Integer itemId = packet.getNumber("item_id");
        ItemData item = itemId == null ? null : InventoryOperations.getItem(packet.schema(), itemId);

        return item != null && isHiddenPin(packet, item) ? item.asFree() : item;
    }

    private boolean isAvailable(Packet packet, ItemData item) {
        if(packet.data().get("mascot") instanceof String mascot) {
            return hasMascotStamp(packet, mascot) && ItemWhitelist.canEarn(packet.schema(), ItemWhitelist.ITEMS, item.id());
        }

        return isHiddenPin(packet, item) || ItemWhitelist.canBuy(packet.schema(), ItemWhitelist.ITEMS, item.id());
    }

    private boolean hasMascotStamp(Packet packet, String mascot) {
        return StampOperations.getStamps(packet.schema(), packet.userId()).contains(MascotManager.getStamp(packet.world(), mascot));
    }

    private boolean isHiddenPin(Packet packet, ItemData item) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());

        return room != null && Pins.isPin(item.id(), item.type()) && PinOperations.isHidden(packet.schema(), room.getRoomName(), item.id());
    }

    private ErrorKey checkPurchase(Packet packet, PenguinData penguin, ItemData item) {
        if(item == null || !isAvailable(packet, item)) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(InventoryOperations.hasItem(packet.schema(), penguin.getId(), item.id(), item.type())) {
            return ErrorKey.ITEM_IN_HOUSE;
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        return penguin.getCoins() < item.cost() ? ErrorKey.NOT_ENOUGH_COINS : null;
    }
}
