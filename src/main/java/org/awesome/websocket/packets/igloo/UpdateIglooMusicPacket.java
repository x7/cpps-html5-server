package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooOperations;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.UPDATE_IGLOO_MUSIC, old = true, modern = false)
public class UpdateIglooMusicPacket extends IglooUpdatePacket {
    @Override
    protected boolean update(Packet packet) {
        Integer musicId = packet.getNumber("music_id");
        if(musicId == null || !ItemWhitelist.canBuy(packet.schema(), ItemWhitelist.MUSIC, musicId)) {
            return false;
        }

        IglooOperations.setMusic(packet.schema(), packet.userId(), musicId);

        return true;
    }
}
