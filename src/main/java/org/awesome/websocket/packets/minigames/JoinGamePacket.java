package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_GAME, old = true, inServer = true)
public class JoinGamePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer gameId = packet.getNumber("game");
        if(gameId != null) {
            MinigameManager.joinGame(packet.server(), packet.username(), gameId);
        }
    }
}
