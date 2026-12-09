import { WORLD_SLOTS, getColorTint } from "../../../penguin/penguinClothing";
import { PAPER_DOLL } from "../playercard/playerCardData";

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

function loadFriendAvatar(textures, player, size, photo) {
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
    const card = await loadAtlas("assets/interfaces/playercard/playercard.json");

    const pending = [];
    for(const slot of WORLD_SLOTS) {
        if(items[slot]) {
            pending.push(getSprite("paper", items[slot]));
        }
    }

    const clothes = await Promise.all(pending);

    let pin = null;
    let bg = null;
    if(photo && items.pin) {
        pin = await getSprite("icons", items.pin);
    }

    if(photo && items.background) {
        bg = await loadImage(`assets/clothing/photos/${items.background}.webp`);
    }

    const { crop, body, outline, origin } = PAPER_DOLL;
    const buf = createCanvas(crop.size);
    const ctx = buf.getContext("2d");
    ctx.translate(-crop.x, -crop.y);

    if(bg) {
        ctx.drawImage(bg, PAPER_DOLL.photo.x, PAPER_DOLL.photo.y);
    }

    ctx.drawImage(tint(card.get("playercard/body"), getColorTint(player.color)), body.x, body.y);
    draw(ctx, card.get("playercard/outline"), outline.x, outline.y);
    for(const sprite of clothes) {
        draw(ctx, sprite, origin.x, origin.y, 0.5);
    }

    draw(ctx, pin, PAPER_DOLL.pin.x, PAPER_DOLL.pin.y, 0.5, PAPER_DOLL.pin.scale);

    const out = createCanvas(size);
    const outCtx = out.getContext("2d");
    outCtx.imageSmoothingQuality = "high";
    outCtx.drawImage(buf, 0, 0, size, size);

    return out;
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
    const res = await fetch(path);
    if(!res.ok) {
        return sprites;
    }

    const json = await res.json();
    const dir = path.substring(0, path.lastIndexOf("/"));
    for(const texture of json.textures) {
        const img = await loadImage(`${dir}/${texture.image}`);
        if(!img) {
            continue;
        }

        for(const data of texture.frames) {
            sprites.set(data.filename, { img, data });
        }
    }

    return sprites;
}

function loadImage(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = url;
    });
}

function draw(ctx, sprite, x, y, origin = 0, scale = 1) {
    if(!sprite) {
        return;
    }

    const frame = sprite.data.frame;
    const trim = sprite.data.spriteSourceSize;
    const src = sprite.data.sourceSize;

    const left = x + (trim.x - origin * src.w) * scale;
    const top = y + (trim.y - origin * src.h) * scale;
    ctx.drawImage(sprite.img, frame.x, frame.y, frame.w, frame.h, left, top, frame.w * scale, frame.h * scale);
}

function tint(sprite, color) {
    const { w, h } = sprite.data.sourceSize;
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext("2d");
    draw(ctx, sprite, 0, 0);

    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = "#" + color.toString(16).padStart(6, "0");
    ctx.fillRect(0, 0, w, h);

    return canvas;
}

function createCanvas(width, height = width) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    return canvas;
}
