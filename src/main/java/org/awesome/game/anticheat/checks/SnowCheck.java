package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class SnowCheck extends Check {
    public SnowCheck() {
        super("Card-Jitsu Snow", PacketTypes.SNOW_READY, 5);
    }

    @Override
    protected String inspect(Packet packet) {
        return SnowManager.findReadyProblem(packet.world(), packet.username());
    }
}
