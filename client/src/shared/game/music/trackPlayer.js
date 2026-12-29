import { getSong } from "./musicTracks.js";
import { SongPlayer } from "./songPlayer.js";

export function loadSounds(scene, sounds, onLoaded) {
    for(const { key, path } of sounds.filter((sound) => !scene.cache.audio.exists(sound.key))) {
        scene.load.audio(key, path);
    }

    scene.load.once("complete", onLoaded);
    scene.load.start();
}

// plays saved songs, readSong gives { sounds, loops, events, duration }

export class TrackPlayer {
    constructor(scene, readSong) {
        this.scene = scene;
        this.readSong = readSong;
        this.player = null;
        this.request = 0;
        this.isBusy = false;
    }

    async playTrack(trackId, onEnd) {
        this.stop();
        this.isBusy = true;
        const { request } = this;
        const song = await getSong(trackId);
        if(request !== this.request) {
            return;
        }

        if(song == null) {
            this.isBusy = false;
            return;
        }

        this.play(song, onEnd);
    }

    play(song, onEnd) {
        this.stop();
        this.isBusy = true;
        const track = this.readSong(song);
        const { request } = this;
        loadSounds(this.scene, track.sounds, () => {
            if(this.request !== request) {
                return;
            }

            this.player = new SongPlayer(this.scene, track.loops);
            this.player.play(track, () => {
                this.stop();
                onEnd?.();
            });
        });
    }

    stop() {
        this.request++;
        this.isBusy = false;
        this.player?.stop();
        this.player = null;
    }
}

// a saved song as room music

export class TrackMusic {
    constructor(scene, trackId, readSong, { loops = true } = {}) {
        this.trackId = trackId;
        this.loops = loops;
        this.player = new TrackPlayer(scene, readSong);
        this.isPlaying = false;
        this.isMuted = false;
        this.pendingRemove = false;
        scene.events.once("shutdown", () => this.destroy());
    }

    play() {
        if(this.pendingRemove) {
            return;
        }

        this.isPlaying = true;
        if(!this.isMuted) {
            this.player.playTrack(this.trackId, () => this.finish());
        }
    }

    finish() {
        this.isPlaying = false;
        if(this.loops) {
            this.play();
        }
    }

    pause() {
        this.stop();
    }

    resume() {
        this.play();
    }

    setMute(isMuted) {
        this.isMuted = isMuted;
        if(!this.isPlaying) {
            return;
        }

        this.player.stop();
        this.play();
    }

    stop() {
        this.isPlaying = false;
        this.player.stop();
    }

    destroy() {
        this.pendingRemove = true;
        this.stop();
    }
}
