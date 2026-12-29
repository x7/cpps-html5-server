import { deleteTrack, getTracks, shareTrack } from "../../../../../shared/game/music/musicTracks.js";
import { checkMember, isMember } from "../../../../../shared/game/membership/membership.js";
import { ScrollBar, onClick, setupPlayButton } from "./studioClips.js";
import { MAX_TRACKS } from "./studioBoard.js";

const LIST_HEIGHT = 353;
const ROW_HEIGHT = 81.86;

// the Saved Tracks window, the Dance Club shows it without the shared track

export class TrackList {
    constructor(scene, clip, { onClose, onStartStudio, isClub = false, isFull = false }) {
        this.scene = scene;
        this.clip = clip;
        this.onStartStudio = onStartStudio;
        this.isFull = isFull;
        this.tracks = [];
        this.deleting = null;
        this.playing = null;

        clip.gotoAndStop(isClub ? "init_club" : "init_studio");
        clip.child("close_button").onRelease = onClose;
        this.list = clip.child("songList");
        this.shared = clip.child("sharedtrackview");

        const control = this.list.child("scrollControl");
        this.rows = control.child("scrollArea.scrollarea_content");
        this.scrollBar = new ScrollBar(control, this.rows, LIST_HEIGHT);
        this.scrollBar.setHeight(ROW_HEIGHT * MAX_TRACKS);
        this.load();
    }

    async load() {
        this.tracks = await getTracks();
        if(this.isClosed()) {
            return;
        }

        this.list.gotoAndStop(this.getState());
        const startButton = this.list.child("button_startstudio");
        if(startButton != null) {
            startButton.onRelease = this.onStartStudio;
        }

        this.show();
    }

    getState() {
        if(!isMember()) {
            return "not a member";
        }

        if(this.isFull) {
            return "delete a track";
        }

        return this.tracks.length === 0 ? "never saved music" : "has saved music";
    }

    show() {
        for(let i = 0; i < MAX_TRACKS; i++) {
            this.showRow(this.rows.child(`song_${i}`), this.tracks[i]);
        }

        if(this.shared != null) {
            this.showShared();
        }
    }

    showRow(row, track) {
        if(track == null) {
            row.gotoAndStop("state_empty");
            onClick(row, this.onStartStudio);
            return;
        }

        if(track.id === this.deleting) {
            this.showDelete(row, track);
            return;
        }

        row.gotoAndStop("state_song");
        row.child("text_name").setText(track.name);
        row.child("text_likes").setText(`${this.scene.ui.strings["songlist.songlikes"]} ${track.likes}`);
        row.child("button_delete").onRelease = () => {
            this.stopTrack(track);
            this.deleting = track.id;
            this.show();
        };
        this.setupTrack(row, track);
    }

    showDelete(row, track) {
        row.gotoAndPlay("state_delete");
        row.child("button_yes").onRelease = () => this.deleteTrack(track);
        row.child("button_no").onRelease = () => {
            this.deleting = null;
            this.show();
        };
    }

    setupTrack(clip, track) {
        setupPlayButton(clip.child("button_play"), this.playing === track.id, () => this.togglePlay(track));

        const button = clip.child("button_share");
        button.gotoAndStop(track.shared ? "state_shared" : "state_notshared");
        onClick(button, () => this.toggleShare(button, track));
    }

    showShared() {
        const track = this.tracks.find(({ shared }) => shared);
        this.shared.gotoAndStop(track == null ? "state_notshared" : "state_shared");
        if(track == null) {
            this.shared.child("overlay").visible = !isMember() || this.tracks.length === 0;
            return;
        }

        this.shared.child("text_songname").setText(track.name);
        this.shared.child("text_likes").setText(`${this.scene.ui.strings["songlist.songlikes"]}\n${track.likes}`);
        this.setupTrack(this.shared, track);
    }

    togglePlay(track) {
        if(this.playing === track.id) {
            this.stopTrack(track);
            this.show();
            return;
        }

        this.playing = track.id;
        this.show();
        this.scene.trackPlayer.playTrack(track.id, () => {
            this.playing = null;
            this.show();
        });
    }

    stopTrack(track) {
        if(this.playing === track.id) {
            this.playing = null;
            this.scene.trackPlayer.stop();
        }
    }

    async toggleShare(button, track) {
        if(!checkMember(this.scene, "soundstudio_oops")) {
            return;
        }

        button.gotoAndPlay(track.shared ? "state_shared" : "state_notshared");
        this.tracks = await shareTrack(track.id, !track.shared);
        this.showIfOpen();
    }

    async deleteTrack(track) {
        this.deleting = null;
        this.tracks = await deleteTrack(track.id);
        this.showIfOpen();
    }

    showIfOpen() {
        if(!this.isClosed()) {
            this.show();
        }
    }

    isClosed() {
        return this.clip.removed || this.scene.closed;
    }

    update() {
        this.scrollBar.update();
    }
}
