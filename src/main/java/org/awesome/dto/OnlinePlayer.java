package org.awesome.dto;

import org.awesome.util.PortHelper;

public record OnlinePlayer(String username, int port, String serverId, String location, String roomName) {
    public boolean isConnectedHere() {
        return port == PortHelper.getPort();
    }
}
