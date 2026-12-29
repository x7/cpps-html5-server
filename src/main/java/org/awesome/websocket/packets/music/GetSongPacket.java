package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_SONG, old = true)
public class GetSongPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer trackId = packet.getNumber("track_id");
        Map<String, Object> track = trackId == null ? null : MusicTrackOperations.getSong(packet.schema(), trackId);
        if(track != null) {
            packet.reply("song", track);
        }
    }
}
