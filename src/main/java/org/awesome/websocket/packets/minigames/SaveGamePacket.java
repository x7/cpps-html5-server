package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.GameSaveOperations;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.minigames.PuffleLaunchRewards;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SAVE_GAME, old = true)
public class SaveGamePacket implements PacketHandler {
    private static final int MAX_SAVE_LENGTH = 10000;

    @Override
    public void handle(Packet packet) {
        Integer gameId = packet.getNumber("game");
        if(gameId == null || !MinigameManager.savesProgress(gameId) || !(packet.data().get("progress") instanceof Map<?, ?> progress)) {
            return;
        }

        if(MinigameManager.getGameId(packet.world(), packet.username()) != gameId) {
            return;
        }

        String save = JsonUtil.toJson(progress);
        if(save.length() > MAX_SAVE_LENGTH) {
            return;
        }

        GameSaveOperations.saveProgress(packet.schema(), packet.userId(), gameId, save);
        PuffleLaunchRewards.giveCannons(packet.schema(), packet.userId(), gameId, progress);
    }
}
