package org.awesome.websocket.packets.music;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MusicTrackOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.music.SongFormat;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Pattern;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SAVE_TRACK, old = true)
public class SaveTrackPacket implements PacketHandler {
    private static final int MAX_NAME_LENGTH = 12;
    private static final Pattern NAME = Pattern.compile("[\\p{L}0-9 '!?.,&-]+");

    @Override
    public void handle(Packet packet) {
        String name = packet.getText("name").strip();
        ErrorKey error = checkName(packet, name);
        boolean checkOnly = packet.isTrue("check");
        if(error == null && !checkOnly) {
            error = save(packet, name, packet.getText("song"));
        }

        Map<String, Object> response = new HashMap<>(Map.of("success", error == null, "check", checkOnly, "name", name));
        if(error != null) {
            response.put("errorKey", error.getKey());
        }

        packet.reply("save_track", response);
        if(!checkOnly) {
            GetTracksPacket.sendTracks(packet);
        }
    }

    private ErrorKey checkName(Packet packet, String name) {
        boolean valid = name.length() <= MAX_NAME_LENGTH && NAME.matcher(name).matches();

        return valid && packet.world().getChatFilter().isNameAllowed(name) ? null : ErrorKey.NAME_NOT_ALLOWED;
    }

    private ErrorKey save(Packet packet, String name, String song) {
        if(!packet.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        if(!SongFormat.isValid(packet.world(), song)) {
            return ErrorKey.TRACK_NOT_SAVED;
        }

        return MusicTrackOperations.saveTrack(packet.schema(), packet.userId(), name, song) ? null : ErrorKey.TRACK_NOT_SAVED;
    }
}
