import { getBounds } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { createPaperDoll } from "../playercard/playerCardDoll.js";
import { PAPER_DOLL } from "../playercard/playerCardData.js";

// fills a square of the widget with the penguin that made the track

export class PenguinPicture {
    constructor(scene, visiblePart) {
        this.scene = scene;
        this.visiblePart = visiblePart;
        this.track = null;
        this.doll = null;
        this.holder = scene.add.container(0, 0);
    }

    show(track) {
        if(track === this.track) {
            return;
        }

        this.track = track;
        this.holder.removeAll(true);
        if(track == null) {
            return;
        }

        // the room loads the clothes, its stage screen shows the same ones
        this.doll = createPaperDoll(this.scene.sceneManager.getCurrentScene(), track.username, track.look);
        this.doll.setPosition(-PAPER_DOLL.crop.x, -PAPER_DOLL.crop.y);
        this.holder.add(this.doll);
    }

    place(clip) {
        this.holder.setVisible(clip != null);
        if(clip == null) {
            return;
        }

        const { stageScale } = this.scene.ui;
        const [left, top, right] = getBounds(clip);
        this.holder.setPosition(left * stageScale, top * stageScale);
        this.holder.setScale((right - left) * stageScale / PAPER_DOLL.crop.size);
        if(this.track != null) {
            this.cutBottom();
        }
    }

    cutBottom() {
        const [body, outline, items] = this.doll.list;
        const bottom = PAPER_DOLL.crop.y + PAPER_DOLL.crop.size * this.visiblePart;
        for(const image of [body, outline, ...items.list]) {
            image.setCrop(0, 0, image.width, Math.max(0, bottom - image.y + image.displayOriginY));
        }
    }
}
