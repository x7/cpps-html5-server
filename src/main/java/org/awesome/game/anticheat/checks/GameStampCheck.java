package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.minigames.GameSession;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

// stamps that weren't earned are never given, this only tells the moderators
public class GameStampCheck extends FlagOnlyCheck {
    private static final int TRIES_TO_FLAG = 2;

    public GameStampCheck() {
        super("Game stamps", PacketTypes.EARN_STAMP, TRIES_TO_FLAG);
    }

    @Override
    protected boolean blocks() {
        return false;
    }

    @Override
    protected boolean applies(Packet packet) {
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());

        return session != null && MinigameManager.isGameStamp(packet.world(), session, packet.getNumber("stamp_id", 0));
    }

    @Override
    protected String findProblem(Packet packet) {
        int stampId = packet.getNumber("stamp_id", 0);
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());
        String problem = MinigameManager.findStampProblem(packet.world(), packet.username(), session, stampId);

        return problem == null ? null : "game " + session.game() + ", tried stamp " + stampId + " but " + problem;
    }
}
