import { useEffect, useRef } from "react";
import playerColors from "../../modern/game/gamedata/interfaces/playerColors.json";

const SHEETS = {
    playercard: "/modern/assets/interfaces/playercard/playercard-0.webp",
    moderator: "/modern/assets/interfaces/moderator/moderator-0.webp"
};

const FRAMES = {
    body: { sheet: "playercard", x: 1001, y: 317, width: 270, height: 259 },
    outline: { sheet: "playercard", x: 1001, y: 0, width: 281, height: 315 },
    badge: { sheet: "moderator", x: 580, y: 848, width: 174, height: 173 }
};

const COLOR_IDS = {
    blue: 1, green: 2, pink: 3, black: 4, red: 5, orange: 6, yellow: 7, purple: 8, brown: 9,
    peach: 10, darkgreen: 11, lightblue: 12, lime: 13, gray: 14, aqua: 15, arctic: 16, lavender: 17
};

const sheets = new Map();
const rendered = new Map();

function loadSheet(name) {
    if(!sheets.has(name)) {
        sheets.set(name, new Promise((resolve) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.src = SHEETS[name];
        }));
    }

    return sheets.get(name);
}

export function getColorName(color) {
    for(const name in COLOR_IDS) {
        if(COLOR_IDS[name] === color) {
            return name;
        }
    }

    return String(color);
}

export function getPenguinColor(color) {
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

async function renderPenguin(color) {
    const image = await loadSheet("playercard");
    const outline = FRAMES.outline;
    const canvas = makeCanvas(outline.width, outline.height);
    const context = canvas.getContext("2d");

    drawFrame(context, image, FRAMES.body, 6, 3);
    context.globalCompositeOperation = "source-in";
    context.fillStyle = getPenguinColor(color);
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = "source-over";
    drawFrame(context, image, outline, 0, 0);

    return canvas;
}

async function renderBadge() {
    const image = await loadSheet("moderator");
    const canvas = makeCanvas(FRAMES.badge.width, FRAMES.badge.height);
    drawFrame(canvas.getContext("2d"), image, FRAMES.badge, 0, 0);

    return canvas;
}

function getArt(key) {
    if(!rendered.has(key)) {
        rendered.set(key, key === "badge" ? renderBadge() : renderPenguin(key));
    }

    return rendered.get(key);
}

function ArtCanvas({ artKey, width, height, className }) {
    const ref = useRef(null);

    useEffect(() => {
        let cancelled = false;
        getArt(artKey).then((art) => {
            const canvas = ref.current;
            if(cancelled || canvas == null) {
                return;
            }

            const ratio = window.devicePixelRatio || 1;
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            const context = canvas.getContext("2d");
            context.imageSmoothingQuality = "high";
            context.drawImage(shrink(art, canvas.width, canvas.height), 0, 0, canvas.width, canvas.height);
        });

        return () => {
            cancelled = true;
        };
    }, [artKey, width, height]);

    return <canvas ref={ref} className={className} style={{ width: width, height: height }} />;
}

export function Badge({ size }) {
    return <ArtCanvas artKey="badge" width={size} height={size * 173 / 174} className="art" />;
}

export function Penguin({ color, size }) {
    return <ArtCanvas artKey={String(color)} width={size * 281 / 315} height={size} className="art penguin" />;
}
