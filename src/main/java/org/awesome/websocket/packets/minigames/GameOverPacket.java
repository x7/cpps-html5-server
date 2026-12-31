package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GAME_OVER, old = true)
public class GameOverPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer score = packet.getNumber("score");
        if(score != null) {
            MinigameManager.gameOver(packet.world(), packet.username(), score);
        }
    }

    @Override
    public void onBlocked(Packet packet) {
        MinigameManager.gameOver(packet.world(), packet.username(), MinigameManager.NO_SCORE);
    }
}
