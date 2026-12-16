package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.websocket.events.IdleTimer;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PLAYER_ACTIVE, old = true)
public class PlayerActivePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        IdleTimer.setActive(packet.world().getUser(packet.username()));
    }
}
