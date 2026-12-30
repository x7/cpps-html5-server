import { getColorTint } from "../../../penguin/penguinClothing";
import { isMascot } from "../../../../../shared/game/penguin/mascots.js";
import { PAPER_DOLL } from "../playercard/playerCardData";
import { getPaperSlots } from "../playercard/playerCardDoll";

const avatars = new Map();
const atlases = new Map();

export function setAvatar(scene, image, player, size, photo) {
    if(image.avatarId !== player.id) {
        image.setTexture("friends", `friends/penguin${size}`);
        fitAvatar(image, 1);
    }

    const scale = image.parentContainer.getWorldTransformMatrix().scaleX;
    image.avatarId = player.id;
    loadFriendAvatar(scene.textures, player, Math.round(size * scale), photo).then((key) => {
        if(!image.active || image.avatarId !== player.id) {
            return;
        }

        image.setTexture(key);
        fitAvatar(image, scale);
    });
}

export function fitAvatar(image, scale) {
    image.setScale(1 / scale);
    if(image.cropBox == null) {
        return;
    }

    const box = image.cropBox;
    const left = Math.ceil(box.x * scale);
    const top = Math.ceil(box.y * scale);
    const right = Math.floor((box.x + box.width) * scale);
    const bottom = Math.floor((box.y + box.height) * scale);
    image.setCrop(left, top, right - left, bottom - top);
}

export function loadFriendAvatar(textures, player, size, photo) {
    const items = Object.values(player.items ?? {}).join("_");
    const key = `friendavatar_${player.id}_${size}_${photo}_${player.color}_${items}`;
    if(avatars.has(key)) {
        return avatars.get(key);
    }

    const promise = renderAvatar(player, size, photo).then((canvas) => {
        textures.addCanvas(key, canvas);
        return key;
    });
    avatars.set(key, promise);

    return promise;
}

async function renderAvatar(player, size, photo) {
    const items = player.items ?? {};
    const mascot = isMascot(player.username ?? "");
    const card = await loadAtlas("assets/interfaces/playercard/playercard.json");

    const pending = [];
    for(const slot of getPaperSlots(items, mascot)) {
        if(items[slot]) {
            pending.push(getSprite("paper", items[slot]));
        }
    }

    const clothes = await Promise.all(pending);

    let pin = null;
    let background = null;
    if(photo && items.pin) {
        pin = await getSprite("icons", items.pin);
    }

    if(photo && items.background) {
        background = await loadImage(`assets/clothing/photos/${items.background}.webp`);
    }

    const { crop, body, outline, origin } = PAPER_DOLL;
    const canvas = createCanvas(crop.size);
    const context = canvas.getContext("2d");
    context.translate(-crop.x, -crop.y);

    if(background) {
        context.drawImage(background, PAPER_DOLL.photo.x, PAPER_DOLL.photo.y);
    }

    if(!mascot) {
        context.drawImage(tint(card.get("playercard/body"), getColorTint(player.color)), body.x, body.y);
        draw(context, card.get("playercard/outline"), outline.x, outline.y);
    }

    for(const sprite of clothes) {
        draw(context, sprite, origin.x, origin.y, 0.5);
    }

    draw(context, pin, PAPER_DOLL.pin.x, PAPER_DOLL.pin.y, 0.5, PAPER_DOLL.pin.scale);

    const avatar = createCanvas(size);
    const avatarContext = avatar.getContext("2d");
    avatarContext.imageSmoothingQuality = "high";
    avatarContext.drawImage(canvas, 0, 0, size, size);

    return avatar;
}

async function getSprite(folder, id) {
    const atlas = await loadAtlas(`assets/clothing/${folder}/${id}.json`);
    return atlas.get(`${folder}/${id}`);
}

function loadAtlas(path) {
    if(!atlases.has(path)) {
        atlases.set(path, fetchAtlas(path));
    }

    return atlases.get(path);
}

async function fetchAtlas(path) {
    const sprites = new Map();
    const result = await fetch(path);
    if(!result.ok) {
        return sprites;
    }

    const json = await result.json();
    const direction = path.substring(0, path.lastIndexOf("/"));
    for(const texture of json.textures) {
        const image = await loadImage(`${direction}/${texture.image}`);
        if(!image) {
            continue;
        }

        for(const data of texture.frames) {
            sprites.set(data.filename, { img: image, data });
        }
    }

    return sprites;
}

function loadImage(url) {
    return new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);
        image.src = url;
    });
}

function draw(context, sprite, x, y, origin = 0, scale = 1) {
    if(!sprite) {
        return;
    }

    const frame = sprite.data.frame;
    const trim = sprite.data.spriteSourceSize;
    const source = sprite.data.sourceSize;

    const left = x + (trim.x - origin * source.w) * scale;
    const top = y + (trim.y - origin * source.h) * scale;
    context.drawImage(sprite.img, frame.x, frame.y, frame.w, frame.h, left, top, frame.w * scale, frame.h * scale);
}

function tint(sprite, color) {
    const { w: width, h: height } = sprite.data.sourceSize;
    const canvas = createCanvas(width, height);
    const context = canvas.getContext("2d");
    draw(context, sprite, 0, 0);

    context.globalCompositeOperation = "source-in";
    context.fillStyle = "#" + color.toString(16).padStart(6, "0");
    context.fillRect(0, 0, width, height);

    return canvas;
}

function createCanvas(width, height = width) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    return canvas;
}
