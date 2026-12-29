package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.music.DanceClubPlaylist;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_DANCE_CLUB_PLAYLIST)
public class GetDanceClubPlaylistPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        DanceClubPlaylist.get(packet.server()).join(packet.username());
    }
}
