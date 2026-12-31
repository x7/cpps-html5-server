package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class WaterCheck extends Check {
    public WaterCheck() {
        super("Card-Jitsu Water", PacketTypes.WATER_READY, 5);
    }

    @Override
    public boolean watches(PacketTypes type) {
        return type == PacketTypes.WATER_MOVE || super.watches(type);
    }

    @Override
    protected String inspect(Packet packet) {
        String choice = packet.getText("choice");
        if(choice.isEmpty()) {
            return WaterManager.findReadyProblem(packet.world(), packet.username());
        }

        return WaterManager.findMoveProblem(packet.world(), packet.username(), choice, packet.getNumber("value", -1));
    }
}
