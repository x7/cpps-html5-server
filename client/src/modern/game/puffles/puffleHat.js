import { loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";
import { loadPuffleJson } from "./puffleHelper";

const HATS_PATH = "assets/puffles/hats";
const ART_MIDDLE = 160;
const ART_SCALE = 0.5;

export function loadPuffleHat(scene, hatId, callback) {
    const key = `puffle_hat_${hatId}`;
    loadClothingTexture(scene, key, `${HATS_PATH}/${hatId}.json`, HATS_PATH, () => callback(key));
}

export class PuffleHat {
    constructor(scene, hatId, trackName, onLoaded) {
        this.back = this.createPart(scene);
        this.front = this.createPart(scene);
        this.poses = null;

        loadPuffleJson(scene, "puffle_hat_track", `${HATS_PATH}/track.json`, (tracks) => {
            loadPuffleHat(scene, hatId, (texture) => {
                if(!this.front.active) {
                    return;
                }

                this.poses = tracks[trackName];
                this.back.setTexture(texture);
                this.front.setTexture(texture);
                onLoaded?.();
            });
        });
    }

    createPart(scene) {
        const part = scene.add.image(0, 0, "__DEFAULT");
        part.visible = false;

        return part;
    }

    show(puffleFrame, x = 0, y = 0) {
        const place = this.getPlace(puffleFrame);
        this.showPart(this.back, "back", place, x, y);
        this.showPart(this.front, "front", place, x, y);
    }

    hide() {
        this.back.visible = false;
        this.front.visible = false;
    }

    getPlace(puffleFrame) {
        if(this.poses == null) {
            return null;
        }

        const [pose, tick] = puffleFrame.split("/").pop().split(";").map(Number);
        const places = this.poses[Math.min(pose, this.poses.length - 1)];

        return places[(tick - 1) % places.length];
    }

    showPart(part, name, place, x, y) {
        const frame = place == null ? null : this.getViewFrame(part.texture, name, place.view);
        part.visible = frame != null;
        if(frame == null) {
            return;
        }

        part.setFrame(frame);
        part.setDisplayOrigin(ART_MIDDLE, ART_MIDDLE);
        part.setPosition(x + place.x, y + place.y);
        part.setScale(place.scaleX * ART_SCALE, place.scaleY * ART_SCALE);
        part.setAngle(place.angle);
    }

    getViewFrame(texture, name, view) {
        const frame = `${name}/${view}`;

        return texture.has(frame) ? frame : null;
    }

    setDepth(puffleDepth) {
        this.back.setDepth(puffleDepth - 0.1);
        this.front.setDepth(puffleDepth + 0.1);
    }

    destroy() {
        this.back.destroy();
        this.front.destroy();
    }
}
