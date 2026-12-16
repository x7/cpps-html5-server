package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.dto.IglooItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.player.PurchaseHelper;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_IGLOO_ITEM, old = true)
public class BuyIglooItemPacket implements PacketHandler {
    private static final Map<String, ErrorKey> OWNED_ERRORS = Map.of("igloo", ErrorKey.DUPLICATE_IGLOO, "floor", ErrorKey.DUPLICATE_FLOOR);

    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        Integer itemId = packet.getNumber("item_id");
        if(penguin == null || itemId == null || !(packet.data().get("type") instanceof String type)) {
            return;
        }

        IglooItemData item = IglooInventoryOperations.getItem(packet.schema(), type, itemId);
        ErrorKey error = checkPurchase(packet.schema(), penguin, item);
        packet.reply("buy_igloo_item", PurchaseHelper.buy(packet, penguin, error, item == null ? null : item.toMap(),
            () -> IglooInventoryOperations.buyItem(packet.schema(), penguin.getId(), item)));
    }

    private ErrorKey checkPurchase(String schema, PenguinData penguin, IglooItemData item) {
        if(item == null) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(IglooInventoryOperations.getQuantity(schema, penguin.getId(), item) >= item.maxQuantity()) {
            return OWNED_ERRORS.getOrDefault(item.type(), ErrorKey.ITEM_IN_HOUSE);
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        return penguin.getCoins() < item.cost() ? ErrorKey.NOT_ENOUGH_COINS : null;
    }
}
