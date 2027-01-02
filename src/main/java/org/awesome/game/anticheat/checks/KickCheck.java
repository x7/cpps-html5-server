package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.hockey.KickRules;
import org.awesome.game.hockey.PuckGame;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class KickCheck extends FlagOnlyCheck {
    public KickCheck() {
        super("Puck kicks", PacketTypes.PUCK_MOVE);
    }

    // PuckMovePacket puts their puck back
    @Override
    protected boolean blocks() {
        return false;
    }

    @Override
    protected String findProblem(Packet packet) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        PuckGame game = room == null ? null : room.getPuckGame(packet.world());

        return game == null ? null : KickRules.findProblem(packet, room, game);
    }
}
