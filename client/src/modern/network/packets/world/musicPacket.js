import { PACKET_DELETE_TRACK, PACKET_GET_DANCE_CLUB_PLAYLIST, PACKET_GET_SHARED_TRACKS, PACKET_GET_SONG, PACKET_GET_TRACKS, PACKET_LIKE_TRACK, PACKET_SAVE_TRACK, PACKET_SHARE_TRACK } from "../../packetTypes.js";
import { getOpenScene } from "../../../game/scenes/sceneHelper.js";
import { SCENE_INTERFACE_DANCE_MUSIC } from "../../../game/scenes/sceneNames.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { receiveSaveTrack, receiveSharedTracks, receiveSong, receiveTracks, setTrackConnection } from "../../../../shared/game/music/musicTracks.js";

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

export function sendShareTrackPacket(trackId, shared) {
    sendGatewayPacket(PACKET_SHARE_TRACK, { "track_id": trackId, "shared": shared });
}

export function sendLikeTrackPacket(trackId) {
    sendGatewayPacket(PACKET_LIKE_TRACK, { "track_id": trackId });
}

export function sendGetSharedTracksPacket() {
    sendGatewayPacket(PACKET_GET_SHARED_TRACKS);
}

export function sendGetDanceClubPlaylistPacket() {
    sendGatewayPacket(PACKET_GET_DANCE_CLUB_PLAYLIST);
}

function receiveDanceClubPlaylist(response) {
    getOpenScene(SCENE_INTERFACE_DANCE_MUSIC)?.receivePlaylist(parsePacket(response.body));
}

setTrackConnection({
    sendGetTracks: sendGetTracksPacket,
    sendGetSong: sendGetSongPacket,
    sendSaveTrack: sendSaveTrackPacket,
    sendDeleteTrack: sendDeleteTrackPacket,
    sendShareTrack: sendShareTrackPacket,
    sendLikeTrack: sendLikeTrackPacket,
    sendGetSharedTracks: sendGetSharedTracksPacket
});

export const MUSIC_QUEUES = {
    "tracks": (response) => receiveTracks(parsePacket(response.body)),
    "song": (response) => receiveSong(parsePacket(response.body)),
    "save_track": (response) => receiveSaveTrack(parsePacket(response.body)),
    "shared_tracks": (response) => receiveSharedTracks(parsePacket(response.body)),
    "dance_club_playlist": receiveDanceClubPlaylist
};
