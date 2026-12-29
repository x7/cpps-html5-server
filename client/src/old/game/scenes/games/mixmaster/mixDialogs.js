import { checkTrackName, deleteTrack, getTracks, saveTrack } from "../../../../../shared/game/music/musicTracks.js";
import { NameInput } from "../../../../../shared/game/music/nameInput.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { getErrorText } from "../../error/errorHelper.js";
import { showPrompt } from "../../prompt/promptHelper.js";
import { MAX_MIXES, MixList } from "./mixList.js";
import { fillTexts, listenTo } from "./mixClips.js";

const DIALOG_X = 300;
const DIALOG_Y = 215;
const DIALOGS = ["dialogueDeleteMix", "dialogueMixesFull", "dialogueMixSaved", "dialogueNameMix", "dialogueOopsMessage", "dialogueSelectMix", "dialogueSave"];
const MAX_NAME_LENGTH = 10;

// saving a new mix, one window after the other

export class MixDialogs {
    constructor(scene, clip, { onClose, onGoToIgloo }) {
        this.scene = scene;
        this.clip = clip;
        this.onClose = onClose;
        this.onGoToIgloo = onGoToIgloo;
        this.dialog = null;
        this.song = null;
        this.input = null;
        this.name = "";
        this.saving = false;

        for(const name of DIALOGS) {
            const dialog = clip.child(name);
            dialog.setPosition(DIALOG_X, DIALOG_Y);
            dialog.gotoAndStop("hide");
        }
    }

    open(name) {
        this.hide();
        this.dialog = this.clip.child(name);
        this.dialog.gotoAndStop("show");
        fillTexts(this.dialog, this.scene.ui.strings);
        this.listen("btnClose", () => this.close());
        this.listen("btnCancel", () => this.close());
    }

    listen(name, callback) {
        listenTo(this.dialog, name, callback);
    }

    hide() {
        this.scene.mixPlayer.stop();
        this.input = null;
        this.dialog?.gotoAndStop("hide");
        this.dialog = null;
    }

    close() {
        this.hide();
        this.onClose();
    }

    openSave(song) {
        this.song = song;
        this.open("dialogueSave");
        this.showStopped();
        this.listen("btnSaveMix", () => {
            if(checkMember(this.scene, "game_dj3k_save")) {
                this.openName();
            }
        });
    }

    showStopped() {
        const button = this.dialog.child("btnPlayback");
        button.gotoAndStop("stopped");
        button.child("playSong").onRelease = () => this.playNewMix(button);
    }

    playNewMix(button) {
        button.gotoAndStop("playing");
        button.child("stopSong").onRelease = () => {
            this.scene.mixPlayer.stop();
            this.showStopped();
        };
        this.scene.mixPlayer.play(this.song, () => this.showStopped());
    }

    openName() {
        this.open("dialogueNameMix");
        this.input = new NameInput(this.dialog.child("nameSong.name"), MAX_NAME_LENGTH);
        this.listen("btnSaveMix", () => this.checkName());
    }

    typeKey(event) {
        this.input?.typeKey(event);
    }

    async checkName() {
        this.name = this.input.name;
        if(this.name.trim() === "" || this.saving) {
            return;
        }

        this.saving = true;
        const { success, errorKey } = await checkTrackName(this.name);
        this.saving = false;
        if(!success) {
            showPrompt("warn", getErrorText(errorKey));
            return;
        }

        const tracks = await getTracks();
        if(tracks.length >= MAX_MIXES) {
            this.openFull();
            return;
        }

        this.save();
    }

    openFull() {
        this.open("dialogueMixesFull");
        this.listen("btnDeleteMix", () => this.openDelete());
    }

    async openDelete() {
        this.open("dialogueDeleteMix");
        const slider = this.dialog.child("songList.holder");
        const list = new MixList(this.scene, slider, slider.child("savedMusicHolder"), {
            start: slider.x,
            step: -80,
            player: this.scene.mixPlayer,
            onDelete: async(track) => {
                await deleteTrack(track.id);
                this.save();
            }
        });
        this.listen("btnLeft", () => list.move(-1));
        this.listen("btnRight", () => list.move(1));
        list.show(await getTracks());
    }

    async save() {
        const { success, errorKey } = await saveTrack(this.name, this.song);
        if(!success) {
            showPrompt("warn", getErrorText(errorKey));
            return;
        }

        this.open("dialogueMixSaved");
        this.dialog.child("songName").setText(this.name);
        this.listen("btnOkay", () => this.close());
        this.listen("btnGoToIgloo", () => this.onGoToIgloo());
    }

    update() {
        this.input?.update();
    }
}
