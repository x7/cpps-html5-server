package org.awesome.websocket.packets.igloo;

import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.websocket.packets.Packet;

public class IglooMusic {
    public static boolean canPlay(Packet packet, int musicId) {
        if(musicId >= 0) {
            return ItemWhitelist.canBuy(packet.schema(), ItemWhitelist.MUSIC, musicId);
        }

        return packet.isMember() && MusicTrackOperations.ownsTrack(packet.schema(), packet.userId(), -musicId);
    }
}
