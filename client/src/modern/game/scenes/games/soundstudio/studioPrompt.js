import { checkTrackName, saveTrack } from "../../../../../shared/game/music/musicTracks.js";
import { NameInput } from "../../../../../shared/game/music/nameInput.js";
import { displayError } from "../../error/errorHelper.js";
import { setupPlayButton } from "./studioClips.js";

const MAX_NAME_LENGTH = 12;
const TYPING_DELAY = 500;
const CLOSED = 1;
const SAVE = 2;

// the window that names and saves a new track

export class StudioPrompt {
    constructor(scene, clip, { onClose, onSaved }) {
        this.scene = scene;
        this.clip = clip;
        this.onClose = onClose;
        this.onSaved = onSaved;
        this.song = null;
        this.box = null;
        this.input = null;
        this.typingTimer = null;
        this.isSaving = false;

        // nothing behind the window can be clicked
        clip.onRelease = () => {};
        clip.useHandCursor = false;
    }

    get isOpen() {
        return this.song != null;
    }

    open(song) {
        this.song = song;
        this.clip.gotoAndStop(SAVE);
        this.clip.child("saveTrack").gotoAndPlay(1);
    }

    setup(box) {
        this.box = box;
        this.input = new NameInput(box.child("inputField"), MAX_NAME_LENGTH, (name) => this.changeName(name));
        box.child("close_button").onRelease = () => this.close();
        box.child("cancelButton").onRelease = () => this.close();
        box.child("saveButton").onRelease = () => this.save();
        this.showPlaying(false);
        this.changeName("");
    }

    showPlaying(isPlaying) {
        setupPlayButton(this.box.child("playButton"), isPlaying, () => this.togglePreview(isPlaying));
    }

    togglePreview(isPlaying) {
        this.showPlaying(!isPlaying);
        if(isPlaying) {
            this.scene.trackPlayer.stop();
            return;
        }

        this.scene.trackPlayer.play(this.song, () => this.showPlaying(false));
    }

    changeName(name) {
        this.box.child("nameYourTrackField").visible = name === "";
        this.showNameState(name === "" ? "userTypes" : "loading");
        this.typingTimer?.remove();
        if(name !== "") {
            this.typingTimer = this.scene.time.delayedCall(TYPING_DELAY, () => this.checkName(name));
        }
    }

    async checkName(name) {
        const { success } = await checkTrackName(name);
        if(this.input?.name === name) {
            this.showNameState(success ? "nameApproved" : "nameRejected");
        }
    }

    showNameState(state) {
        this.box.child("songNameInput").gotoAndStop(state);
        this.box.child("saveButton").vars.enabled = state === "nameApproved";
    }

    async save() {
        if(this.isSaving) {
            return;
        }

        this.isSaving = true;
        const { success, errorKey } = await saveTrack(this.input.name, this.song);
        this.isSaving = false;
        if(!success) {
            displayError({ key: errorKey });
            return;
        }

        this.hide();
        this.onSaved();
    }

    typeKey(event) {
        this.input?.typeKey(event);
    }

    update() {
        const box = this.isOpen && this.box == null ? this.clip.child("saveTrack.savePrompt") : null;
        if(box != null) {
            this.setup(box);
        }

        this.input?.update();
    }

    close() {
        this.hide();
        this.onClose();
    }

    hide() {
        this.typingTimer?.remove();
        this.scene.trackPlayer.stop();
        this.song = null;
        this.box = null;
        this.input = null;
        this.clip.gotoAndStop(CLOSED);
    }
}
