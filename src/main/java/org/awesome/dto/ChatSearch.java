package org.awesome.dto;

public record ChatSearch(String username, String status, String search, String server, String room, Integer before) {
    public ChatSearch {
        username = username == null ? "" : username;
        status = status == null ? "" : status;
        search = search == null ? "" : search.trim();
        server = server == null ? "" : server;
        room = room == null ? "" : room;
        before = before == null ? Integer.MAX_VALUE : before;
    }
}
