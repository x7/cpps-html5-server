package org.awesome.preflight;

import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.PacketRegistry;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;

public class PacketCheck {
    public static boolean checkPackets() {
        List<String> problems = PacketRegistry.registerPackets();
        for(PacketTypes packetType : PacketTypes.values()) {
            if(!PacketRegistry.isRegistered(packetType)) {
                problems.add(packetType + " has no packet class");
            }
        }

        problems.forEach(problem -> Logger.log(LogType.ERROR, "Packet problem: " + problem));

        return problems.isEmpty();
    }
}
