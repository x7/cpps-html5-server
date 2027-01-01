package org.awesome.game.anticheat.checks;

import org.awesome.database.Query;
import org.awesome.game.anticheat.Check;
import org.awesome.game.missions.PsaMissions;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class MissionItemCheck extends Check {
    public MissionItemCheck() {
        super("Mission Medals", PacketTypes.BUY_ITEM, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        int itemId = packet.getNumber("item_id", 0);
        if(!PsaMissions.isReward(itemId) || PsaMissions.hasEarned(packet.world(), packet.username(), packet.userId(), itemId)) {
            return null;
        }

        // never ban because the database had a hiccup
        return Query.hasFailed() ? null : "asked for mission reward " + itemId + " without finishing the mission";
    }
}
