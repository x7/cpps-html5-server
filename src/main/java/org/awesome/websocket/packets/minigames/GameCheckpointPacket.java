package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GAME_CHECKPOINT, old = true, inServer = true)
public class GameCheckpointPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        // CheckpointCheck reads it
    }
}
