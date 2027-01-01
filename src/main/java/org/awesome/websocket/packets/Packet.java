package org.awesome.websocket.packets;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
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
        Room room = world().getServerManager().getPlayerRoom(username());

        return room == null ? "" : room.getDisplayName();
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

    public Double getDecimal(String key) {
        return data.get(key) instanceof Number number && Double.isFinite(number.doubleValue()) ? number.doubleValue() : null;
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

    public void sendToRoom(String queue, Object message) {
        Messenger.sendToRoom(world(), world().getServerManager().getPlayerRoom(username()), queue, message);
    }

    public void replyError(ErrorKey error) {
        reply("packet_error", Map.of("packet_type", getText("packet_type"), "success", false, "errorKey", error.getKey()));
    }
}
