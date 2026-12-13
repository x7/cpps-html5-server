package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_ITEM, old = true)
public class BuyItemPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        String schema = world.getSchema();
        String roomUsername = world.getUser(VerifyPacket.getPacketUsername(data));
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, player.username());
        ItemData item = getItem(world, data);
        if(penguin == null) {
            return;
        }

        ErrorKey error = checkPurchase(schema, penguin, item);
        if(error != null) {
            send(messagingTemplate, roomUsername, createResponse(error, item, penguin.getCoins()));
            return;
        }

        if(!Boolean.TRUE.equals(data.get("confirm"))) {
            send(messagingTemplate, roomUsername, createResponse(null, item, penguin.getCoins()));
            return;
        }

        int coins = InventoryOperations.buyItem(schema, penguin.getId(), item);
        if(coins < 0) {
            send(messagingTemplate, roomUsername, createResponse(ErrorKey.NOT_ENOUGH_COINS, item, penguin.getCoins()));
            return;
        }

        Map<String, Object> response = createResponse(null, item, coins);
        response.put("bought", true);
        send(messagingTemplate, roomUsername, response);
    }

    private ItemData getItem(GameWorld world, Map<String, Object> data) {
        if(world == GameWorld.OLD && data.get("mascot") instanceof String mascot) {
            ItemData background = InventoryOperations.getItem(world.getSchema(), MascotManager.getBackground(mascot));
            if(background == null) {
                return null;
            }

            return new ItemData(background.id(), background.name(), background.type(), 0, false);
        }

        if(!(data.get("item_id") instanceof Number number)) {
            return null;
        }

        return InventoryOperations.getItem(world.getSchema(), number.intValue());
    }

    private ErrorKey checkPurchase(String schema, PenguinData penguin, ItemData item) {
        if(item == null) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(InventoryOperations.hasItem(schema, penguin.getId(), item.id(), item.type())) {
            return ErrorKey.ITEM_IN_HOUSE;
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        if(penguin.getCoins() < item.cost()) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        return null;
    }

    private Map<String, Object> createResponse(ErrorKey errorKey, ItemData item, int coins) {
        Map<String, Object> details = item == null ? null : Map.of("id", item.id(), "name", item.name(), "type", item.type(), "cost", item.cost());

        return PurchaseHelper.createResponse(errorKey, details, coins);
    }

    private void send(SimpMessagingTemplate messagingTemplate, String username, Map<String, Object> response) {
        PurchaseHelper.send(messagingTemplate, username, "/queue/buy_item", response);
    }
}
