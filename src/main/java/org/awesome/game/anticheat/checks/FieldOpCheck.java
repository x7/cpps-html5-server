package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.epf.FieldOps;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class FieldOpCheck extends FlagOnlyCheck {
    public FieldOpCheck() {
        super("Field Ops", PacketTypes.SET_FIELD_OP_STATUS, 1);
    }

    @Override
    protected boolean applies(Packet packet) {
        return packet.getText("action").equals("finish") && FieldOps.isInProgress(packet.world(), packet.userId());
    }

    @Override
    protected String findProblem(Packet packet) {
        return FieldOps.findProblem(packet.world(), packet.username());
    }
}
