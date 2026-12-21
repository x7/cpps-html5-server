package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PSA_REWARD, old = true)
public class PsaRewardPacket implements PacketHandler {
    private static final int MISSION_MEDALS = 30;
    private static final int EXTRA_TASK_MEDALS = 45;

    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        int medals = packet.isTrue("extra") ? EXTRA_TASK_MEDALS : MISSION_MEDALS;
        PenguinOperations.addEpfMedals(packet.schema(), penguin.getId(), medals);
    }
}
