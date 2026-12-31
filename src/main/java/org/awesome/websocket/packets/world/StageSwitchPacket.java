package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.stamps.list.StageCrewStamp;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.STAGE_SWITCH, old = true, modern = false, inServer = true)
public class StageSwitchPacket implements PacketHandler {
    private static final String STAGE = "StageScene";

    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getPlayerRoom(packet.username());
        int number = packet.getNumber("switch", -1);
        if(room == null || !room.getRoomName().equals(STAGE) || number < 0 || number >= StageCrewStamp.SWITCHES) {
            return;
        }

        room.getPlayer(packet.username()).getPressedSwitches().add(number);
    }
}
