import { hasDoubleCoins } from "../../../../../shared/game/minigames/minigames.js";
import stampsData from "../../../gamedata/interfaces/stamps.json";

const LOGOS = ["aqua", "astro", "beans", "bitsandbolts", "cannon", "card", "cart", "dancing", "fire", "fish", "four", "hydro", "igloo_card", "jetpack", "mancala", "mixmaster", "pizzatron", "pufflescape", "rescue", "roundup", "sled", "smoothie", "spydrills", "systemdefend", "thinice", "treasurehunt", "water", "waves", "mypuffle", "burntoutbulbs", "limegreendojo"];

const MAIN = {
    both: { logo: [760, 121.7], close: [1200, 82], title: 97.5, done: 686.1, spend: 508.5, shop: { clothes: [487.7, 607.8], pet: [761.3, 605.5], igloo: [1026.8, 607.9] }, shopText: [644.2, 643.7, 643.7] },
    coins: { logo: [760, 221.7], close: [1200, 180.1], title: 195.6, done: 624, spend: 446.4, shop: { clothes: [492.6, 540.4], pet: [761.3, 536.9], igloo: [1026.8, 539.9] }, shopText: [576.6, 576.6, 576.1] },
    stamps: { logo: [760, 271.7], burst: [760, 273.7], close: [1200, 234.1], title: 249.6, done: 550.2 }
};

const COINS = {
    both: { art: 220.2, earned: 217.8, amount: 218, total: 272.4 },
    coins: { art: 318.3, earned: 316.8, amount: 316, total: 370.5 }
};

const STAMPS = {
    both: { ratio: 331.8, pane: 420, mask: 159, left: 403.4, right: 1136 },
    stamps: { ratio: 382.2, pane: 469.7, mask: 208, left: 453.9, right: 1130.4 }
};

const MULTIPLIERS = [[95.4, 50.66], [708.4, 50.66]];
const TALLY_MAX = 15;
const TALLY_DELAY = 50;
export const PANE_START = 403.3;
export const STAMP_STEP = 80;
export const PANE_WIDTH = 720;
const MAX_VISIBLE = 9;

const stampInfo = new Map();

function indexStamps(category) {
    for(const stamp of category.stamps ?? []) {
        stampInfo.set(stamp.id, stamp);
    }

    for(const child of category.categories ?? []) {
        indexStamps(child);
    }
}

indexStamps(stampsData);

export function getLogoFrame(logo) {
    return `logo:${LOGOS.indexOf(logo)}`;
}

export function getMainFrame(packet) {
    return packet.totalGameStamps > 0 ? "both" : "coins";
}

export function placeMain(scene, frame) {
    const view = scene.endView;
    const layout = MAIN[frame];
    const burst = layout.burst ?? layout.logo;
    view.logo.setPosition(layout.logo[0], layout.logo[1]);
    view.starburst.setPosition(burst[0], burst[1]);
    view.close.setPosition(layout.close[0], layout.close[1]);
    view.title.y = layout.title + 56;
    view.done.y = layout.done;
    view.doneText.y = layout.done + 50;

    const shop = layout.shop != null;
    for(const piece of [view.spend, ...view.shopButtons, ...view.shopTexts]) {
        piece.visible = shop;
    }

    if(!shop) {
        return;
    }

    view.spend.y = layout.spend + 15;
    const spots = Object.values(layout.shop);
    for(let idx = 0; idx < spots.length; idx++) {
        view.shopButtons[idx].setPosition(spots[idx][0], spots[idx][1]);
        view.shopTexts[idx].y = layout.shopText[idx] + 25.4;
    }
}

export function placeCoins(scene, frame) {
    const view = scene.endView;
    const layout = COINS[frame];
    view.coinArt.y = layout.art;
    view.coinsEarned.y = layout.earned + 31;
    view.coinsAmount.y = layout.amount + 34;
    view.coinsTotal.y = layout.total + 15;
    for(let idx = 0; idx < MULTIPLIERS.length; idx++) {
        view.multipliers[idx].setPosition(view.coinArt.x + MULTIPLIERS[idx][0], layout.art + MULTIPLIERS[idx][1]);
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

export function startTally(scene, packet) {
    const view = scene.endView;
    let count = 0;
    scene.time.addEvent({
        delay: TALLY_DELAY,
        repeat: TALLY_MAX - 1,
        callback: () => {
            count++;
            if(count === TALLY_MAX) {
                view.coinsAmount.setText(String(packet.earned));
                scene.audioManager.play(hasDoubleCoins(packet) ? "endgame_coinDouble" : "endgame_coin");
                return;
            }

            view.coinsAmount.setText(String(count).slice(-1).repeat(4));
        }
    });
}

export function getStampList(packet) {
    const earned = packet.stamps ?? [];
    const owned = packet.ownedStamps ?? [];
    const list = (packet.gameStampList ?? []).map((id) => {
        const info = stampInfo.get(id) ?? { name: "", description: "", member: false, rank: 0 };
        let state = owned.includes(id) ? "owned" : "default";
        if(earned.includes(id)) {
            state = "justEarned";
        }

        return { id: id, state: state, name: info.name, description: info.description, member: info.member, rank: info.rank };
    });

    const byRank = (a, b) => a.rank - b.rank;
    const first = list.filter((stamp) => stamp.state === "justEarned").sort(byRank);
    const rest = list.filter((stamp) => stamp.state !== "justEarned").sort(byRank);

    return [...first, ...rest];
}

export function placeStamps(scene, frame, count) {
    const view = scene.endView;
    const layout = STAMPS[frame];
    view.ratio.y = layout.ratio + 17.45;
    view.pane.setPosition(PANE_START, layout.pane);
    view.paneMask.y = layout.mask;
    view.scrollLeft.y = layout.left;
    view.scrollRight.setPosition(layout.right, layout.left);

    const scrolls = count > MAX_VISIBLE;
    view.scrollLeft.visible = scrolls;
    view.scrollRight.visible = scrolls;
    view.scrollLeft.alpha = 0.5;
    scene.paneMin = PANE_START - (STAMP_STEP * count - PANE_WIDTH);
}

export function scrollStamps(scene, dir) {
    const view = scene.endView;
    if(!view.scrollLeft.visible) {
        return;
    }

    if(dir < 0) {
        view.scrollRight.alpha = 1;
        if(view.pane.x >= PANE_START - STAMP_STEP) {
            view.pane.x = PANE_START;
            view.scrollLeft.alpha = 0.5;
            return;
        }

        view.pane.x += STAMP_STEP;
        return;
    }

    view.scrollLeft.alpha = 1;
    if(view.pane.x <= scene.paneMin + STAMP_STEP) {
        view.pane.x = scene.paneMin;
        view.scrollRight.alpha = 0.5;
        return;
    }

    view.pane.x -= STAMP_STEP;
}

export function isStampShown(scene, image) {
    const x = scene.endView.pane.x + image.x;

    return x > PANE_START && x < PANE_START + PANE_WIDTH;
}

export function showTooltip(scene, stamp, image) {
    const tip = scene.endView.tooltip;
    tip.setPosition(scene.endView.pane.x + image.x - 101, scene.endView.pane.y - 208.1);
    tip.getByName("title").setText(stamp.name);
    tip.getByName("description").setText(stamp.description);
    tip.getByName("member").visible = stamp.member;
    tip.visible = true;
}
