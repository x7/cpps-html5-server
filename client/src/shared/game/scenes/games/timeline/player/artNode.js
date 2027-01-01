import Phaser from "phaser";
import { toColor } from "./timelineMath.js";
import { TimelineNode } from "./timelineNode.js";

function tintImage(image, color) {
    const [red, green, blue, , addRed, addGreen, addBlue] = color;
    if(red + green + blue === 0) {
        image.setTint(toColor(addRed, addGreen, addBlue));
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    image.setTintMode(Phaser.TintModes.MULTIPLY);
    if(red === 1 && green === 1 && blue === 1) {
        image.clearTint();
        return;
    }

    image.setTint(toColor(red * 255, green * 255, blue * 255));
}

function needsOverlay([red, green, blue, , addRed, addGreen, addBlue]) {
    return (addRed !== 0 || addGreen !== 0 || addBlue !== 0) && red + green + blue > 0;
}

// stops thin lines between the tiles of a big picture
function hideTileEdges(frame) {
    if(frame.customData.edgesHidden) {
        return;
    }

    const halfWidth = 0.5 / frame.source.width;
    const halfHeight = 0.5 / frame.source.height;
    frame.u0 += halfWidth;
    frame.u1 -= halfWidth;
    frame.v0 -= halfHeight;
    frame.v1 += halfHeight;
    frame.customData.edgesHidden = true;
}

export class ArtNode extends TimelineNode {
    constructor(scene, parent, key) {
        super(scene, parent);
        this.images = [];
        this.overlays = [];
        this.setKey(key);
    }

    setKey(key) {
        if(key === this.key) {
            return;
        }

        this.key = key;
        this.inner.removeAll(true);
        this.overlays = [];
        this.images = this.tiles.map(([frame, x, y, , , resolution]) => this.addImage(x, y, frame, 1 / resolution));
        if(this.images.length > 1) {
            this.images.forEach((image) => hideTileEdges(image.frame));
        }

        this.refreshColor();
    }

    get tiles() {
        return this.data.pieces[this.key] ?? [];
    }

    addImage(x, y, frame, scale) {
        const image = this.scene.make.image({ x: x, y: y, key: this.data.atlasKey, frame: frame, add: false });
        image.setOrigin(0, 0);
        image.setScale(scale);
        image.vertexRoundMode = "off"; // rounding leaves gaps between tiles
        this.inner.add(image);

        return image;
    }

    getLocalBounds() {
        const boundsKey = this.key.startsWith("m") ? this.key.split("_")[0] : this.key;
        const bounds = this.data.bounds?.[boundsKey];
        if(bounds == null) {
            return null;
        }

        const [left, top, right, bottom] = bounds;

        return { left: left, top: top, right: right, bottom: bottom };
    }

    setGridScale(scaleX, scaleY, [gridLeft, gridTop, gridRight, gridBottom]) {
        const bounds = this.getLocalBounds();
        if(this.tiles.length === 0 || bounds == null) {
            return;
        }

        const [frame, x, y, width, height, resolution] = this.tiles[0];
        const left = x - (bounds.left - bounds.left * scaleX);
        const top = y - (bounds.top - bounds.top * scaleY);
        const right = x + width + (bounds.right * scaleX - bounds.right);
        const bottom = y + height + (bounds.bottom * scaleY - bounds.bottom);
        const insets = [gridLeft - x, x + width - gridRight, gridTop - y, y + height - gridBottom].map((inset) => inset * resolution);
        const slice = new Phaser.GameObjects.NineSlice(this.scene, left, top, this.data.atlasKey, frame, (right - left) * resolution, (bottom - top) * resolution, ...insets);
        slice.setOrigin(0, 0);
        slice.setScale(1 / resolution);

        this.inner.removeAll(true);
        this.inner.add(slice);
        this.overlays = [];
        this.images = [slice];
        this.refreshColor();
    }

    refreshColor() {
        const color = this.getColor();
        for(const image of this.images) {
            tintImage(image, color);
        }

        for(const overlay of this.overlays) {
            overlay.destroy();
        }

        this.overlays = needsOverlay(color) ? this.images.map((image) => this.addOverlay(image, color)) : [];
    }

    addOverlay(image, color) {
        const overlay = this.addImage(image.x, image.y, image.frame.name, image.scaleX);
        overlay.setTint(toColor(color[4], color[5], color[6]));
        overlay.setTintMode(Phaser.TintModes.FILL);
        overlay.setBlendMode(Phaser.BlendModes.ADD);

        return overlay;
    }
}
