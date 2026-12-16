package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardJitsuProgress;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_NINJA, old = true)
public class GetNinjaPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String schema = packet.schema();
        int userId = packet.userId();
        int[] ninja = CardOperations.getNinja(schema, userId);

        packet.reply("get_ninja", Map.of(
            "cards", packet.isTrue("check") ? CardOperations.getCards(schema, userId) : CardJitsuManager.getOrGiveCards(schema, userId),
            "hasDeck", InventoryOperations.hasItem(schema, userId, CardData.STARTER_DECK, ItemType.AWARD.getId()),
            "rank", ninja[0],
            "progress", CardJitsuProgress.getPercent(ninja[0], ninja[1])
        ));
    }
}
