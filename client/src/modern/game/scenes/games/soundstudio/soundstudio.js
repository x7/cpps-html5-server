import { TrackPlayer } from "../../../../../shared/game/music/trackPlayer.js";
import { loadMissing } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { SCENE_GAME_SOUND_STUDIO, SCENE_INTERFACE_DANCE_MUSIC, SCENE_TRACK_LIST } from "../../sceneNames.js";
import { leaveMinigame, pauseRoomMusic, resumeRoomMusic, showRoom, startMinigame } from "../gameHelper.js";
import { StudioBoard } from "./studioBoard.js";
import { StudioPrompt } from "./studioPrompt.js";
import { STUDIO_MOVIE, readStudioSong } from "./studioSongs.js";
import { StudioInstructions, StudioStart } from "./studioStart.js";
import { TrackList } from "./trackList.js";

const LIST_LAYER = 1;

class StudioScene extends MovieScene {
    init(data) {
        super.init(data);
        this.setMovie(STUDIO_MOVIE);
        this.trackPlayer = new TrackPlayer(this, readStudioSong);
        this.trackList = null;
    }

    afterRender() {
        loadMissing(this);
    }

    tick() {
        this.trackList?.update();
        super.tick();
    }
}

export class SoundStudioScene extends StudioScene {
    constructor() {
        super(SCENE_GAME_SOUND_STUDIO);
    }

    startGame(movieHolder) {
        super.startGame(movieHolder);

        const { root } = this.movie;
        this.board = new StudioBoard(this, root.child("board"), {
            onRecorded: (song) => this.prompt.open(song),
            onFull: () => this.openSavedTracks(true)
        });
        this.prompt = new StudioPrompt(this, root.child("prompts"), {
            onClose: () => this.resetBoard(),
            onSaved: () => this.openSavedTracks()
        });
        this.start = new StudioStart(this, root.child("startScreen"), {
            onPlay: () => this.showBoard(),
            onInstructions: () => this.showInstructions(),
            onTracks: () => this.openSavedTracks()
        });
        this.instructions = new StudioInstructions(this, root.child("instructions"), {
            onPlay: () => this.showBoard(),
            onClose: () => this.showStart()
        });
        root.child("close_button").onRelease = () => this.clickClose();
        this.showStart();
    }

    showStart() {
        this.board.clip.visible = false;
        this.board.setGenre(0);
        this.instructions.hide();
        this.start.show();
    }

    showBoard() {
        this.trackPlayer.stop();
        this.instructions.hide();
        this.start.hide();
        this.board.clip.visible = true;
        this.board.setGenre(0);
    }

    showInstructions() {
        this.showBoard();
        this.instructions.show();
    }

    resetBoard() {
        this.board.setGenre(this.board.genreId);
    }

    openSavedTracks(isFull = false) {
        this.trackPlayer.stop();
        this.start.showPlaying(null);
        this.board.stop();

        const { root } = this.movie;
        this.hiddenClips = root.children.filter((child) => child.visible);
        this.hiddenClips.forEach((child) => child.setVisible(false));

        const clip = root.createEmpty("trackList", LIST_LAYER);
        clip.load("Lroot");
        this.trackList = new TrackList(this, clip, {
            isFull: isFull,
            onClose: () => this.closeSavedTracks(),
            onStartStudio: () => {
                this.closeSavedTracks();
                this.showBoard();
            }
        });
    }

    closeSavedTracks() {
        this.trackPlayer.stop();
        this.trackList.clip.remove();
        this.trackList = null;
        this.hiddenClips.forEach((child) => child.setVisible(true));
        if(this.start.clip.visible) {
            this.start.loadTracks();
        }

        this.resetBoard();
    }

    clickClose() {
        if(this.start.clip.visible) {
            leaveMinigame(this);
            return;
        }

        this.prompt.hide();
        this.showStart();
    }

    pressKey(event) {
        this.prompt.typeKey(event);
    }

    tick() {
        this.board.update();
        this.prompt.update();
        this.start.update();
        super.tick();
    }

    hideWorld() {
        startMinigame(this);
    }

    showWorld() {
        this.board.stop();
        this.trackPlayer.stop();
        showRoom(this);
    }
}

// the list on its own, opened in the Dance Club

export class TrackListScene extends StudioScene {
    constructor() {
        super(SCENE_TRACK_LIST);
        this.rootName = "Lroot";
    }

    startGame(movieHolder) {
        super.startGame(movieHolder);
        this.trackList = new TrackList(this, this.movie.root, {
            isClub: true,
            onClose: () => this.closeGame(),
            onStartStudio: () => {
                this.closeGame();
                this.sceneManager.launch(SCENE_GAME_SOUND_STUDIO);
            }
        });
    }

    pressKey() {}

    hideWorld() {
        pauseRoomMusic(this);
        this.sceneManager.get(SCENE_INTERFACE_DANCE_MUSIC).sys.setVisible(false);
    }

    showWorld() {
        this.trackPlayer.stop();
        resumeRoomMusic(this);
        this.sceneManager.get(SCENE_INTERFACE_DANCE_MUSIC).sys.setVisible(true);
    }
}
