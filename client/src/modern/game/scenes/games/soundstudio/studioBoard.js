import { LoopBank } from "../../../../../shared/game/music/songPlayer.js";
import { getTracks } from "../../../../../shared/game/music/musicTracks.js";
import { loadSounds } from "../../../../../shared/game/music/trackPlayer.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { hitTest } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { onClick } from "./studioClips.js";
import { LOOP_COUNT, MAX_SONG_TIME, StudioRecording, getGenreLoops, getGenreSounds, getSoundKey } from "./studioSongs.js";

const ICON_PRESS = 3;
const COUNTDOWN = 3;
const COUNTDOWN_STEP = 1000;
const COUNTDOWN_END = 300;
const COUNTDOWN_FRAMES = { 2: 1, 1: 11, 0: 21 };
const FULL_LIST_DELAY = 1000;
const MAX_PLAYHEAD_X = 568;
export const MAX_TRACKS = 12;

export class StudioBoard {
    constructor(scene, clip, { onRecorded, onFull }) {
        this.scene = scene;
        this.clip = clip;
        this.onRecorded = onRecorded;
        this.onFull = onFull;
        this.genreId = 0;
        this.bank = null;
        this.lastSound = null;
        this.recording = null;
        this.countdown = null;
        this.asking = false;

        this.recordButton = clip.child("recordButton");
        this.progress = clip.child("progressBar");
        this.playhead = this.progress.child("playhead");
        this.barStart = this.progress.child("bar").x;
        this.barLength = this.progress.child("bar").width;
        this.playheadStart = this.playhead.x;

        this.genres = clip.child("genres").children.filter((child) => child.kind === "sprite");
        this.genres.forEach((button, genreId) => {
            button.onRelease = () => this.pickGenre(genreId);
        });
        this.buttons = createButtons(clip.child("grid"));
        this.buttons.forEach((button, sound) => {
            button.clip.onPress = () => this.press(sound);
            button.clip.onRelease = () => this.release(sound);
            button.clip.onReleaseOutside = () => this.release(sound);
        });
        this.showRecordButton("record");
        this.showTime(0);
    }

    pickGenre(genreId) {
        if(this.recording == null && this.countdown == null) {
            this.setGenre(genreId);
        }
    }

    setGenre(genreId) {
        this.stop();
        this.genreId = genreId;
        this.genres.forEach((button, index) => button.gotoAndStop(index === genreId ? 2 : 1));
        this.showIcons();

        const bank = new LoopBank(this.scene, getGenreLoops(genreId));
        this.bank = bank;
        loadSounds(this.scene, getGenreSounds(genreId), () => {
            if(this.bank === bank) {
                bank.start();
                this.playLoops();
            }
        });
    }

    showIcons() {
        const grid = this.clip.child("grid");
        for(let i = 0; i < this.genres.length; i++) {
            grid.child(`icons_genre${i}`).visible = i === this.genreId;
        }

        const icons = grid.child(`icons_genre${this.genreId}`).children;
        for(const button of this.buttons) {
            button.icon = icons.find((icon) => hitTest(button.clip, icon));
            button.iconY = button.icon.iconY ?? button.icon.y;
            button.icon.iconY = button.iconY;
        }

        this.showButtons();
    }

    showButtons() {
        for(const { clip, icon, iconY, isOn } of this.buttons) {
            clip.gotoAndStop(isOn ? "on" : "off");
            icon.y = iconY + (isOn ? ICON_PRESS : 0);
        }
    }

    press(sound) {
        const button = this.buttons[sound];
        const isOn = !button.isOn;
        for(const other of this.buttons.filter(({ column }) => column === button.column)) {
            other.isOn = false;
        }

        button.isOn = isOn;
        this.showButtons();
        this.playLoops();
        if(sound >= LOOP_COUNT) {
            this.playSound(sound);
        }

        this.recording?.add(this.getGrid(), this.scene.time.now);
    }

    release(sound) {
        if(sound >= LOOP_COUNT) {
            this.buttons[sound].isOn = false;
            this.showButtons();
        }
    }

    getGrid() {
        return this.buttons.map(({ isOn }) => isOn);
    }

    playLoops() {
        for(let i = 0; i < LOOP_COUNT; i++) {
            this.bank?.setOn(String(i), this.buttons[i].isOn && this.countdown == null);
        }
    }

    playSound(sound) {
        const key = getSoundKey(this.genreId, sound);
        if(this.countdown != null || !this.scene.cache.audio.exists(key)) {
            return;
        }

        this.lastSound?.stop();
        const playing = this.scene.sound.add(key);
        playing.once("stop", () => playing.destroy());
        playing.once("complete", () => playing.destroy());
        playing.once("destroy", () => {
            if(this.lastSound === playing) {
                this.lastSound = null;
            }
        });
        playing.play();
        this.lastSound = playing;
    }

    // recording

    clickRecord() {
        if(this.countdown != null) {
            this.cancelRecording();
            this.playLoops();
            return;
        }

        if(this.recording != null) {
            this.finishRecording();
            return;
        }

        this.askToRecord();
    }

    async askToRecord() {
        if(this.asking || !checkMember(this.scene, "soundstudio_oops")) {
            return;
        }

        this.asking = true;
        const tracks = await getTracks();
        if(tracks.length >= MAX_TRACKS) {
            this.scene.time.delayedCall(FULL_LIST_DELAY, () => this.openFullList());
            return;
        }

        this.asking = false;
        if(this.clip.visible) {
            this.count(COUNTDOWN);
        }
    }

    openFullList() {
        this.asking = false;
        if(this.clip.visible) {
            this.onFull();
        }
    }

    count(secondsLeft) {
        this.showRecordButton("countdown");
        const frame = COUNTDOWN_FRAMES[secondsLeft];
        if(frame != null) {
            this.recordButton.child("countdown").gotoAndPlay(frame);
        }

        const delay = secondsLeft === 0 ? COUNTDOWN_END : COUNTDOWN_STEP;
        const next = secondsLeft === 0 ? () => this.startRecording() : () => this.count(secondsLeft - 1);
        this.countdown = this.scene.time.delayedCall(delay, next);
        this.playLoops();
    }

    startRecording() {
        this.countdown = null;
        this.showRecordButton("finish");
        this.bank.start();
        this.playLoops();
        this.recording = new StudioRecording(this.genreId, this.scene.time.now);
        this.recording.add(this.getGrid(), this.scene.time.now);
    }

    finishRecording() {
        const song = this.recording.finish(this.scene.time.now);
        this.stop();
        this.onRecorded(song);
    }

    cancelRecording() {
        this.countdown?.remove();
        this.countdown = null;
        this.recording = null;
        this.showRecordButton("record");
        this.showTime(0);
    }

    showRecordButton(state) {
        this.recordButton.gotoAndStop(state);
        this.recordButton.onRelease = () => this.clickRecord();
        onClick(this.recordButton, () => this.clickRecord());
    }

    showTime(time) {
        const progress = time / MAX_SONG_TIME;
        this.progress.child("bar").x = this.barStart + this.barLength * progress;
        this.playhead.x = Math.min(this.playheadStart + this.barLength * progress, MAX_PLAYHEAD_X);
        this.playhead.child("label").setText(getTimeText(time));
        this.progress.child("progressLabel").setText(getTimeText(MAX_SONG_TIME - time));
    }

    update() {
        if(this.recording == null) {
            return;
        }

        const time = Math.min(this.scene.time.now - this.recording.startTime, MAX_SONG_TIME);
        this.showTime(time);
        if(time === MAX_SONG_TIME) {
            this.finishRecording();
        }
    }

    stop() {
        this.cancelRecording();
        this.bank?.stop();
        this.bank = null;
        this.lastSound?.stop();
        for(const button of this.buttons) {
            button.isOn = false;
        }

        if(this.buttons[0].icon != null) {
            this.showButtons();
        }
    }
}

// the buttons count column by column, first the loops and then the one-shots

function createButtons(grid) {
    const clips = grid.children.filter((child) => child.kind === "sprite" && child.name == null);
    const buttons = clips.map((clip) => ({ clip: clip, column: Math.round(clip.x), isOn: false, icon: null, iconY: 0 }));

    return buttons.sort((a, b) => a.column - b.column);
}

function getTimeText(time) {
    const seconds = Math.floor(time / 1000);

    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
