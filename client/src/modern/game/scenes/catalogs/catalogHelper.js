import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { animationExist, createAnimation } from "../../../../shared/animations/animations";

export function turnCatalogPage(scene, pages, amount) {
    goToCatalogPage(scene, pages, scene.catalogPage + amount);
}

export function goToCatalogPage(scene, pages, page) {
    if(page < 0 || page >= pages.length) {
        return;
    }

    for(const object of pages[scene.catalogPage]) {
        object.visible = false;
    }

    for(const object of pages[page]) {
        object.visible = true;
    }

    scene.catalogPage = page;
}

export function showCatalogSecret(secrets, secret) {
    hideCatalogSecrets(secrets);

    for(const object of secrets[secret]) {
        object.visible = true;
    }
}

export function hideCatalogSecrets(secrets) {
    for(const secret of Object.values(secrets)) {
        for(const object of secret) {
            object.visible = false;
        }
    }
}

export function selectCatalogColour(container, colour) {
    for(const object of container.list) {
        object.visible = object.name === colour;
    }

    container.colour = colour;
}

export function selectCatalogHoodie(container, colour, design) {
    container.hoodieColour = colour ?? container.hoodieColour;
    container.hoodieDesign = design ?? container.hoodieDesign;
    selectCatalogColour(container, `${container.hoodieColour}_${container.hoodieDesign}`);
}

export function addCatalogPrice(scene, button, price) {
    const text = scene.add.text(button.x + button.displayWidth * 0.57, button.y + button.displayHeight / 2, String(price), {
        fontFamily: "cpBurbankSmallBold",
        fontSize: "22px",
        color: "#332611"
    });
    text.setOrigin(0.5, 0.5);
    text.visible = button.visible;

    return text;
}

const TAG_INSET_X = 3;
const TAG_INSET_Y = 3;

export function loadCatalogTagIcons(scene) {
    for(const name of ["member_tag_left", "member_tag_right"]) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.IMAGE,
            name: name,
            paths: [`assets/catalogs/${name}.png`]
        });
    }
}

export function addCatalogTagIcons(scene, groups, memberButtons, otherButtons) {
    for(const button of memberButtons) {
        addTagIcon(scene, groups, button, "member_tag_left", button.x - button.width / 2 + TAG_INSET_X, 0);
        addTagIcon(scene, groups, button, "member_tag_right", button.x + button.width / 2 - TAG_INSET_X, 1);
    }

    for(const button of otherButtons) {
        addTagIcon(scene, groups, button, "member_tag_right", button.x + button.width / 2 - TAG_INSET_X, 1);
    }
}

function addTagIcon(scene, groups, button, key, x, originX) {
    const icon = scene.add.image(x, button.y, key);
    icon.setOrigin(originX, 0.5);
    icon.setScale((button.height - TAG_INSET_Y * 2) / icon.height);
    icon.visible = button.visible;
    scene.children.moveAbove(icon, button);

    for(const group of groups) {
        if(group.includes(button)) {
            group.push(icon);
        }
    }
}

const SECRET_STARS_X = -52;
const SECRET_STARS_Y = -64;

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
        createAnimation({
            scene: scene,
            logicalAnimationKey: `secretstars_${variant}`,
            phaserAnimationKey: key,
            textureKey: "secretstars",
            framePrefix: `secretstars/${variant}/`,
            frames: Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
            frameRate: 24,
            repeat: -1
        });
    }

    const stars = scene.add.sprite(button.x + SECRET_STARS_X, button.y + SECRET_STARS_Y, "secretstars", `secretstars/${variant}/0001`);
    stars.setOrigin(0, 0);
    stars.visible = false;
    scene.children.moveAbove(stars, button);

    const hide = () => {
        stars.stop();
        stars.visible = false;
    };

    button.on("pointerover", () => {
        stars.visible = true;
        stars.play(key);
    });
    button.on("pointerout", hide);
    button.on("pointerup", hide);

    return stars;
}

export { buyItem as buyCatalogItem, buyIglooItem, buyPowerCards } from "../prompt/buyItemHelper";
