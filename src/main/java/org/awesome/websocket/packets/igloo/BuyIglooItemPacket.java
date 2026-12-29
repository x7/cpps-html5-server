package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.IglooOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.IglooItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.player.PurchaseHelper;

import java.util.Map;
import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_IGLOO_ITEM, old = true)
public class BuyIglooItemPacket implements PacketHandler {
    private static final String FLOOR = "floor";
    private static final Map<String, ErrorKey> OWNED_ERRORS = Map.of("igloo", ErrorKey.DUPLICATE_IGLOO, FLOOR, ErrorKey.DUPLICATE_FLOOR);
    private static final Map<GameWorld, Set<String>> MEMBER_TYPES = Map.of(
        GameWorld.OLD, Set.of("furniture", "igloo", FLOOR),
        GameWorld.MODERN, Set.of("igloo", FLOOR, "location")
    );

    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        Integer itemId = packet.getNumber("item_id");
        if(penguin == null || itemId == null || !(packet.data().get("type") instanceof String type)) {
            return;
        }

        IglooItemData item = IglooInventoryOperations.getItem(packet.schema(), type, itemId);
        ErrorKey error = checkPurchase(packet, penguin, item);
        Map<String, Object> reply = PurchaseHelper.buy(packet, penguin, error, item == null ? null : item.toMap(),
            () -> purchase(packet, penguin, item));
        packet.reply("buy_igloo_item", reply);
        if(Boolean.TRUE.equals(reply.get("bought")) && isOldFloor(packet, item)) {
            IglooOperations.setFlooring(packet.schema(), penguin.getId(), item.id());
            IglooUpdatePacket.sendIgloo(packet);
        }
    }

    private int purchase(Packet packet, PenguinData penguin, IglooItemData item) {
        if(isOldFloor(packet, item)) {
            return PenguinOperations.spendCoins(packet.schema(), penguin.getId(), item.cost());
        }

        return IglooInventoryOperations.buyItem(packet.schema(), penguin.getId(), item);
    }

    private boolean isOwned(Packet packet, PenguinData penguin, IglooItemData item) {
        if(isOldFloor(packet, item)) {
            Object current = IglooOperations.getIgloo(packet.schema(), penguin.getUsername()).get(IglooOperations.FLOORING);

            return Integer.valueOf(item.id()).equals(current);
        }

        return IglooInventoryOperations.getQuantity(packet.schema(), penguin.getId(), item) >= item.maxQuantity();
    }

    private boolean isOldFloor(Packet packet, IglooItemData item) {
        return packet.world() == GameWorld.OLD && FLOOR.equals(item.type());
    }

    private ErrorKey checkPurchase(Packet packet, PenguinData penguin, IglooItemData item) {
        if(item == null || !ItemWhitelist.canBuy(packet.schema(), item.type(), item.id())) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(isOwned(packet, penguin, item)) {
            return OWNED_ERRORS.getOrDefault(item.type(), ErrorKey.ITEM_IN_HOUSE);
        }

        boolean memberOnly = item.member() || MEMBER_TYPES.get(packet.world()).contains(item.type());
        if(memberOnly && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        return penguin.getCoins() < item.cost() ? ErrorKey.NOT_ENOUGH_COINS : null;
    }
}
