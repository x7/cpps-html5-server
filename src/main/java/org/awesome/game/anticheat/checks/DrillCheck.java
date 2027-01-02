package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.spydrills.SpyDrills;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class DrillCheck extends Check {
    public DrillCheck() {
        super("Spy Drills", PacketTypes.FINISH_DRILL, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        if(!SpyDrills.isPlaying(packet.world(), packet.username())) {
            return null;
        }

        return SpyDrills.findProblem(packet.world(), packet.username(), packet.getText("drill"), packet.data().get("moves"));
    }
}
