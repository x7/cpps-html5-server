package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class CardJitsuCheck extends FlagOnlyCheck {
    public CardJitsuCheck() {
        super("Card-Jitsu", PacketTypes.CARD_MOVE, 1);
    }

    @Override
    protected String findProblem(Packet packet) {
        return CardJitsuManager.findProblem(packet.world(), packet.username(), packet.getText("instr"));
    }
}
