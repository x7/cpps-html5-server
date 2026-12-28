package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.epf.EpfAgents;
import org.awesome.game.epf.FieldOps;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_EPF_PHONE, old = true, inServer = true)
public class GetEpfPhonePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getPlayerRoom(packet.username());
        if(room != null && room.getRoomName().equals(getPhoneRoom(packet.world()))) {
            EpfAgents.givePhone(packet.schema(), packet.userId());
        }
    }

    private String getPhoneRoom(GameWorld world) {
        if(world == GameWorld.OLD) {
            return FieldOps.COMMAND_ROOM;
        }

        return "EverydayPhoningFacilityScene";
    }
}
