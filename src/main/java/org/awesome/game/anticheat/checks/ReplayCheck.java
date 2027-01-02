package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.minigames.GameSession;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

// the score is never paid higher than what the replay got, this only tells the moderators
public class ReplayCheck extends FlagOnlyCheck {
    public ReplayCheck() {
        super("Replay", PacketTypes.GAME_OVER, 1);
    }

    @Override
    public boolean watches(PacketTypes type) {
        return type == PacketTypes.GAME_CHECKPOINT || super.watches(type);
    }

    @Override
    protected boolean blocks() {
        return false;
    }

    @Override
    protected boolean applies(Packet packet) {
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());

        return session != null && !session.paid() && session.replay() != null;
    }

    @Override
    protected String findProblem(Packet packet) {
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());
        if(packet.data().get("moves") instanceof Iterable<?> moves) {
            String problem = session.replay().play(moves);

            return problem == null ? null : "game " + session.game() + ", " + problem;
        }

        int score = packet.getNumber("score", 0);
        int played = session.replay().getScore();

        return score > played ? "game " + session.game() + ", claimed " + score + " points but played for " + played : null;
    }
}
