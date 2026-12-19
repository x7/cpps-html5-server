package org.awesome.websocket.packets.quests;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SAFETY_QUIZ)
public class SafetyQuizPacket implements PacketHandler {
    private static final int SAFETY_SWEATER = 24042;
    private static final int BODY = 4;

    @Override
    public void handle(Packet packet) {
        if(packet.isTrue("collect")) {
            InventoryOperations.addItem(packet.schema(), packet.userId(), SAFETY_SWEATER, BODY);
        }

        boolean collected = InventoryOperations.hasItem(packet.schema(), packet.userId(), SAFETY_SWEATER, BODY);
        packet.reply("safety_quiz", Map.of("collected", collected));
    }
}
