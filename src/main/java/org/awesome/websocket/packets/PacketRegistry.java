package org.awesome.websocket.packets;

import io.github.classgraph.ClassGraph;
import io.github.classgraph.ScanResult;
import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.Query;
import org.awesome.game.anticheat.AntiCheatManager;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class PacketRegistry {
    private static final Map<String, PacketHandler> modernHandlers = new HashMap<>();
    private static final Map<String, PacketHandler> oldHandlers = new HashMap<>();

    public static void handlePacket(String packetName, Packet packet) {
        Map<String, PacketHandler> handlers = packet.world() == GameWorld.OLD ? oldHandlers : modernHandlers;
        PacketHandler handler = handlers.get(packetName);
        if(handler == null) {
            Logger.log(LogType.WARN, "PACKET FAILED " + packetName + " is not a " + packet.world() + " packet");
            return;
        }

        if(handler.getClass().getAnnotation(PacketInfo.class).inServer() && packet.server() == null) {
            Logger.log(LogType.WARN, "PACKET FAILED " + packetName + " " + packet.username() + " has not joined a server");
            return;
        }

        runHandler(handler, packetName, packet);
    }

    private static void runHandler(PacketHandler handler, String packetName, Packet packet) {
        Query.forgetFailure();

        try {
            checkAndHandle(handler, packet);
        } catch(RuntimeException error) {
            Logger.error("PACKET FAILED " + packetName + " from " + packet.username(), error);
            packet.replyError(ErrorKey.DEFAULT_ERROR);
            return;
        }

        if(Query.hasFailed()) {
            packet.replyError(ErrorKey.DEFAULT_ERROR);
        }
    }

    private static void checkAndHandle(PacketHandler handler, Packet packet) {
        PacketTypes type = handler.getClass().getAnnotation(PacketInfo.class).packetType();
        if(!AntiCheatManager.allows(type, packet)) {
            handler.onBlocked(packet);
            return;
        }

        handler.handle(packet);
    }

    public static List<String> registerPackets() {
        List<String> problems = new ArrayList<>();
        try(ScanResult scan = new ClassGraph().enableAnnotationInfo().acceptPackages("org.awesome.websocket.packets").scan()) {
            for(Class<?> packetClass : scan.getClassesWithAnnotation(RegisterPacket.class.getName()).loadClasses()) {
                registerPacket(packetClass, problems);
            }
        } catch(ReflectiveOperationException error) {
            throw new IllegalStateException("Failed to register the packets", error);
        }

        Logger.log(LogType.SUCCESS, "Registered " + modernHandlers.size() + " modern and " + oldHandlers.size() + " old packets");

        return problems;
    }

    public static boolean isRegistered(PacketTypes packetType) {
        String packetName = packetType.getPacketName();

        return modernHandlers.containsKey(GameWorld.MODERN.getPacketName(packetName)) || oldHandlers.containsKey(GameWorld.OLD.getPacketName(packetName));
    }

    private static void registerPacket(Class<?> packetClass, List<String> problems) throws ReflectiveOperationException {
        PacketHandler handler = (PacketHandler) packetClass.getDeclaredConstructor().newInstance();
        PacketInfo packetInfo = packetClass.getAnnotation(PacketInfo.class);
        String packetName = packetInfo.packetType().getPacketName();

        if(packetInfo.modern()) {
            addHandler(modernHandlers, GameWorld.MODERN.getPacketName(packetName), handler, problems);
        }

        if(packetInfo.old()) {
            addHandler(oldHandlers, GameWorld.OLD.getPacketName(packetName), handler, problems);
        }
    }

    private static void addHandler(Map<String, PacketHandler> handlers, String packetName, PacketHandler handler, List<String> problems) {
        PacketHandler existingHandler = handlers.putIfAbsent(packetName, handler);
        if(existingHandler != null) {
            problems.add(packetName + " is used by both " + existingHandler.getClass().getSimpleName() + " and " + handler.getClass().getSimpleName());
        }
    }
}
