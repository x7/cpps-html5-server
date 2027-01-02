package org.awesome.websocket.packets.spydrills;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.spydrills.DrillPuzzle;
import org.awesome.game.spydrills.SpyDrills;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.START_DRILL, old = true, inServer = true)
public class StartDrillPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        if(!SpyDrills.isPlaying(packet.world(), packet.username())) {
            return;
        }

        DrillPuzzle puzzle = SpyDrills.startDrill(packet.world(), packet.username(), packet.getText("drill"));
        if(puzzle != null) {
            packet.reply("drill_started", Map.of("puzzle", puzzle.toMessage(), "attempt", packet.getNumber("attempt", 0)));
        }
    }
}
