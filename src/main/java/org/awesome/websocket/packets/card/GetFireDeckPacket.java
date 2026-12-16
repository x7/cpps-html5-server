package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.ItemType;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_FIRE_DECK, old = true)
public class GetFireDeckPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        CardJitsuManager.getOrGiveCards(packet.schema(), packet.userId());
        if(!InventoryOperations.hasItem(packet.schema(), packet.userId(), CardData.FIRE_DECK, ItemType.AWARD.getId())) {
            CardJitsuManager.giveDeck(packet.schema(), packet.userId(), CardData.FIRE_DECK);
        }
    }
}
