package org.awesome.game.anticheat.checks;

import org.awesome.database.Query;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.anticheat.Check;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.mascots.MascotMeetings;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class MascotCheck extends Check {
    public MascotCheck() {
        super("Mascot Gifts", PacketTypes.BUY_ITEM, 1);
    }

    @Override
    protected String inspect(Packet packet) {
        String mascot = packet.getText("mascot");
        if(!MascotManager.isMascot(packet.world(), mascot) || MascotMeetings.hasMet(packet.world(), packet.username(), mascot)) {
            return null;
        }

        // never ban because the database had a hiccup
        return isFriend(packet, mascot) || Query.hasFailed() ? null : "asked for the gift of " + mascot + " without meeting them";
    }

    // only modern can have mascots as friends
    private static boolean isFriend(Packet packet, String mascot) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(packet.schema(), mascot);

        return penguin != null && FriendOperations.isFriend(packet.schema(), packet.userId(), penguin.getId());
    }
}
