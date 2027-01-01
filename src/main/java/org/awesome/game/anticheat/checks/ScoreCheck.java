package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.minigames.GameSession;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class ScoreCheck extends Check {
    public ScoreCheck() {
        super("Score", PacketTypes.GAME_OVER, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        GameSession session = MinigameManager.getSession(packet.world(), packet.username());
        if(session == null || session.paid() || MinigameManager.paysByTime(session) || !session.track().isTracked()) {
            return null;
        }

        int score = packet.getNumber("score", 0);
        int maxScore = session.track().getMaxScore();
        if(score > maxScore) {
            return "game " + session.game() + ", claimed " + score + " points but earned " + maxScore;
        }

        int coins = MinigameManager.getCoins(session, score);
        if(coins > MinigameManager.getMaxCoins(session)) {
            return "game " + session.game() + ", " + coins + " coins in " + session.getSeconds() + " seconds";
        }

        return null;
    }
}
