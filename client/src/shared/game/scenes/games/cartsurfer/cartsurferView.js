import Phaser from "phaser";
import uiData from "../../../gamedata/games/cartsurfer/ui.json";

export const LAST_POINT_FRAME = 17;

const TRACKS = ["straight", "rightCorner", "leftCorner", "rightCornerAhead", "leftCornerAhead", "mineEnd"];
const CART_STATES = [
    "riding", "leanLeft", "leanRight",
    "startSurfing", "surfing", "olie", "slideLeft", "slideRight",
    "startWheelie", "wheelie", "backflip", "grindLeft", "grindRight",
    "jumping", "spinLeft", "spinRight", "flap",
    "handstand", "slam", "running",
    "leftCrash", "midCrash", "rightCrash", "enter"
];

const POINT_START = 3;
const POINT_GROWN = 7;
const POINT_RISEN = 16;
const NO_CHANGE = [1, 0, 0, 1, 0, 0];

const { messages } = uiData;

export function getTrackItems({ gameState, trackData }) {
    return trackData.game[TRACKS.indexOf(gameState.track)];
}

export function getCart({ gameState, trackData }) {
    return trackData.cartStates[CART_STATES.indexOf(gameState.cartState)];
}

export function createClipView(scene, parent, x, y) {
    const container = scene.add.container(x, y);
    parent.add(container);

    return { scene: scene, container: container, slots: [] };
}

function drawClip(view, items) {
    const { trackData, bodyColor } = view.scene;
    const pieces = collectPieces(trackData, items, NO_CHANGE, 1, false);
    while(view.slots.length < pieces.length) {
        view.slots.push(createSlot(view));
    }

    for(let i = 0; i < view.slots.length; i++) {
        const slot = view.slots[i];
        slot.holder.setVisible(i < pieces.length);
        if(i < pieces.length) {
            drawPiece(slot, pieces[i], trackData.pieces[pieces[i].key], bodyColor);
        }
    }
}

function collectPieces(trackData, items, parentMatrix, parentAlpha, isParentBody) {
    return items.flatMap((item) => {
        const matrix = multiply(parentMatrix, item.m);
        const alpha = parentAlpha * (item.alpha ?? 1);
        const isBody = isParentBody || item.body === true;
        if(item.clip != null) {
            return collectPieces(trackData, trackData.clips[item.clip][item.frame - 1], matrix, alpha, isBody);
        }

        return { key: item.key, matrix: matrix, alpha: alpha, fill: item.fill, isBody: isBody };
    });
}

function multiply(outer, inner) {
    const [a1, b1, c1, d1, x1, y1] = outer;
    const [a2, b2, c2, d2, x2, y2] = inner;

    return [
        a1 * a2 + c1 * b2,
        b1 * a2 + d1 * b2,
        a1 * c2 + c1 * d2,
        b1 * c2 + d1 * d2,
        a1 * x2 + c1 * y2 + x1,
        b1 * x2 + d1 * y2 + y1
    ];
}

function createSlot(view) {
    const holder = view.scene.add.container(0, 0);
    const image = view.scene.add.image(0, 0, "cartsurfer");
    image.setOrigin(0, 0);
    holder.add(image);
    view.container.add(holder);

    return { holder: holder, image: image };
}

function decompose([a, b, c, d]) {
    const even = (a + d) / 2;
    const odd = (a - d) / 2;
    const skew = (b + c) / 2;
    const turn = (b - c) / 2;
    const evenLength = Math.hypot(even, turn);
    const oddLength = Math.hypot(odd, skew);
    const oddAngle = Math.atan2(skew, odd);
    const evenAngle = Math.atan2(turn, even);

    return {
        scaleX: evenLength + oddLength,
        scaleY: evenLength - oddLength,
        outerAngle: (evenAngle + oddAngle) / 2,
        innerAngle: (evenAngle - oddAngle) / 2
    };
}

function pickSize(art, scale) {
    const size = Math.max(0, Math.floor(2 * Math.log2(art.max / scale) + 1e-6));

    return [size, size - 1, size + 1].find((option) => art.bands[option] != null);
}

function drawPiece({ holder, image }, piece, art, bodyColor) {
    const { scaleX, scaleY, outerAngle, innerAngle } = decompose(piece.matrix);
    const size = art == null ? null : pickSize(art, Math.abs(scaleX));
    if(size == null) {
        holder.setVisible(false);
        return;
    }

    const { x, y, res: resolution } = art.bands[size];
    const cos = Math.cos(innerAngle);
    const sin = Math.sin(innerAngle);
    holder.setPosition(piece.matrix[4], piece.matrix[5]);
    holder.setRotation(outerAngle);
    holder.setScale(scaleX, scaleY);
    image.setFrame(`${piece.key}/${size}`);
    image.setRotation(innerAngle);
    image.setScale(1 / resolution);
    image.setPosition(cos * x - sin * y, sin * x + cos * y);
    image.setAlpha(piece.alpha);
    tintPiece(image, piece, bodyColor);
}

function tintPiece(image, { isBody, fill }, bodyColor) {
    if(!isBody && fill == null) {
        image.clearTint();
        image.setTintMode(Phaser.TintModes.MULTIPLY);
        return;
    }

    image.setTint(isBody ? bodyColor : parseInt(fill.replace("#", ""), 16));
    image.setTintMode(Phaser.TintModes.FILL);
}

export function drawGame(scene) {
    const { gameState } = scene;
    const { clip, m: matrix } = getCart(scene);
    drawClip(scene.trackView, getTrackItems(scene).map((item) => ({ ...item, frame: gameState.trackFrame })));
    drawClip(scene.cartView, [{ m: matrix, clip: clip, frame: gameState.cartFrame }]);
    drawHud(scene, gameState);
}

function drawHud({ lifeIcons, pointBox, restartBox }, { lives, pointFrame, messageFrame }) {
    lifeIcons.forEach((lifeIcon, position) => lifeIcon.setVisible(position < lives - 1));

    pointBox.setVisible(pointFrame >= POINT_START);
    if(pointBox.visible) {
        const { rise, scale } = getPointPose(pointFrame);
        pointBox.setPosition(uiData.point.x, uiData.point.y - rise);
        pointBox.setScale(scale);
    }

    restartBox.setVisible(messageFrame >= messages.readyFrame && messageFrame < messages.endFrame);
    if(restartBox.visible) {
        restartBox.setScale(getMessageScale(messageFrame));
    }
}

function getPointPose(frame) {
    if(frame === LAST_POINT_FRAME) {
        return { rise: 120, scale: 2.2 };
    }

    if(frame < POINT_GROWN) {
        const left = ((POINT_GROWN - frame) / (POINT_GROWN - POINT_START)) ** 2;

        return { rise: -100 * left, scale: 1 - 0.5 * left };
    }

    const progress = (frame - POINT_GROWN) / (POINT_RISEN - POINT_GROWN);

    return { rise: 20 * progress, scale: 1 + 0.1 * progress };
}

function getMessageScale(frame) {
    const { readyFrame, waitFrame, restartDoneFrame, endFrame } = messages;
    const growing = Math.max(0, waitFrame - frame) / (waitFrame - readyFrame);
    const shrinking = Math.max(0, frame - restartDoneFrame) / (endFrame - 1 - restartDoneFrame);

    return 1 - 0.5 * (growing ** 2 + shrinking ** 2);
}
