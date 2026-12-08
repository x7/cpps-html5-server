package org.awesome.game.world;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.Database;

import java.util.Map;

public enum GameWorld {
    MODERN(Database.MODERN, "", ServerManager.MODERN, RoomManager.MODERN),
    OLD(Database.OLD, "old", ServerManager.OLD, RoomManager.OLD);

    private final String schema;
    private final String prefix;
    private final ServerManager serverManager;
    private final RoomManager roomManager;

    GameWorld(String schema, String prefix, ServerManager serverManager, RoomManager roomManager) {
        this.schema = schema;
        this.prefix = prefix;
        this.serverManager = serverManager;
        this.roomManager = roomManager;
    }

    public String getSchema() {
        return schema;
    }

    public ServerManager getServerManager() {
        return serverManager;
    }

    public RoomManager getRoomManager() {
        return roomManager;
    }

    public String getTopic(String name) {
        if(prefix.isEmpty()) {
            return "/client/" + name;
        }

        return "/client/" + prefix + "/" + name;
    }

    public String getPacketName(String name) {
        if(prefix.isEmpty()) {
            return name;
        }

        return prefix + "_" + name;
    }

    public String getUser(String username) {
        if(prefix.isEmpty()) {
            return username;
        }

        return prefix + ":" + username;
    }

    public boolean isEmoteAvailable(String emote) {
        if(this == OLD) {
            return emote.matches("^([1-9]|[12]\\d|30)$");
        }

        JsonNode emoji = EmojiManager.getEmoji(emote);

        return emoji != null && emoji.get("available").asBoolean();
    }

    public static GameWorld fromPacket(Map<String, Object> packet) {
        Object world = packet.get("world");
        if(world instanceof GameWorld gameWorld) {
            return gameWorld;
        }

        return MODERN;
    }

    public static GameWorld fromName(String name) {
        for(GameWorld world : values()) {
            if(!world.prefix.isEmpty() && world.prefix.equals(name)) {
                return world;
            }
        }

        return MODERN;
    }

    public static GameWorld fromUser(String user) {
        int idx = user.indexOf(':');
        if(idx < 0) {
            return MODERN;
        }

        return fromName(user.substring(0, idx));
    }

    public static String getUsername(String user) {
        return user.substring(user.indexOf(':') + 1);
    }
}
