import { ASSET_TYPES } from "../../assets/assetTypes.js";

const POSTCARD_PATH = "/shared/assets/postcards";
const POSTCARD_FONTS = ["cpCCFaceFront", "cpCCFaceFrontItal", "cpCCFaceFrontBoldItal", "cpComicSansBold", "cpPolitica"];
const TEXT_ORIGIN = { left: 0, center: 0.5, right: 1 };
const MAIL_SCENES = ["InterfaceMailScene", "InterfacePostcardsScene"];

export const POSTCARD_COST = 10;

export function preloadPostcards(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.JSON,
        name: "postcardData",
        paths: [`${POSTCARD_PATH}/postcards.json`]
    });

    for(const font of POSTCARD_FONTS) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.FONT,
            name: font,
            paths: [`/shared/assets/fonts/${font}.ttf`]
        });
    }
}

export function flattenCategories(categories, perPage) {
    const pages = [];
    for(const category of categories) {
        for(let index = 0; index < category.postcards.length; index += perPage) {
            pages.push({ title: category.name, postcards: category.postcards.slice(index, index + perPage) });
        }
    }

    return pages;
}

const POSTCARD_ROOMS = {
    book: "BookRoomScene",
    forts: "SnowFortsScene",
    cave: "CaveScene",
    berg: "IceBergScene",
    lake: "HiddenLakeScene",
    agentlobbysolo: "AgentLobbyScene",
    mtn: "SkiHillScene",
    stage: "StageScene",
    dojo: "DojoScene",
    lodge: "SkiLodgeScene",
    rink: "IceRinkScene",
    dance: "DanceClubScene",
    village: "SkiVillageScene",
    cove: "CoveScene"
};

function loadImage(scene, key, path, done, failed) {
    if(scene.textures.exists(key)) {
        done(key);
        return;
    }

    const onError = (file) => {
        if(file.key === key) {
            scene.load.off(`filecomplete-image-${key}`);
            failed();
        }
    };

    scene.load.once(`filecomplete-image-${key}`, () => {
        scene.load.off("loaderror", onError);
        done(key);
    });
    scene.load.on("loaderror", onError);
    scene.load.image(key, path);
    scene.load.start();
}

function isCurrent(holder, id) {
    return holder.active && holder.postcardId === id;
}

function setLoading(spinner, shown) {
    if(spinner) {
        spinner.visible = shown;
    }
}

function addCardText(scene, holder, field, value) {
    const style = { fontFamily: field.font, fontSize: `${field.size}px`, color: field.color, letterSpacing: field.spacing ?? 0 };
    const origin = TEXT_ORIGIN[field.align];
    const x = field.x + 4 + (field.w - 8) * origin;
    const text = scene.add.text(x, field.y, value, style);
    text.setOrigin(origin, 0);
    holder.add(text);
}

export function closeMailScenes(scene) {
    for(const key of MAIL_SCENES) {
        scene.sceneManager.stop(key);
    }
}

function addRoomButton(scene, holder, id, button, joinRoom) {
    loadImage(scene, `postcard_${id}_over`, `${POSTCARD_PATH}/${id}Over.webp`, (key) => {
        if(!isCurrent(holder, id)) {
            return;
        }

        const over = scene.add.image(button.x, button.y, key);
        over.setOrigin(0, 0);
        over.alpha = 0.001;
        over.setInteractive({ pixelPerfect: true, useHandCursor: true });
        holder.add(over);

        over.on("pointerover", () => {
            over.alpha = 1;
        });

        over.on("pointerout", () => {
            over.alpha = 0.001;
        });

        over.on("pointerup", () => {
            joinRoom(POSTCARD_ROOMS[button.room]);
            closeMailScenes(scene);
        });
    }, () => {});
}

export function drawPostcard(scene, holder, id, from, options = {}) {
    holder.removeAll(true);
    holder.postcardId = id;
    setLoading(options.loading, true);

    const meta = scene.cache.json.get("postcardData")[id];
    const failed = () => {
        if(!isCurrent(holder, id)) {
            return;
        }

        setLoading(options.loading, false);
        options.error?.();
    };

    if(meta == null) {
        failed();
        return;
    }

    loadImage(scene, `postcard_${id}`, `${POSTCARD_PATH}/${id}.webp`, (key) => {
        if(!isCurrent(holder, id)) {
            return;
        }

        const art = scene.add.image(meta.x, meta.y, key, "__BASE");
        art.setOrigin(0, 0);
        holder.add(art);
        setLoading(options.loading, false);

        if(meta.name) {
            addCardText(scene, holder, meta.name, from);
        }

        if(meta.details && options.details) {
            addCardText(scene, holder, meta.details, options.details);
        }

        if(meta.recipient) {
            addCardText(scene, holder, meta.recipient, options.recipient);
        }

        if(meta.button && options.joinRoom) {
            addRoomButton(scene, holder, id, meta.button, options.joinRoom);
        }
    }, failed);
}

export function drawPostcardThumb(scene, image, id, width, height, spinner) {
    image.visible = false;
    image.postcardId = id;
    setLoading(spinner, true);

    loadImage(scene, `postcard_${id}`, `${POSTCARD_PATH}/${id}.webp`, (key) => {
        if(!isCurrent(image, id)) {
            return;
        }

        const texture = scene.textures.get(key);
        if(!texture.has("icon")) {
            texture.add("icon", 0, 24, 24, 924, 636);
        }

        image.setTexture(key, "icon");
        image.setDisplaySize(width, height);
        image.visible = true;
        setLoading(spinner, false);
    }, () => {
        setLoading(spinner, false);
    });
}
