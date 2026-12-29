package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_SHARED_TRACKS)
public class GetSharedTracksPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        sendSharedTracks(packet);
    }

    static void sendSharedTracks(Packet packet) {
        packet.reply("shared_tracks", Map.of("tracks", MusicTrackOperations.getSharedTracks(packet.schema(), packet.userId())));
    }
}
