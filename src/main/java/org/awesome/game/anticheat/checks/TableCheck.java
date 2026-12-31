package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.tables.TableManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class TableCheck extends Check {
    public TableCheck() {
        super("Table Games", PacketTypes.JOIN_TABLE, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        return TableManager.isPlayingTooFast(packet.world(), packet.username()) ? "finished 15 games in 30 seconds" : null;
    }
}
