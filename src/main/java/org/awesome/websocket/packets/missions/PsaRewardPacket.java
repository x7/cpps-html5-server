package org.awesome.websocket.packets.missions;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.epf.EpfAgents;
import org.awesome.game.missions.PsaMissions;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PSA_REWARD, old = true, inServer = true)
public class PsaRewardPacket implements PacketHandler {
    private static final int MISSION_MEDALS = 30;
    private static final int EXTRA_TASK_MEDALS = 45;

    // MissionCheck makes sure they played it
    @Override
    public void handle(Packet packet) {
        boolean extraTask = packet.isTrue("extra");
        EpfAgents.addMedals(packet.world(), packet.username(), packet.userId(), extraTask ? EXTRA_TASK_MEDALS : MISSION_MEDALS);
        PsaMissions.finish(packet.world(), packet.username(), packet.getNumber("mission", 0), extraTask);
    }
}
