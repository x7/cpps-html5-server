import { useEffect, useRef } from "react";
import playerColors from "../../modern/game/gamedata/interfaces/playerColors.json";
import { PAPER_DOLL } from "../../modern/game/scenes/interfaces/playercard/playerCardData.js";
import { WORLD_SLOTS } from "../../modern/game/penguin/penguinClothing.js";

const CLOTHING = "/modern/assets/clothing";

const PUFFLES = "/modern/assets/puffles/paper";
const CARDS = "/shared/assets/ninjaprogress/cards";

const SHEETS = {
    playercard: "/modern/assets/interfaces/playercard/playercard-0.webp"
};

const FRAMES = {
    body: { sheet: "playercard", x: 1001, y: 317, width: 270, height: 259 },
    outline: { sheet: "playercard", x: 1001, y: 0, width: 281, height: 315 }
};

const COLOR_IDS = {
    blue: 1, green: 2, pink: 3, black: 4, red: 5, orange: 6, yellow: 7, purple: 8, brown: 9,
    peach: 10, darkgreen: 11, lightblue: 12, lime: 13, gray: 14, aqua: 15, arctic: 16, lavender: 17
};

const MAX_KEPT = 200;
const images = new Map();
const rendered = new Map();

function keep(cache, key, create) {
    const value = cache.get(key) ?? create();
    cache.delete(key);
    cache.set(key, value);
    if(cache.size > MAX_KEPT) {
        cache.delete(cache.keys().next().value);
    }

    return value;
}

function loadImage(src) {
    return keep(images, src, () => new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);
        image.src = src;
    }));
}

function loadSheet(name) {
    return loadImage(SHEETS[name]);
}

async function loadItem(folder, id) {
    if(!id) {
        return null;
    }

    const response = await fetch(`${CLOTHING}/${folder}/${id}.json`);
    if(!response.ok) {
        return null;
    }

    const atlas = (await response.json()).textures[0];
    const image = await loadImage(`${CLOTHING}/${folder}/${atlas.image}`);
    if(image == null) {
        return null;
    }

    return { image, frame: atlas.frames[0] };
}

function getPenguinColor(color) {
    const id = COLOR_IDS[String(color).toLowerCase()] ?? color;
    const hex = playerColors[id];
    if(hex == null) {
        return "#" + playerColors[5].slice(2);
    }

    return "#" + hex.slice(2);
}

function makeCanvas(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));

    return canvas;
}

function drawFrame(context, image, frame, x, y) {
    context.drawImage(image, frame.x, frame.y, frame.width, frame.height, x, y, frame.width, frame.height);
}

function shrink(source, width, height) {
    let current = source;
    while(current.width / 2 >= width) {
        const half = makeCanvas(current.width / 2, current.height / 2);
        const context = half.getContext("2d");
        context.imageSmoothingQuality = "high";
        context.drawImage(current, 0, 0, half.width, half.height);
        current = half;
    }

    return current;
}

function drawItem(context, item, x, y, scale = 1) {
    const { frame, sourceSize, spriteSourceSize } = item.frame;
    const left = x + (spriteSourceSize.x - sourceSize.w / 2) * scale;
    const top = y + (spriteSourceSize.y - sourceSize.h / 2) * scale;

    context.drawImage(item.image, frame.x, frame.y, frame.w, frame.h, left, top, frame.w * scale, frame.h * scale);
}

function renderBody(image, color) {
    const outline = FRAMES.outline;
    const canvas = makeCanvas(outline.width, outline.height);
    const context = canvas.getContext("2d");

    drawFrame(context, image, FRAMES.body, PAPER_DOLL.body.x - PAPER_DOLL.outline.x, PAPER_DOLL.body.y - PAPER_DOLL.outline.y);
    context.globalCompositeOperation = "source-in";
    context.fillStyle = getPenguinColor(color);
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = "source-over";
    drawFrame(context, image, outline, 0, 0);

    return canvas;
}

async function renderPenguin(penguin) {
    const doll = PAPER_DOLL;
    const sheet = await loadSheet("playercard");
    const photo = penguin.background ? await loadImage(`${CLOTHING}/photos/${penguin.background}.webp`) : null;
    const items = await Promise.all(WORLD_SLOTS.map((slot) => loadItem("paper", penguin[slot])));
    const pin = await loadItem("icons", penguin.pin);

    const canvas = makeCanvas(doll.crop.size, doll.crop.size);
    const context = canvas.getContext("2d");
    context.translate(-doll.crop.x, -doll.crop.y);

    if(photo != null) {
        context.drawImage(photo, doll.photo.x, doll.photo.y);
    }

    context.drawImage(renderBody(sheet, penguin.color), doll.outline.x, doll.outline.y);
    for(const item of items) {
        if(item != null) {
            drawItem(context, item, doll.origin.x, doll.origin.y);
        }
    }

    if(pin != null) {
        drawItem(context, pin, doll.pin.x, doll.pin.y, doll.pin.scale);
    }

    return canvas;
}

function getPenguinKey(penguin) {
    return [penguin.color, penguin.background, ...WORLD_SLOTS.map((slot) => penguin[slot]), penguin.pin].join(",");
}

function renderMissingIcon() {
    const canvas = makeCanvas(100, 100);
    const context = canvas.getContext("2d");
    context.strokeStyle = "#c8281e";
    context.lineWidth = 14;
    context.lineCap = "round";
    context.moveTo(28, 28);
    context.lineTo(72, 72);
    context.moveTo(72, 28);
    context.lineTo(28, 72);
    context.stroke();

    return canvas;
}

async function renderIcon(id) {
    const item = await loadItem("icons", id);
    if(item == null) {
        return renderMissingIcon();
    }

    return cropSquare(item.image, item.frame.frame);
}

function cropSquare(image, frame) {
    const side = Math.max(frame.w, frame.h);
    const canvas = makeCanvas(side, side);
    canvas.getContext("2d").drawImage(image, frame.x, frame.y, frame.w, frame.h, (side - frame.w) / 2, (side - frame.h) / 2, frame.w, frame.h);

    return canvas;
}

function getArt(key, render) {
    return keep(rendered, key, render);
}

function ArtCanvas({ artKey, render, size, fill }) {
    const ref = useRef(null);

    useEffect(() => {
        let cancelled = false;
        getArt(artKey, render).then((art) => {
            const canvas = ref.current;
            if(cancelled || canvas == null) {
                return;
            }

            const side = Math.round(size * (window.devicePixelRatio || 1));
            canvas.width = side;
            canvas.height = side;
            const context = canvas.getContext("2d");
            context.imageSmoothingQuality = "high";
            context.drawImage(shrink(art, side, side), 0, 0, side, side);
        });

        return () => {
            cancelled = true;
        };
    }, [artKey, size]);

    return <canvas ref={ref} className="art" style={fill ? null : { width: size, height: size }} />;
}

export function ItemIcon({ id, size }) {
    return <ArtCanvas artKey={"icon:" + id} render={() => renderIcon(id)} size={size} />;
}

async function renderPuffle(id, name) {
    const color = name.split(" ")[0].toLowerCase();
    const atlas = (await (await fetch(`${PUFFLES}/pufflepaper.json`)).json()).textures[0];
    const findFrame = (frameName) => atlas.frames.find(({ filename }) => filename === `paper/${frameName}`);
    const puffle = findFrame(color + id) ?? findFrame(color);
    if(puffle == null) {
        return renderMissingIcon();
    }

    return cropSquare(await loadImage(`${PUFFLES}/${atlas.image}`), puffle.frame);
}

export function RewardIcon({ reward, size }) {
    if(reward.kind === "items") {
        return <ItemIcon id={reward.id} size={size} />;
    }

    if(reward.kind === "puffles") {
        return <ArtCanvas artKey={"puffle:" + reward.id} render={() => renderPuffle(reward.id, reward.name)} size={size} />;
    }

    return <img className="art" src={`${CARDS}/${reward.id}.webp`} alt="" width={size} height={size} />;
}

async function renderRoomPin(id) {
    const item = await loadItem("icons", id);
    if(item == null) {
        return renderMissingIcon();
    }

    const { sourceSize } = item.frame;
    const canvas = makeCanvas(sourceSize.w, sourceSize.h);
    drawItem(canvas.getContext("2d"), item, sourceSize.w / 2, sourceSize.h / 2);

    return canvas;
}

export function RoomPin({ id }) {
    return <ArtCanvas artKey={"room-pin:" + id} render={() => renderRoomPin(id)} size={200} fill />;
}

export function Penguin({ penguin, size, fill }) {
    return <ArtCanvas artKey={getPenguinKey(penguin)} render={() => renderPenguin(penguin)} size={size} fill={fill} />;
}

async function renderHead(penguin) {
    const body = await renderPenguin({ ...penguin, background: 0, pin: 0 });
    const canvas = makeCanvas(260, 260);
    canvas.getContext("2d").drawImage(body, -75, -20);

    return canvas;
}

export function PenguinHead({ penguin, size }) {
    return <span className="head"><ArtCanvas artKey={"head:" + getPenguinKey(penguin)} render={() => renderHead(penguin)} size={size} /></span>;
}

export function StandingPenguin({ penguin, size, fill }) {
    return <Penguin penguin={{ ...penguin, background: 0, pin: 0 }} size={size} fill={fill} />;
}
