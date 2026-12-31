package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.puffles.modern.HotelStations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class HotelTaskCheck extends FlagOnlyCheck {
    public HotelTaskCheck() {
        super("Rainbow puffle quest", PacketTypes.RAINBOW_PUFFLE_QUEST);
    }

    @Override
    protected boolean applies(Packet packet) {
        return packet.getText("action").equals("task_complete");
    }

    @Override
    protected String findProblem(Packet packet) {
        int task = packet.getNumber("task", -1);

        return HotelStations.isAtTask(packet.username(), task) ? null : "tried to finish task " + (task + 1) + " without being at its station";
    }
}
