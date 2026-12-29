import { fillTexts } from "./mixClips.js";

const ITEM_SPACE = 115;
const MAX_MOVES = 6;
const MOVE_TIME = 1000;
export const MAX_MIXES = 6;

// the row of saved mixes with its play and delete buttons

export class MixList {
    constructor(scene, slider, holder, { start, step, player, onDelete = null }) {
        this.scene = scene;
        this.slider = slider;
        this.holder = holder;
        this.start = start;
        this.step = step;
        this.player = player;
        this.onDelete = onDelete;
        this.moves = 0;
        this.items = [];
    }

    move(direction) {
        const moves = this.moves + direction;
        if(moves < 0 || moves > MAX_MOVES) {
            return;
        }

        this.moves = moves;
        this.scene.tweens.add({ targets: this.slider, x: this.start + moves * this.step, duration: MOVE_TIME, ease: "Quad.easeOut" });
    }

    show(tracks, playingId = null) {
        this.items.forEach((item) => item.remove());
        this.items = [];
        for(let i = 0; i < MAX_MIXES; i++) {
            this.items.push(this.addItem(tracks[i], i, playingId));
        }
    }

    addItem(track, index, playingId) {
        const item = this.holder.attach("menuListItem", `menuListItem${index}`, index);
        item.x = index * ITEM_SPACE;
        for(const part of item.children) {
            fillTexts(part, this.scene.ui.strings);
        }

        if(track == null) {
            this.showPart(item, "trackEmpty");
            return item;
        }

        this.setupItem(item, track);
        this.showPart(item, track.id === playingId ? "trackPlaying" : "trackInfo");

        return item;
    }

    showPart(item, shown) {
        for(const name of ["trackInfo", "trackPlaying", "trackDelete", "trackEmpty"]) {
            item.child(name).visible = name === shown;
        }

        item.child("trackInfo").alpha = 1;
    }

    setupItem(item, track) {
        item.child("trackInfo.songName").setText(track.name);
        item.child("trackPlaying.songName").setText(track.name);
        item.child("trackDelete.songName").setText(`${track.name}?`);

        item.child("trackInfo.btnPlay").onRelease = () => this.play(item, track);
        item.child("trackInfo.btnDelete").visible = this.onDelete != null;
        item.child("trackInfo.btnDelete").onRelease = () => this.askDelete(item);
        item.child("trackPlaying.stopBtn").onRelease = () => {
            this.showPart(item, "trackInfo");
            this.player.stop();
        };
        item.child("trackDelete.btnDeleteNo").onRelease = () => this.showPart(item, "trackInfo");
        item.child("trackDelete.btnDeleteYes").onRelease = () => {
            this.showPart(item, "trackEmpty");
            this.onDelete(track);
        };
    }

    play(item, track) {
        if(this.player.isBusy) {
            return;
        }

        this.showPart(item, "trackPlaying");
        this.player.playTrack(track.id, () => this.showPart(item, "trackInfo"));
    }

    askDelete(item) {
        this.scene.tweens.add({
            targets: item.child("trackInfo"),
            alpha: 0,
            duration: MOVE_TIME,
            ease: "Quad.easeOut",
            onComplete: () => {
                if(item.child("trackInfo").visible) {
                    this.showPart(item, "trackDelete");
                }
            }
        });
    }
}
