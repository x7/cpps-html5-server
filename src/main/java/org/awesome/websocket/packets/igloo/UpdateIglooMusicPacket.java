package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO_MUSIC, old = true, modern = false)
public class UpdateIglooMusicPacket extends IglooUpdatePacket {
    private static final Set<Integer> MUSIC = Set.of(0, 24, 32, 35, 38, 42, 120, 233, 235, 236, 256, 259, 263, 286, 305);

    @Override
    protected boolean update(Packet packet) {
        Integer musicId = packet.getNumber("music_id");
        if(musicId == null || !MUSIC.contains(musicId)) {
            return false;
        }

        IglooOperations.setMusic(packet.schema(), packet.userId(), musicId);

        return true;
    }
}
