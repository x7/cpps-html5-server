package org.awesome.websocket;

import org.awesome.database.Database;
import org.awesome.database.Query;
import org.awesome.database.cache.LogCaches;
import org.awesome.dto.OnlinePlayer;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PortHelper;
import org.awesome.websocket.events.Connect;
import org.postgresql.PGConnection;
import org.postgresql.PGNotification;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Map;

public class ServerRelay {
    private static final String CHANNEL = "cpps_servers";
    private static final int MAX_BYTES = 7999;
    private static final int RETRY_MS = 5000;

    private static final String SEND = "send";
    private static final String MODERATE = "moderate";
    private static final String DISCONNECT = "disconnect";
    private static final String RELOAD_LOGS = "reload_logs";
    private static final int EVERY_SERVER = 0;

    public static void start() {
        Thread.ofPlatform().daemon().name("server-relay").start(ServerRelay::listen);
    }

    public static void sendToPlayer(GameWorld world, OnlinePlayer player, String queue, Object message) {
        publish(new RelayMessage(player.port(), SEND, world.getUser(player.username()), queue, message));
    }

    public static void moderate(GameWorld world, OnlinePlayer player, Object message) {
        publish(new RelayMessage(player.port(), MODERATE, world.getUser(player.username()), "", message));
    }

    public static void disconnect(GameWorld world, OnlinePlayer player, ErrorKey reason) {
        publish(new RelayMessage(player.port(), DISCONNECT, world.getUser(player.username()), "", reason));
    }

    public static void reloadLogs(GameWorld world, String username) {
        publish(new RelayMessage(EVERY_SERVER, RELOAD_LOGS, world.getUser(username), "", Map.of()));
    }

    private static void publish(RelayMessage relayMessage) {
        String json = JsonUtil.toJson(relayMessage);
        if(json.getBytes(StandardCharsets.UTF_8).length > MAX_BYTES) {
            Logger.log(LogType.WARN, "The message " + relayMessage.queue() + " for " + relayMessage.user() + " is too long to send to port " + relayMessage.port());
            return;
        }

        Query.getAll(Database.MODERN, "SELECT pg_notify(?, ?)", row -> true, CHANNEL, json);
    }

    private static void listen() {
        while(!Thread.currentThread().isInterrupted()) {
            try(Connection connection = Database.openConnection(Database.MODERN); Statement statement = connection.createStatement()) {
                statement.execute("LISTEN " + CHANNEL);
                readMessages(connection.unwrap(PGConnection.class));
            } catch(SQLException error) {
                Logger.error("Lost the connection to the other servers, trying again", error);
                waitBeforeRetry();
            }
        }
    }

    private static void readMessages(PGConnection connection) throws SQLException {
        while(true) {
            for(PGNotification notification : connection.getNotifications(0)) {
                receive(notification.getParameter());
            }
        }
    }

    private static void waitBeforeRetry() {
        try {
            Thread.sleep(RETRY_MS);
        } catch(InterruptedException error) {
            Thread.currentThread().interrupt();
        }
    }

    private static void receive(String json) {
        try {
            RelayMessage relayMessage = JsonUtil.objectMapper.readValue(json, RelayMessage.class);
            if(relayMessage.port() == PortHelper.getPort() || relayMessage.port() == EVERY_SERVER) {
                handle(relayMessage);
            }
        } catch(IOException | RuntimeException error) {
            Logger.error("Failed to handle a message from another server", error);
        }
    }

    private static void handle(RelayMessage relayMessage) {
        GameWorld world = GameWorld.fromUser(relayMessage.user());
        String username = GameWorld.getUsername(relayMessage.user());

        switch(relayMessage.action()) {
            case SEND -> Messenger.sendToConnectedPlayer(world, username, relayMessage.queue(), relayMessage.message());
            case MODERATE -> ModerationManager.sendAndDisconnect(world, username, relayMessage.message());
            case DISCONNECT -> Connect.disconnect(relayMessage.user(), ErrorKey.valueOf(relayMessage.message().toString()));
            case RELOAD_LOGS -> LogCaches.clear(world.getSchema());
            default -> Logger.log(LogType.WARN, "Unknown message from another server: " + relayMessage.action());
        }
    }
}
