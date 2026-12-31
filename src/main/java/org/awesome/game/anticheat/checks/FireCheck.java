package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class FireCheck extends Check {
    public FireCheck() {
        super("Card-Jitsu Fire", PacketTypes.FIRE_READY, 5);
    }

    @Override
    public boolean watches(PacketTypes type) {
        return type == PacketTypes.FIRE_MOVE || super.watches(type);
    }

    @Override
    protected String inspect(Packet packet) {
        String choice = packet.getText("choice");
        if(choice.isEmpty()) {
            return FireManager.findReadyProblem(packet.world(), packet.username());
        }

        return FireManager.findMoveProblem(packet.world(), packet.username(), choice, packet.getNumber("value", -1));
    }
}
