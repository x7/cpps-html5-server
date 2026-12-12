package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.IglooItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.awesome.websocket.packets.player.PurchaseHelper;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_IGLOO_ITEM, old = true, modern = true)
public class BuyIglooItemPacket implements PacketHandler {
    private static final String QUEUE = "/queue/buy_igloo_item";
    private static final Map<String, ErrorKey> OWNED_ERRORS = Map.of("igloo", ErrorKey.DUPLICATE_IGLOO, "floor", ErrorKey.DUPLICATE_FLOOR);

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null || !(data.get("item_id") instanceof Number number) || !(data.get("type") instanceof String type)) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String schema = world.getSchema();
        String user = world.getUser(VerifyPacket.getPacketUsername(data));
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, player.username());
        IglooItemData item = IglooInventoryOperations.getItem(schema, type, number.intValue());
        if(penguin == null) {
            return;
        }

        ErrorKey error = checkPurchase(schema, penguin, item);
        if(error != null) {
            send(messagingTemplate, user, createResponse(error, item, penguin.getCoins()));
            return;
        }

        if(!Boolean.TRUE.equals(data.get("confirm"))) {
            send(messagingTemplate, user, createResponse(null, item, penguin.getCoins()));
            return;
        }

        int coins = IglooInventoryOperations.buyItem(schema, penguin.getId(), item);
        if(coins < 0) {
            send(messagingTemplate, user, createResponse(ErrorKey.NOT_ENOUGH_COINS, item, penguin.getCoins()));
            return;
        }

        Map<String, Object> response = createResponse(null, item, coins);
        response.put("bought", true);
        send(messagingTemplate, user, response);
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

        if(penguin.getCoins() < item.cost()) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        return null;
    }

    private Map<String, Object> createResponse(ErrorKey errorKey, IglooItemData item, int coins) {
        return PurchaseHelper.createResponse(errorKey, item == null ? null : item.toResponse(), coins);
    }

    private void send(SimpMessagingTemplate messagingTemplate, String user, Map<String, Object> response) {
        PurchaseHelper.send(messagingTemplate, user, QUEUE, response);
    }
}
