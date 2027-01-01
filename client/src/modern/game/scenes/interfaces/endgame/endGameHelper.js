import { hasCoins, hasDoubleCoins } from "../../../../../shared/game/minigames/minigames.js";

const ASCENT = 0.95;
const DESCENT = 0.25;
const LEADING = 4;

const TALLY_STEPS = 15;
const TALLY_DELAY = 50;

const TOP_SHRINK = 98;
const BOTTOM_SHRINK = 62;
const SHOP_SHRINK = 68;

const STAMPS_TOP_SHIFT = 152;
const STAMPS_ROW_SHIFT = 50.4;
const STAMPS_DONE_SHIFT = -135.9;

export function shrinkWindow(scene) {
    const view = scene.endView;
    const topPieces = [view.logo, view.starburst, view.title, view.close, view.coinArt, ...view.multipliers, view.coinsEarned, view.coinsAmount, view.coinsTotal];
    const shopPieces = [...view.shopButtons, ...view.shopTexts];
    const bottomPieces = [view.spend, view.done, view.doneText];

    movePieces(topPieces, TOP_SHRINK);
    movePieces(shopPieces, -SHOP_SHRINK);
    movePieces(bottomPieces, -BOTTOM_SHRINK);
}

export function getWindowName(packet) {
    if(!hasCoins(packet)) {
        return "stamps";
    }

    return packet.totalGameStamps > 0 ? "both" : "coins";
}

export function hideCoins(scene) {
    const view = scene.endView;
    const coinPieces = [view.coinArt, ...view.multipliers, view.coinsEarned, view.coinsAmount, view.coinsTotal];
    for(const piece of [...coinPieces, view.spend, ...view.shopButtons, ...view.shopTexts]) {
        piece.visible = false;
    }

    movePieces([view.logo, view.starburst, view.title, view.close], STAMPS_TOP_SHIFT);
    movePieces([view.ratio, view.pane, view.paneMask, view.scrollLeft, view.scrollRight], STAMPS_ROW_SHIFT);
    movePieces([view.done, view.doneText], STAMPS_DONE_SHIFT);
}

function movePieces(pieces, distance) {
    for(const piece of pieces) {
        piece.y += distance;
    }
}

export function getAmountShift(coins) {
    if(coins < 10) {
        return 24;
    }

    if(coins < 100) {
        return 16;
    }

    return coins < 1000 ? 8 : 0;
}

function startTally(scene, packet) {
    const view = scene.endView;
    let count = 0;
    scene.time.addEvent({
        delay: TALLY_DELAY,
        repeat: TALLY_STEPS - 1,
        callback: () => {
            count++;
            if(count === TALLY_STEPS) {
                view.coinsAmount.setText(String(packet.earned));
                scene.audioManager.play(hasDoubleCoins(packet) ? "endgame_coinDouble" : "endgame_coin");
                return;
            }

            view.coinsAmount.setText(String(count).slice(-1).repeat(4));
        }
    });
}

function getFlashMetrics(size) {
    return { ascent: Math.round(size * ASCENT), descent: Math.round(size * DESCENT), fontSize: Math.round(size * (ASCENT + DESCENT)) };
}

export function addLabel(scene, x, y, text, size, options = {}) {
    const label = scene.add.text(x, y, text, {
        fontFamily: options.font ?? "cpBurbankSmallBold",
        fontSize: `${size}px`,
        color: options.color ?? "#ffffff",
        align: options.align ?? "center",
        wordWrap: options.wrap ? { width: options.wrap } : null,
        lineSpacing: options.metrics ? LEADING : 0,
        metrics: options.metrics ? getFlashMetrics(size) : undefined
    });
    label.setOrigin(options.originX ?? 0.5, options.originY ?? 0.5);

    if(options.shadow) {
        const blur = options.blur ?? 4;
        label.setStroke(options.shadow, blur * 2);
        label.setShadow(0, 0, options.shadow, blur * 2, true, true);
    }

    return label;
}

export function setupCoins(scene) {
    startTally(scene, scene.packet);

    if(!scene.anims.exists("endgame_multiplier")) {
        scene.anims.create({
            key: "endgame_multiplier",
            frames: scene.anims.generateFrameNames("endgame", { prefix: "multiplier:", start: 0, end: 44 }),
            frameRate: 24
        });
    }

    for(const multiplier of scene.endView.multipliers) {
        multiplier.visible = hasDoubleCoins(scene.packet);
        multiplier.play("endgame_multiplier");
    }
}

export function closeEndGame(scene, room) {
    scene.sceneManager.stop(scene.sys.settings.key);
    scene.onClose(room);
}
