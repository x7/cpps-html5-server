package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_WATER_DECK, old = true)
public class GetWaterDeckPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        CardJitsuManager.giveBoosterDeck(packet.schema(), packet.userId(), CardData.WATER_DECK);
    }
}
