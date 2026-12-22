package org.awesome.dto;

import org.awesome.util.StringHelper;

public record ChatSearch(String username, String status, String search, String server, String room, Integer before) {
    public ChatSearch {
        username = username == null ? "" : username;
        status = status == null ? "" : status;
        search = search == null ? "" : search.trim();
        server = server == null ? "" : server;
        room = room == null ? "" : room;
        before = before == null ? Integer.MAX_VALUE : before;
    }

    public boolean matches(ChatMessage message) {
        return (username.isEmpty() || message.isSaidBy(username))
            && (server.isEmpty() || server.equals(message.server()))
            && (room.isEmpty() || room.equals(message.room()))
            && matchesStatus(message)
            && StringHelper.containsAny(search, message.message(), message.username(), message.room(), message.server());
    }

    private boolean matchesStatus(ChatMessage message) {
        return status.isEmpty() || status.equals(message.status()) || (status.equals("flagged") && message.isFlagged());
    }
}
