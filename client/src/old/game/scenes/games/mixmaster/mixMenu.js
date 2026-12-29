import { checkMember, isMember } from "../../../../../shared/game/membership/membership.js";
import { deleteTrack, getTracks } from "../../../../../shared/game/music/musicTracks.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { getColorTint } from "../../../penguin/penguin.js";
import { MixDialogs } from "./mixDialogs.js";
import { MixList } from "./mixList.js";
import { MIX_PACKS } from "./mixPacks.js";
import { fillTexts, listenTo } from "./mixClips.js";

const DIALOG_LAYER = 2;
const TABS = ["newMixMenu", "savedMixesMenu", "instructionsMenu"];

export class MixMenu {
    constructor(scene, clip) {
        this.scene = scene;
        this.clip = clip;
        this.packs = MIX_PACKS.filter(ownsPack);
        this.packIndex = 0;
        this.record = clip.child("newMixMenu.trackAnimator.recordMovie");

        clip.child("penguin.penguinBody").setTint(getColorTint(ClientPenguin.getClient().getColor()));
        clip.child("closeBtn").onRelease = () => scene.leave();
        this.shareTracks();
        this.setupTabs();
        this.setupSavedMixes();
        this.dialogs = new MixDialogs(scene, clip.attach("menuSystem", "menuSystem", DIALOG_LAYER), {
            onClose: () => this.show(),
            onGoToIgloo: () => scene.goToIgloo()
        });

        this.record.gotoAndStop(this.packs.length === 1 ? "single" : "static");
        this.showTrackName();
        this.showTab("newMixMenu");
    }

    // the record sleeves read these from the menu

    shareTracks() {
        Object.assign(this.clip.vars, {
            recordLabelColours: this.packs.map((pack) => pack.label),
            allTracks: this.packs.map((pack, index) => index),
            currentTrack: 0,
            launchSoundbank: () => this.scene.openBoard(this.pack),
            previousTrack: () => this.turnTrack(1, "animateLeft"),
            nextTrack: () => this.turnTrack(-1, "animateRight")
        });
    }

    get pack() {
        return this.packs[this.packIndex];
    }

    turnTrack(direction, animation) {
        const count = this.packs.length;
        this.packIndex = (this.packIndex + direction + count) % count;
        this.clip.vars.currentTrack = this.packIndex;
        this.record.gotoAndStop(animation);
        this.showTrackName();
    }

    showTrackName() {
        this.record.child("trackName")?.setText(this.scene.getPackName(this.pack));
    }

    setupTabs() {
        const { strings } = this.scene.ui;
        for(const name of TABS) {
            const tab = this.clip.child(name);
            fillTexts(tab, strings);
            listenTo(tab, "btnNewMixes", () => this.showTab("newMixMenu"));
            listenTo(tab, "btnMySavedMixes", () => this.showSavedMixes());
            listenTo(tab, "btnInstructions", () => this.showTab("instructionsMenu"));
        }
    }

    showTab(shown) {
        this.tab = shown;
        for(const name of TABS) {
            this.clip.child(name).visible = name === shown;
        }
    }

    setupSavedMixes() {
        const listClip = this.clip.child("savedMixesMenu.songListMC");
        const holder = listClip.child("savedMusicHolder");
        this.list = new MixList(this.scene, holder, holder, {
            start: 45,
            step: -63,
            player: this.scene.mixPlayer,
            onDelete: (track) => this.deleteMix(track)
        });
        listClip.child("leftButton").onRelease = () => this.list.move(-1);
        listClip.child("rightButton").onRelease = () => this.list.move(1);
    }

    async showSavedMixes() {
        if(!checkMember(this.scene, "game_dj3k_save")) {
            return;
        }

        this.scene.mixPlayer.stop();
        this.list.show(await getTracks());
        this.showTab("savedMixesMenu");
    }

    async deleteMix(track) {
        this.list.show(await deleteTrack(track.id));
    }

    show() {
        this.scene.closeBoard();
        this.setShown(true);
        this.showTab(this.tab);
    }

    hide() {
        this.setShown(false);
    }

    // nothing under the board may take its clicks

    setShown(isShown) {
        const parts = this.clip.children.filter((child) => !child.dynamic);
        parts.forEach((part) => part.setVisible(isShown));
    }

    update() {
        this.dialogs.update();
    }
}

function ownsPack({ item }) {
    return item == null || isMember() && ClientPenguin.getClient().ownsItem(item);
}
