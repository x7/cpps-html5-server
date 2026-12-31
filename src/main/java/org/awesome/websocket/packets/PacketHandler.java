package org.awesome.websocket.packets;

public interface PacketHandler {
    void handle(Packet packet);

    default void onBlocked(Packet packet) {
    }
}
