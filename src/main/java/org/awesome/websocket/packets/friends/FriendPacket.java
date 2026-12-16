package org.awesome.websocket.packets.friends;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;

import java.util.Map;

public record FriendPacket(GameWorld world, int userId, String username, PenguinData target) {
    public static FriendPacket fromPacket(Packet packet) {
        PenguinData target = PenguinOperations.getPenguinByUsername(packet.schema(), packet.getText("target"));

        return target == null ? null : new FriendPacket(packet.world(), packet.userId(), packet.username(), target);
    }

    public String schema() {
        return world.getSchema();
    }

    public int targetId() {
        return target.getId();
    }

    public String targetName() {
        return target.getUsername();
    }

    public boolean isSelf() {
        return target.getId() == userId;
    }

    public void reply(String queue, Map<String, Object> message) {
        Messenger.sendToPlayer(world, username, queue, message);
    }

    public void sendToTarget(String queue, Map<String, Object> message) {
        Messenger.sendToPlayer(world, targetName(), queue, message);
    }
}
