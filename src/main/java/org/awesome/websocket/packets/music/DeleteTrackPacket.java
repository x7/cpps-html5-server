package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.game.music.DanceClubPlaylist;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.igloo.IglooUpdatePacket;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.DELETE_TRACK, old = true)
public class DeleteTrackPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer trackId = packet.getNumber("track_id");
        if(trackId != null && MusicTrackOperations.deleteTrack(packet.schema(), packet.userId(), trackId)) {
            IglooUpdatePacket.sendIgloo(packet);
            refreshPlaylist(packet);
        }

        GetTracksPacket.sendTracks(packet);
    }

    private void refreshPlaylist(Packet packet) {
        if(packet.world() == GameWorld.MODERN) {
            DanceClubPlaylist.get(packet.server()).refresh();
        }
    }
}
