import { isIgnored } from "../../../../../shared/game/friends/ignoreList.js";
import { likeTrack } from "../../../../../shared/game/music/musicTracks.js";
import { TrackMusic } from "../../../../../shared/game/music/trackPlayer.js";
import { loadMissing } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { useMovie } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { sendGetDanceClubPlaylistPacket } from "../../../../network/packets/world/musicPacket.js";
import { DANCE_CLUB_ROOM_MUSIC } from "../../../audio/audioConstants";
import { LikesButton } from "../../games/soundstudio/studioClips.js";
import { STUDIO_MOVIE, readStudioSong } from "../../games/soundstudio/studioSongs.js";
import { getOpenScene } from "../../sceneHelper.js";
import { SCENE_INTERFACE_DANCE_MUSIC, SCENE_ROOM_DANCE_CLUB, SCENE_TRACK_LIST } from "../../sceneNames.js";
import { PenguinPicture } from "./penguinPicture.js";

const TRACK_MUSIC = "dance_club_track_music";
const QUEUE_SPOTS = 3;
const EXPANDED = 5;
const DRAG_DISTANCE = 3;
const ABOVE_LIKES = 0.72;

// plays the tracks that players share, one after another

export class InterfaceDanceMusicScene extends MovieScene {
    constructor() {
        super(SCENE_INTERFACE_DANCE_MUSIC);
        this.rootName = "Wroot";
    }

    init(data) {
        super.init(data);
        this.setMovie({ ...STUDIO_MOVIE, assetKey: "dancemusic" });
        this.playlist = { tracks: [], position: 0, plays: 0 };
        this.isActive = false;
        this.dragStart = null;
        this.dragged = false;
    }

    prepareScripts({ frames }) {
        frames["W38:1"] = () => this.showQueue();
        frames[`W38:${EXPANDED}`] = () => this.showQueue();
    }

    createContent() {
        this.blocker = this.add.zone(0, 0, 1, 1);
        this.blocker.setOrigin(0, 0);
        this.blocker.setInteractive();

        super.createContent();
    }

    startGame(movieHolder) {
        super.startGame(movieHolder);
        this.widget = this.movie.root.child("widget_mc");
        this.pictures = Array.from({ length: QUEUE_SPOTS + 1 }, (_, index) => new PenguinPicture(this, index === 0 ? ABOVE_LIKES : 1));
        this.showWidget();
        sendGetDanceClubPlaylistPacket();
    }

    receivePlaylist(playlist) {
        if(this.movie == null) {
            return;
        }

        const isNewTrack = playlist.plays !== this.playlist.plays;
        this.playlist = playlist;

        const [track] = playlist.tracks;
        const wasActive = this.isActive;
        this.isActive = this.canShow(track);
        getOpenScene(SCENE_ROOM_DANCE_CLUB)?.stageScreen.show(this.isActive ? track : null);
        if(!this.isActive) {
            this.stopTrack();
        }

        if(this.isActive && (isNewTrack || !wasActive)) {
            this.audioManager.stop(TRACK_MUSIC);
            this.audioManager.start(TRACK_MUSIC, new TrackMusic(this, track.id, readStudioSong, { loops: false }));
        }

        if(this.sys.settings.visible) {
            this.showWidget();
        }
    }

    canShow(track) {
        return track != null && !isIgnored(track.username);
    }

    stopTrack() {
        this.audioManager.stop(TRACK_MUSIC);
        this.audioManager.resume(DANCE_CLUB_ROOM_MUSIC);
    }

    showWidget() {
        const { widget } = this;
        widget.gotoAndStop(this.isActive ? "active" : "inactive");
        widget.child("dragAreaBtn").useHandCursor = false;
        widget.child("songlistBtn").onRelease = () => this.clickSongList();
        if(this.isActive) {
            this.showTrack();
        }
    }

    showTrack() {
        const [track] = this.playlist.tracks;
        const { widget } = this;
        widget.child("penguinName").setText(track.displayName);
        widget.child("queue_mc").stop();
        this.showQueue();

        const likes = new LikesButton(this, widget.child("likesPanel_mc"), () => likeTrack(track.id));
        likes.show(track);
    }

    showQueue() {
        const queue = this.widget.child("queue_mc");
        const button = queue.child("toggleBtn");
        if(button == null) {
            return;
        }

        const isExpanded = queue.frame === EXPANDED;
        button.onRelease = () => this.toggleQueue(queue, isExpanded);
        if(!isExpanded) {
            return;
        }

        const { tracks, position } = this.playlist;
        const { strings } = this.ui;
        queue.child("queuePositionLabel").setText(position === 0 ? strings["widget.notracksshared"] : strings["widget.queueposition"].replace("%number%", position));
        for(let i = 1; i <= QUEUE_SPOTS; i++) {
            const track = tracks[i];
            const isShown = this.canShow(track);
            const spot = queue.child(`queue_${i}`);
            spot.gotoAndStop(isShown ? "active" : "inactive");
            spot.child("playerNameLabel")?.setText(track?.displayName);
        }
    }

    toggleQueue(queue, isExpanded) {
        if(!this.dragged) {
            queue.gotoAndPlay(isExpanded ? "animCollapse" : "animExpand");
        }
    }

    clickSongList() {
        if(!this.dragged) {
            this.sceneManager.launch(SCENE_TRACK_LIST);
        }
    }

    // other movies can open on top, they hide the widget

    moveMouse(pointer) {
        if(this.sys.settings.visible) {
            super.moveMouse(pointer);
            this.dragWidget();
        }
    }

    pressMouse(pointer) {
        if(!this.sys.settings.visible) {
            return;
        }

        super.pressMouse(pointer);
        this.dragged = false;
        if(this.movie.hover != null) {
            const { x, y } = this.movie.mouse;
            this.dragStart = { mouseX: x, mouseY: y, x: this.widget.x, y: this.widget.y };
        }
    }

    releaseMouse(pointer) {
        this.dragStart = null;
        if(this.sys.settings.visible) {
            super.releaseMouse(pointer);
        }
    }

    dragWidget() {
        if(this.dragStart == null) {
            return;
        }

        const { mouseX, mouseY, x, y } = this.dragStart;
        const moveX = this.movie.mouse.x - mouseX;
        const moveY = this.movie.mouse.y - mouseY;
        this.dragged ||= Math.hypot(moveX, moveY) > DRAG_DISTANCE;
        if(this.dragged) {
            this.widget.setPosition(x + moveX, y + moveY);
        }
    }

    pressKey() {}

    update(time, delta) {
        if(!this.sys.settings.visible || this.movie == null) {
            return;
        }

        useMovie(this.ui, this.cache.json.get(`${this.assetKey}movie`), this.assetKey, this.movieOptions);
        super.update(time, delta);
        if(this.isActive) {
            this.audioManager.pause(DANCE_CLUB_ROOM_MUSIC);
        }
    }

    afterRender() {
        loadMissing(this);

        this.placePictures();

        const boxes = this.movie.hitList.map(({ box }) => box);
        const left = Math.min(...boxes.map((box) => box[0]));
        const top = Math.min(...boxes.map((box) => box[1]));
        this.blocker.setPosition(left, top);
        this.blocker.setSize(Math.max(...boxes.map((box) => box[2])) - left, Math.max(...boxes.map((box) => box[3])) - top);
    }

    // the first track is playing, the others are in the queue

    placePictures() {
        this.pictures.forEach((picture, index) => {
            const spot = index === 0 ? this.widget : this.widget.child(`queue_mc.queue_${index}`);
            const track = this.playlist.tracks[index];
            picture.show(this.canShow(track) ? track : null);
            picture.place(spot?.child("avatarThumbMC"));
        });
    }
}
