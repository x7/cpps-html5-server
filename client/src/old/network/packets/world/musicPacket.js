import { PACKET_DELETE_TRACK, PACKET_GET_SONG, PACKET_GET_TRACKS, PACKET_SAVE_TRACK } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { receiveSaveTrack, receiveSong, receiveTracks, setTrackConnection } from "../../../../shared/game/music/musicTracks.js";

export function sendGetTracksPacket() {
    sendGatewayPacket(PACKET_GET_TRACKS);
}

export function sendGetSongPacket(trackId) {
    sendGatewayPacket(PACKET_GET_SONG, { "track_id": trackId });
}

export function sendSaveTrackPacket(track) {
    sendGatewayPacket(PACKET_SAVE_TRACK, track);
}

export function sendDeleteTrackPacket(trackId) {
    sendGatewayPacket(PACKET_DELETE_TRACK, { "track_id": trackId });
}

setTrackConnection({
    sendGetTracks: sendGetTracksPacket,
    sendGetSong: sendGetSongPacket,
    sendSaveTrack: sendSaveTrackPacket,
    sendDeleteTrack: sendDeleteTrackPacket
});

export const MUSIC_QUEUES = {
    "tracks": (response) => receiveTracks(parsePacket(response.body)),
    "song": (response) => receiveSong(parsePacket(response.body)),
    "save_track": (response) => receiveSaveTrack(parsePacket(response.body))
};
