package org.awesome.game.anticheat;

import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class AntiCheatManager {
    private static final Map<String, AntiCheat> players = new ConcurrentHashMap<>();

    public static void attach(String user) {
        players.put(user, new AntiCheat());
    }

    public static void detach(String user) {
        players.remove(user);
    }

    public static boolean allows(PacketTypes type, Packet packet) {
        AntiCheat antiCheat = players.get(packet.player().getName());

        return antiCheat == null || antiCheat.allows(type, packet);
    }
}
