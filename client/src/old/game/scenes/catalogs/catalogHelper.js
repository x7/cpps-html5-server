import Phaser from 'phaser';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { animationExist, createAnimation } from '../../../../shared/animations/animations.js';
import { displayError } from '../error/errorHelper.js';
import { ITEM_NOT_AVAILABLE } from '../error/errorTypes.js';

const SECRET_STARS_X = -52;
const SECRET_STARS_Y = -64;
const SECRET_STARS_FRAMES = 50;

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
    for(let idx = 0; idx < clip.frames.length; idx++) {
        clip.frames[idx].visible = idx + 1 === frame;
    }

    clip.current = frame;
}

export function refreshCatalogInput(scene) {
    for(const page of scene.catalogPages) {
        setContainerInput(page, page.visible);
    }
}

function setContainerInput(container, enabled) {
    for(const child of container.list) {
        const shown = enabled && child.visible;
        if(child.input) {
            child.input.enabled = shown;
        }

        if(child.list) {
            setContainerInput(child, shown);
        }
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

            const pos = Math.floor(y / scale) * mask.width + Math.floor(x / scale);

            return mask.alpha[pos * 4 + 3] > 0;
        },
        useHandCursor: true
    });
}

function getHitMask(scene, name) {
    const frame = scene.textures.getFrame(name.split("/")[0], name);
    const width = frame.cutWidth;
    const height = frame.cutHeight;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(frame.source.image, frame.cutX, frame.cutY, width, height, 0, 0, width, height);

    return { width, alpha: ctx.getImageData(0, 0, width, height).data };
}

export function loadCatalogSecretStars(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: "secretstars",
        paths: ["assets/catalogs/secretstars/secretstars.json"]
    });
}

export function addCatalogSecretStars(scene, button, variant = "default") {
    const key = `secretstars_${variant}_play`;
    if(!animationExist(scene, key)) {
        createSecretStarsAnimation(scene, variant, key);
    }

    const x = button.x + button.width / 2 + SECRET_STARS_X;
    const y = button.y + button.height / 2 + SECRET_STARS_Y;
    const stars = scene.add.sprite(x, y, "secretstars", `secretstars/${variant}/0001`);
    stars.setOrigin(0, 0);
    stars.visible = false;

    const parent = button.parentContainer;
    parent.addAt(stars, parent.getIndex(button) + 1);

    button.on("pointerover", () => {
        stars.visible = true;
        stars.play(key);
    });

    button.on("pointerout", () => {
        hideSecretStars(stars);
    });

    button.on("pointerup", () => {
        hideSecretStars(stars);
    });
}

function createSecretStarsAnimation(scene, variant, key) {
    const frames = [];
    for(let i = 1; i <= SECRET_STARS_FRAMES; i++) {
        frames.push(String(i).padStart(4, "0"));
    }

    createAnimation({
        scene: scene,
        logicalAnimationKey: `secretstars_${variant}`,
        phaserAnimationKey: key,
        textureKey: "secretstars",
        framePrefix: `secretstars/${variant}/`,
        frames: frames,
        frameRate: 24,
        repeat: -1
    });
}

function hideSecretStars(stars) {
    stars.stop();
    stars.visible = false;
}

export function buyCatalogItem() {
    displayError({ key: ITEM_NOT_AVAILABLE });
}
