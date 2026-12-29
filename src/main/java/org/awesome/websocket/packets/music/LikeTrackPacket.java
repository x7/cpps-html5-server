package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.game.music.DanceClubPlaylist;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LIKE_TRACK)
public class LikeTrackPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer trackId = packet.getNumber("track_id");
        if(trackId != null) {
            MusicTrackOperations.likeTrack(packet.schema(), packet.userId(), trackId);
            DanceClubPlaylist.get(packet.server()).refresh();
        }

        GetSharedTracksPacket.sendSharedTracks(packet);
    }
}
