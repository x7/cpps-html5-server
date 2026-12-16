package org.awesome.websocket;

public record RelayMessage(int port, String action, String user, String queue, Object message) {
}
