package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.Check;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

public class SledCheck extends Check {
    public SledCheck() {
        super("Sled Racing", PacketTypes.SLED_MOVE, 3);
    }

    @Override
    public boolean watches(PacketTypes type) {
        return type == PacketTypes.GAME_OVER || super.watches(type);
    }

    @Override
    protected String inspect(Packet packet) {
        GameWorld world = packet.world();
        String username = packet.username();
        if(packet.data().containsKey("code")) {
            return WaddleManager.playSledMove(world, username, packet.data().get("code"), packet.getDecimal("y"), packet.getDecimal("time"));
        }

        return MinigameManager.getSession(world, username) == null ? WaddleManager.finishSled(world, username) : null;
    }
}
