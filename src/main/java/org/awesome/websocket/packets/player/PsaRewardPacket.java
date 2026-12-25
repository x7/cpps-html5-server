package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.stamps.StampManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PSA_REWARD, old = true)
public class PsaRewardPacket implements PacketHandler {
    private static final int MISSION_MEDALS = 30;
    private static final int EXTRA_TASK_MEDALS = 45;
    private static final int MISSIONS = 11;
    private static final int FIRST_MISSION_STAMP = 159;

    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        boolean extraTask = packet.isTrue("extra");
        PenguinOperations.addEpfMedals(packet.schema(), penguin.getId(), extraTask ? EXTRA_TASK_MEDALS : MISSION_MEDALS);
        giveStamps(packet, packet.getNumber("mission", 0), extraTask);
    }

    private static void giveStamps(Packet packet, int mission, boolean extraTask) {
        if(mission < 1 || mission > MISSIONS) {
            return;
        }

        StampManager stamps = packet.world().getStampManager();
        int medalStamp = FIRST_MISSION_STAMP + (mission - 1) * 2;
        stamps.giveStamp(packet.world(), packet.username(), medalStamp);
        if(extraTask) {
            stamps.giveStamp(packet.world(), packet.username(), medalStamp + 1);
        }
    }
}
