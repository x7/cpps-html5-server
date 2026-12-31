package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.stamps.list.StageCrewStamp;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class StageCrewCheck extends FlagOnlyCheck {
    public StageCrewCheck() {
        super("Stage crew stamp", PacketTypes.EARN_STAMP);
    }

    @Override
    protected boolean applies(Packet packet) {
        return packet.world() == GameWorld.OLD && packet.getNumber("stamp_id", 0) == StageCrewStamp.ID;
    }

    @Override
    protected String findProblem(Packet packet) {
        return StageCrewStamp.isEarned(packet.world().getServerManager().getPlayer(packet.username())) ? null : "tried to get it without pressing every switch";
    }
}
