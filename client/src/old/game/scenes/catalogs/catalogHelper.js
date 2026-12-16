import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { animationExist, createAnimation } from '../../../../shared/animations/animations.js';

export {
    goToCatalogPage,
    createCatalogClip,
    setCatalogClipFrame,
    stepCatalogClip,
    refreshCatalogInput,
    addCatalogButtonStates,
    setCatalogHitArea
} from '../../../../shared/game/catalogs/catalogPageHelper.js';
export { buyItem as buyCatalogItem, buyIglooItem } from '../prompt/buyItemHelper.js';

const STARS_LEFT = 52;
const STARS_UP = 64;
const STARS_FRAMES = 50;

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

    const middleX = button.x + button.width / 2;
    const middleY = button.y + button.height / 2;
    const stars = scene.add.sprite(middleX - STARS_LEFT, middleY - STARS_UP, "secretstars", `secretstars/${variant}/0001`);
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
    for(let frame = 1; frame <= STARS_FRAMES; frame++) {
        frames.push(String(frame).padStart(4, "0"));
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
