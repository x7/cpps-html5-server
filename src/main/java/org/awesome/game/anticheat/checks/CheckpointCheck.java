package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.minigames.GameSession;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

public class CheckpointCheck extends Check {
    public CheckpointCheck() {
        super("Game data", PacketTypes.GAME_CHECKPOINT, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());
        if(session == null || session.paid() || !(packet.data().get("earned") instanceof Map<?, ?> earned)) {
            return null;
        }

        String problem = session.track().addCheckpoint(packet.getNumber("played", 0), earned);

        return problem == null ? null : "game " + session.game() + ", " + problem;
    }
}
