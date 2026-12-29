import { getSharedTracks, likeTrack } from "../../../../../shared/game/music/musicTracks.js";
import { LikesButton, ScrollBar, setupPlayButton } from "./studioClips.js";

const LIST_HEIGHT = 383.1;
const ITEM_SPACE = 127;
const FIRST_PAGE = 2;
const BACKGROUNDS = 3;

export class StudioStart {
    constructor(scene, clip, { onPlay, onInstructions, onTracks }) {
        this.scene = scene;
        this.clip = clip;
        this.items = [];
        this.playing = null;
        clip.child("playButton").onRelease = onPlay;
        clip.child("instructionsButton").onRelease = onInstructions;
        clip.child("savedTracksButton").onRelease = onTracks;

        const control = clip.child("songList.scrollControl");
        this.content = control.child("scrollArea.scrollArea_content");
        this.scrollBar = new ScrollBar(control, this.content, LIST_HEIGHT);
    }

    show() {
        this.clip.visible = true;
        this.playing = null;
        this.loadTracks();
    }

    hide() {
        this.clip.visible = false;
    }

    async loadTracks() {
        const tracks = await getSharedTracks();
        this.items.forEach(({ clip }) => clip.remove());
        this.items = tracks.map((track, index) => this.addItem(track, index));
        this.clip.child("songList.text_notracks").visible = tracks.length === 0;
        this.scrollBar.setHeight(tracks.length * ITEM_SPACE);
        this.showPlaying(this.playing);
    }

    addItem(track, index) {
        const clip = this.content.attach("SongListItemSkin", `track${index}`, index);
        clip.y = index * ITEM_SPACE;
        clip.child("background").gotoAndStop(index % BACKGROUNDS + 1);
        clip.child("label").setText(track.displayName);

        const likes = new LikesButton(this.scene, clip.child("likes"), () => this.like(track));
        likes.show(track);

        return { track: track, clip: clip, likes: likes };
    }

    async like(track) {
        const tracks = await likeTrack(track.id);
        for(const item of this.items) {
            const updated = tracks.find(({ id }) => id === item.track.id);
            if(updated != null) {
                item.likes.show(updated);
            }
        }
    }

    showPlaying(trackId) {
        this.playing = trackId;
        for(const { track, clip } of this.items) {
            const isPlaying = track.id === trackId;
            setupPlayButton(clip.child("playButton"), isPlaying, () => this.togglePlay(track, isPlaying));
        }
    }

    togglePlay(track, isPlaying) {
        if(isPlaying) {
            this.scene.trackPlayer.stop();
            this.showPlaying(null);
            return;
        }

        this.showPlaying(track.id);
        this.scene.trackPlayer.playTrack(track.id, () => this.showPlaying(null));
    }

    update() {
        this.scrollBar.update();
    }
}

export class StudioInstructions {
    constructor(scene, clip, { onPlay, onClose }) {
        this.scene = scene;
        this.clip = clip;
        this.onPlay = onPlay;
        this.onClose = onClose;
    }

    show(page = FIRST_PAGE) {
        const { clip } = this;
        if(page < FIRST_PAGE || page > clip.totalFrames) {
            return;
        }

        clip.gotoAndStop(page);
        clip.child("description").setText(this.scene.ui.strings[`instructions.${page - 1}`]);
        clip.child("blockLayer").useHandCursor = false;
        clip.child("backbtn").onRelease = () => this.show(page - 1);
        clip.child("close_button").onRelease = this.onClose;
        this.listen("nextbtn", () => this.show(page + 1));
        this.listen("playButton", this.onPlay);
    }

    listen(name, callback) {
        const button = this.clip.child(name);
        if(button != null) {
            button.onRelease = callback;
        }
    }

    hide() {
        this.clip.gotoAndStop(1);
    }
}
