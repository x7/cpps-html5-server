package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.missions.PsaMissions;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class MissionCheck extends Check {
    public MissionCheck() {
        super("PSA Missions", PacketTypes.PSA_REWARD, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        return PsaMissions.findProblem(packet.world(), packet.username(), packet.getNumber("mission", 0), packet.isTrue("extra"));
    }
}
