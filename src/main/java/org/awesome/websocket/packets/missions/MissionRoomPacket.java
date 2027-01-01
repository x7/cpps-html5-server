package org.awesome.websocket.packets.missions;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.missions.PsaMissions;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.MISSION_ROOM, old = true, inServer = true)
public class MissionRoomPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PsaMissions.visitRoom(packet.world(), packet.username(), packet.getNumber("mission", 0), packet.getText("room"));
    }
}
