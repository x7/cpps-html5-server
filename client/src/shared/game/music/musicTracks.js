let connection = null;
const waiting = new Map();
const songs = new Map();

export function setTrackConnection(newConnection) {
    connection = newConnection;
    waiting.clear();
}

function request(queue, send) {
    return new Promise((resolve) => {
        waiting.set(queue, [...waiting.get(queue) ?? [], resolve]);
        send();
    });
}

function answer(queue, packet) {
    const listeners = waiting.get(queue) ?? [];
    waiting.delete(queue);
    listeners.forEach((resolve) => resolve(packet));
}

export async function getTracks() {
    const { tracks } = await request("tracks", () => connection.sendGetTracks());

    return tracks;
}

export async function getSharedTracks() {
    const { tracks } = await request("shared_tracks", () => connection.sendGetSharedTracks());

    return tracks;
}

export async function getSong(trackId) {
    if(!songs.has(trackId)) {
        const { song } = await request(`song_${trackId}`, () => connection.sendGetSong(trackId));
        songs.set(trackId, song);
    }

    return songs.get(trackId);
}

export async function deleteTrack(trackId) {
    const { tracks } = await request("tracks", () => connection.sendDeleteTrack(trackId));

    return tracks;
}

export async function shareTrack(trackId, shared) {
    const { tracks } = await request("tracks", () => connection.sendShareTrack(trackId, shared));

    return tracks;
}

export async function likeTrack(trackId) {
    const { tracks } = await request("shared_tracks", () => connection.sendLikeTrack(trackId));

    return tracks;
}

export function checkTrackName(name) {
    return request("check_name", () => connection.sendSaveTrack({ name: name, check: true }));
}

export function saveTrack(name, song) {
    return request("save_track", () => connection.sendSaveTrack({ name: name, song: song }));
}

// answers from the server

export function receiveTracks(packet) {
    answer("tracks", packet);
}

export function receiveSharedTracks(packet) {
    answer("shared_tracks", packet);
}

export function receiveSong(packet) {
    answer(`song_${packet.id}`, packet);
}

export function receiveSaveTrack(packet) {
    answer(packet.check ? "check_name" : "save_track", packet);
}
