package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardJitsuProgress;
import org.awesome.game.cardjitsu.NinjaGems;
import org.awesome.game.cardjitsu.fire.FireProgress;
import org.awesome.game.cardjitsu.snow.SnowProgress;
import org.awesome.game.cardjitsu.water.WaterProgress;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_NINJA, old = true)
public class GetNinjaPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String schema = packet.schema();
        int userId = packet.userId();
        int[] ninja = CardOperations.getNinja(schema, userId);
        int[] snowNinja = CardOperations.getSuitNinja(schema, userId, SnowProgress.SUIT);

        Map<String, Object> reply = new HashMap<>(Map.of(
            "cards", packet.isTrue("check") ? CardOperations.getCards(schema, userId) : CardJitsuManager.getOrGiveCards(schema, userId),
            "hasDeck", InventoryOperations.hasItem(schema, userId, CardData.STARTER_DECK, ItemType.AWARD.getId()),
            "hasFireDeck", InventoryOperations.hasItem(schema, userId, CardData.FIRE_DECK, ItemType.AWARD.getId()),
            "hasWaterDeck", InventoryOperations.hasItem(schema, userId, CardData.WATER_DECK, ItemType.AWARD.getId()),
            "rank", ninja[0],
            "progress", CardJitsuProgress.getPercent(ninja[0], ninja[1]),
            "fireRank", FireProgress.PROGRESS.getRank(schema, userId),
            "fireProgress", FireProgress.PROGRESS.getPercent(schema, userId),
            "waterRank", WaterProgress.PROGRESS.getRank(schema, userId),
            "waterProgress", WaterProgress.PROGRESS.getPercent(schema, userId)
        ));
        reply.put("gems", NinjaGems.getGems(schema, userId));
        reply.put("snowRank", snowNinja[0]);
        reply.put("snowProgress", snowNinja[1]);
        reply.put("ownedItems", InventoryOperations.getInventory(schema, userId).stream().map(item -> item.get("id")).toList());
        packet.reply("get_ninja", reply);
    }
}
