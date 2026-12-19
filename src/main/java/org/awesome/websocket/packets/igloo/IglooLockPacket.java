package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.IGLOO_LOCK, old = true, modern = false, inServer = true)
public class IglooLockPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        boolean locked = packet.isTrue("locked");
        IglooOperations.setLocked(packet.schema(), packet.userId(), locked);
        packet.server().getRoomManager().setIglooOpen(packet.username(), !locked);
    }
}
