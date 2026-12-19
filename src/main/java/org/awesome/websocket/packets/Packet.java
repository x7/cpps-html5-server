package org.awesome.websocket.packets;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;

import java.util.Map;

public record Packet(PlayerPrincipal player, Map<String, Object> data) {
    public GameWorld world() {
        return player.world();
    }

    public Server server() {
        return world().getServerManager().getPlayerServer(username());
    }

    public String schema() {
        return player.world().getSchema();
    }

    public int userId() {
        return player.id();
    }

    public String username() {
        return player.username();
    }

    public String roomName() {
        String roomName = getText("currentRoom");
        Room room = server().getRoomManager().getRoom(roomName);

        return room == null ? roomName : room.getDisplayName();
    }

    public Map<String, Object> playerInfo() {
        return Map.of("id", userId(), "username", username());
    }

    public PenguinData findPenguin() {
        return PenguinOperations.getPenguinByUsername(schema(), username());
    }

    public boolean isMember() {
        PenguinData penguin = findPenguin();

        return penguin != null && penguin.isMember();
    }

    public Integer getNumber(String key) {
        return data.get(key) instanceof Number number ? number.intValue() : null;
    }

    public int getNumber(String key, int defaultValue) {
        return data.get(key) instanceof Number number ? number.intValue() : defaultValue;
    }

    public String getText(String key) {
        return data.get(key) instanceof String text ? text : "";
    }

    public boolean isTrue(String key) {
        return Boolean.TRUE.equals(data.get(key));
    }

    public void reply(String queue, Object message) {
        Messenger.sendToPlayer(world(), username(), queue, message);
    }
}
