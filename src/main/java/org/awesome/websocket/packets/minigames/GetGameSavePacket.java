package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.GameSaveOperations;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.minigames.PuffleLaunchRewards;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_GAME_SAVE, old = true)
public class GetGameSavePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer gameId = packet.getNumber("game");
        if(gameId == null || !MinigameManager.savesProgress(gameId)) {
            return;
        }

        Map<?, ?> progress = GameSaveOperations.getProgress(packet.schema(), packet.userId(), gameId);
        PuffleLaunchRewards.giveCannons(packet.schema(), packet.userId(), gameId, progress);
        packet.reply("game_save", Map.of("game", gameId, "progress", progress));
    }
}
