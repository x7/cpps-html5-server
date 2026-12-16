package org.awesome.game.world;

import org.awesome.database.Database;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.chat.SafeChat;
import org.awesome.game.stamps.StampManager;

public enum GameWorld {
    MODERN(Database.MODERN, "", StampManager.MODERN, ChatFilter.MODERN, SafeChat.MODERN),
    OLD(Database.OLD, "old/", StampManager.OLD, ChatFilter.OLD, SafeChat.OLD);

    private final String schema;
    private final ServerManager serverManager;
    private final StampManager stampManager;
    private final ChatFilter chatFilter;
    private final SafeChat safeChat;

    GameWorld(String schema, String folder, StampManager stampManager, ChatFilter chatFilter, SafeChat safeChat) {
        this.schema = schema;
        this.serverManager = new ServerManager(this, folder);
        this.stampManager = stampManager;
        this.chatFilter = chatFilter;
        this.safeChat = safeChat;
    }

    public String getSchema() {
        return schema;
    }

    public ServerManager getServerManager() {
        return serverManager;
    }

    public StampManager getStampManager() {
        return stampManager;
    }

    public ChatFilter getChatFilter() {
        return chatFilter;
    }

    public SafeChat getSafeChat() {
        return safeChat;
    }

    public String getTopic(String name) {
        return this == OLD ? "/client/old/" + name : "/client/" + name;
    }

    public String getPacketName(String name) {
        return this == OLD ? "old_" + name : name;
    }

    public String getUser(String username) {
        return this == OLD ? "old:" + username : username;
    }

    public boolean isEmoteAvailable(String emote) {
        if(this == OLD) {
            return emote.matches("^([1-9]|[12]\\d|30)$");
        }

        return EmojiManager.isAvailable(emote);
    }

    public static GameWorld fromName(String name) {
        return "old".equals(name) ? OLD : MODERN;
    }

    public static GameWorld fromUser(String user) {
        return user.startsWith("old:") ? OLD : MODERN;
    }

    public static String getUsername(String user) {
        return user.substring(user.indexOf(':') + 1);
    }
}
