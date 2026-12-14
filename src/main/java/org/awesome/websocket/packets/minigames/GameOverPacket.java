package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.waddle.WaddlePacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GAME_OVER, old = true)
public class GameOverPacket extends WaddlePacket {
    @Override
    protected void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        if(!(data.get("score") instanceof Number score)) {
            return;
        }

        MinigameManager.gameOver(world, username, score.intValue(), messagingTemplate);
    }
}
