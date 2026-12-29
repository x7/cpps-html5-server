import Phaser from "phaser";
import { setContainerInput } from "../scenes/buttonHelper.js";

export function goToCatalogPage(scene, page) {
    scene.catalogPages[scene.catalogPage].visible = false;
    scene.catalogPages[page].visible = true;
    scene.catalogPage = page;
    scene.catalogVars = {};

    for(const clip of Object.values(scene.catalogClips)) {
        if(clip.page !== page) {
            continue;
        }

        clip.visits = 0;
        showClipFrame(clip, 1);
    }

    refreshCatalogInput(scene);
}

export function createCatalogClip(page, frames) {
    const clip = { page, frames, current: 1, visits: 0 };
    showClipFrame(clip, 1);

    return clip;
}

export function setCatalogClipFrame(scene, clip, frame) {
    if(frame < 1 || frame > clip.frames.length) {
        return;
    }

    if(frame > 1) {
        clip.visits++;
    }

    showClipFrame(clip, frame);
    refreshCatalogInput(scene);
}

export function stepCatalogClip(scene, clip, step) {
    setCatalogClipFrame(scene, clip, clip.current + step);
}

function showClipFrame(clip, frame) {
    for(let index = 0; index < clip.frames.length; index++) {
        clip.frames[index].visible = index + 1 === frame;
    }

    clip.current = frame;
}

export function refreshCatalogInput(scene) {
    for(const page of scene.catalogPages) {
        setContainerInput(page, page.visible);
    }
}

export function addCatalogButtonStates(button, image, frame) {
    button.on("pointerover", () => {
        setButtonFrame(image, `${frame}Over`);
    });

    button.on("pointerout", () => {
        setButtonFrame(image, frame);
    });

    button.on("pointerdown", () => {
        setButtonFrame(image, `${frame}Down`);
    });

    button.on("pointerup", () => {
        setButtonFrame(image, `${frame}Over`);
    });
}

function setButtonFrame(image, frame) {
    image.visible = image.texture.has(frame);
    if(image.visible) {
        image.setFrame(frame);
    }
}

export function setCatalogHitArea(scene, button, frame, scale) {
    const mask = getHitMask(scene, frame);

    button.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, button.width, button.height),
        hitAreaCallback: (area, x, y) => {
            if(!Phaser.Geom.Rectangle.Contains(area, x, y)) {
                return false;
            }

            const position = Math.floor(y / scale) * mask.width + Math.floor(x / scale);

            return mask.alpha[position * 4 + 3] > 0;
        },
        useHandCursor: true
    });
}

function getHitMask(scene, name) {
    const frame = scene.textures.getFrame(name.split("/")[0], name);
    const { cutX, cutY, cutWidth, cutHeight, realWidth: width, realHeight: height } = frame;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(frame.source.image, cutX, cutY, cutWidth, cutHeight, frame.x, frame.y, cutWidth, cutHeight);

    return { width, alpha: context.getImageData(0, 0, width, height).data };
}
