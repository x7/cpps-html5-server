package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_TRACKS, old = true)
public class GetTracksPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        sendTracks(packet);
    }

    static void sendTracks(Packet packet) {
        packet.reply("tracks", Map.of("tracks", MusicTrackOperations.getTracks(packet.schema(), packet.userId())));
    }
}
