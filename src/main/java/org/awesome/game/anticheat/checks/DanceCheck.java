package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.dance.DanceKeys;
import org.awesome.game.dance.DanceManager;
import org.awesome.game.world.Server;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class DanceCheck extends Check {
    // a perfect run gets about 71000
    private static final int IMPOSSIBLE_SCORE = 100000;

    public DanceCheck() {
        super("Dance Contest", PacketTypes.DANCE_CONTEST, 3);
    }

    @Override
    protected String inspect(Packet packet) {
        return switch(packet.getText("action")) {
            case "score" -> inspectScore(packet.getNumber("score", 0));
            case "keys" -> inspectKeys(packet);
            default -> null;
        };
    }

    // old cached clients still send their score, it doesnt count anymore
    private String inspectScore(int score) {
        return score < IMPOSSIBLE_SCORE ? null : "sent an impossible score of " + score;
    }

    private String inspectKeys(Packet packet) {
        Server server = packet.server();
        if(server == null) {
            return null;
        }

        DanceKeys keys = DanceKeys.read(packet);

        return keys == null ? "sent broken key presses" : DanceManager.getFloor(server).findProblem(packet.username(), keys);
    }
}
