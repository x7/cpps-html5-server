package org.awesome.game.anticheat.checks;

import org.awesome.database.operations.GameSaveOperations;
import org.awesome.game.anticheat.Check;
import org.awesome.game.minigames.GameSession;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.minigames.PuffleLaunchRewards;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

public class SaveCheck extends Check {
    public SaveCheck() {
        super("Game save", PacketTypes.SAVE_GAME, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());
        if(session == null || session.game() != PuffleLaunchRewards.GAME_ID || !(packet.data().get("progress") instanceof Map<?, ?> progress)) {
            return null;
        }

        Map<?, ?> saved = GameSaveOperations.getProgress(packet.schema(), packet.userId(), session.game());
        int found = PuffleLaunchRewards.countPuffleOs(progress) - PuffleLaunchRewards.countPuffleOs(saved);
        if(found <= 0 || session.track().spend("puffleO", found)) {
            return null;
        }

        return "saved " + found + " puffle O's that weren't found";
    }
}
