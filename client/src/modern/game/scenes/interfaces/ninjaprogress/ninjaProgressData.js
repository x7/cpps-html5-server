export const PROGRESS_PANEL = "progress";
export const CARD_PANEL = "card";
export const SNOW_PANEL = "snow";

export const PANELS = {
    [SNOW_PANEL]: {
        title: "Card-Jitsu Saga",
        content: { x: 27, y: 105 },
        scroll: { x: 46, y: 80 },
        clipOffset: 31,
        scrollTitle: { left: 68, top: 253, right: 114 }
    },
    [CARD_PANEL]: {
        title: "My Cards",
        content: { x: 175, y: 116 },
        scroll: { x: 146, y: 96 },
        clipOffset: 33,
        scrollTitle: { left: 171, top: 289, right: 210 }
    },
    [PROGRESS_PANEL]: {
        title: "My Progress",
        content: { x: 279, y: 100 },
        scroll: { x: 250, y: 72 },
        clipOffset: 33,
        scrollTitle: { left: 270, top: 256, right: 313 }
    }
};

export const PANEL_STATES = {
    [PROGRESS_PANEL]: {
        [CARD_PANEL]: true,
        [PROGRESS_PANEL]: true
    },
    [CARD_PANEL]: {
        [CARD_PANEL]: true,
        [PROGRESS_PANEL]: false
    },
    [SNOW_PANEL]: {
        [CARD_PANEL]: false,
        [PROGRESS_PANEL]: false
    }
};

export const PANEL_TITLES = {
    [SNOW_PANEL]: {
        size: 56,
        box: { left: 385, top: 146, right: 844 }
    },
    [CARD_PANEL]: {
        size: 68,
        box: { left: 508, top: 147, right: 1031 }
    },
    [PROGRESS_PANEL]: {
        size: 68,
        box: { left: 611, top: 137, right: 1133 }
    }
};

export const WINDOW_TEXTS = {
    body: { left: 19, top: 95, right: 241 }
};

const BELT_COUNT = 9;
const BELTS_PER_ROW = 3;
const SNOW_ITEM_COUNT = 24;

function getBelt(index) {
    const column = index % BELTS_PER_ROW;
    const row = Math.floor(index / BELTS_PER_ROW);

    return { x: 30 + column * 70, y: 183 + row * 61, frame: `belt${index + 1}` };
}

const NINJA_BELTS = [
    ...Array.from({ length: BELT_COUNT }, (_, index) => getBelt(index)),
    { x: 94, y: 360, frame: "ninjaMask" }
];

const FIRE_ITEMS = [
    { x: 30, y: 210, frame: "sandals" },
    { x: 143, y: 190, frame: "coat" },
    { x: 34, y: 304, frame: "mask" },
    { x: 142, y: 309, frame: "helmet" }
];

const WATER_ITEMS = [
    { x: 29, y: 212, frame: "sandals" },
    { x: 135, y: 203, frame: "coat" },
    { x: 28, y: 293, frame: "mask" },
    { x: 146, y: 295, frame: "helmet" }
];

const SNOW_ITEMS = Array.from({ length: SNOW_ITEM_COUNT }, (_, index) => `item${index + 1}`);

const SUIT_REWARDS = ["bigSandals", "bigCoat", "bigMask", "bigHelmet"];

const CHALLENGE_STYLE = { font: "cpBurbankSmall", size: 24, color: "#240a03" };
const MASTERED_STYLE = { font: "CandombeCyr", size: 56, color: "#240a03" };

export const WINDOWS = [
    {
        name: "ninja",
        body: "Talk to Sensei to begin your Ninja journey.",
        total: 10,
        position: { x: 354, y: 223 },
        progressArrow: { x: 175, y: 478 },
        backArrow: { x: 175, y: 478 },
        progressSize: 24,
        progressBox: { left: 19, top: 127, right: 243 },
        atlas: "ninjaprogressbelts",
        items: NINJA_BELTS,
        rewards: Array.from({ length: BELT_COUNT }, (_, index) => `bigBelt${index + 1}`),
        finalPages: [
            { rank: 9, frame: "ninjaChallenge", text: "Well done! Challenge Sensei to earn your Ninja Mask!", style: CHALLENGE_STYLE, box: { left: 19, top: 105, right: 242 } },
            { rank: 10, frame: "ninjaMastered", text: "Ninja!", style: MASTERED_STYLE, box: { left: 19, top: 108, right: 242 } }
        ]
    },
    {
        name: "fire",
        body: "Become a Fire Ninja. Discover the power of the flame.",
        total: 4,
        position: { x: 622, y: 258 },
        progressArrow: { x: 184, y: 476 },
        backArrow: { x: 180, y: 479 },
        progressSize: 24,
        progressBox: { left: 19, top: 123, right: 243 },
        atlas: "ninjaprogressfire",
        items: FIRE_ITEMS,
        rewards: SUIT_REWARDS,
        finalPages: [
            { rank: 4, frame: "fireChallenge", text: "Excellent! Challenge Sensei to become a Fire Ninja!", style: CHALLENGE_STYLE, box: { left: 20, top: 100, right: 245 } },
            { rank: 5, frame: "fireMastered", text: "Fire Ninja!", style: MASTERED_STYLE, box: { left: 22, top: 94, right: 245 } }
        ]
    },
    {
        name: "water",
        body: "Become a Water Ninja. Discover the power of the wave.",
        total: 4,
        position: { x: 890, y: 233 },
        progressArrow: { x: 175, y: 478 },
        backArrow: { x: 172, y: 482 },
        progressSize: 24,
        progressBox: { left: 19, top: 124, right: 243 },
        atlas: "ninjaprogresswater",
        items: WATER_ITEMS,
        rewards: SUIT_REWARDS,
        finalPages: [
            { rank: 4, frame: "waterChallenge", text: "Impressive skills! Challenge Sensei to become a Water Ninja!", style: CHALLENGE_STYLE, box: { left: 15, top: 85, right: 244 } },
            { rank: 5, frame: "waterMastered", text: "Water Ninja!", style: MASTERED_STYLE, box: { left: 19, top: 93, right: 242 } }
        ]
    },
    {
        name: "snow",
        body: "Become a Snow Ninja. Discover the power of the flurry.",
        total: SNOW_ITEM_COUNT,
        position: { x: 1158, y: 267 },
        progressArrow: { x: 183, y: 475 },
        backArrow: { x: 183, y: 475 },
        progressSize: 28,
        progressBox: { left: 19, top: 103, right: 243 },
        atlas: "ninjaprogresssnow",
        items: SNOW_ITEMS,
        rewards: Array.from({ length: SNOW_ITEM_COUNT }, (_, index) => `bigItem${index + 1}`),
        finalPages: [
            { rank: 24, frame: "snowMastered", text: "Snow Ninja!", style: MASTERED_STYLE, box: { left: 21, top: 89, right: 244 } }
        ]
    }
];

export const PLAYED_VIEW = {
    titleBox: { left: 20, top: 122, right: 243 },
    countBox: { left: 20, top: 178, right: 243 },
    reward: { x: 128, y: 301 },
    track: { x: 37, y: 415 },
    fill: { x: 1.5, y: 1.5 },
    fillMin: 26,
    percent: { x: 4, y: 8 }
};

export const CARDS_PER_PAGE = 10;

export const CARD_ART = { x: 17, y: 15, scale: 1.08 };
export const CARD_CROP = { x: 18, y: 12, width: 131, height: 148, shadow: 3, shadowAlpha: 0.4 };
export const WHITE_EDGE = { min: 200, inset: 2 };
export const CARD_BADGE = { x: 157, y: 18, radius: 17 };

export const CARD_SLOTS = {
    x: 305,
    y: 272,
    cardsPerRow: 5,
    spacingX: 184,
    spacingY: 197
};

export const REDEEM_OVERLAY = {
    panel: { x: 411, y: 302 },
    close: { x: 1145, y: 275 },
    title: {
        text: "Redeeming Codes",
        style: { font: "CandombeCyr", size: 68, color: "#000000" },
        box: { left: 655, top: 375, right: 1127 }
    },
    body: {
        text: "To unlock a card code, you will be logged out of the game. Do you want to continue?",
        style: { font: "cpBurbankSmall", size: 28, color: "#000000" },
        box: { left: 656, top: 439, right: 1127 }
    },
    notNow: { x: 455, y: 596, frame: "notNowBtn", text: "Not now" },
    logOut: { x: 768, y: 596, frame: "logOutBtn", text: "Log out to redeem" }
};

export const CARD_TEXTS = {
    members: {
        text: "Members Only",
        box: { left: 843, top: 760, right: 1205 }
    },
    code: {
        text: "I've got a Code",
        box: { left: 377, top: 716, right: 659 }
    },
    buy: {
        text: "Buy Power Cards",
        box: { left: 840, top: 714, right: 1210 }
    },
    count: {
        box: { left: 1121, top: 212, right: 1228 }
    },
    page: {
        box: { left: 317, top: 222, right: 1214 }
    }
};

export const SNOW_SUBTITLE = {
    text: "Unite with ninjas in Card-Jitsu Snow battle to unlock",
    box: { left: 165, top: 228, right: 1076 }
};

const TUSK_CAPE = 3160;

export const SNOW_FILMS = [
    { title: "Long, Long Ago…", rank: 1 },
    { title: "Training Begins", rank: 3 },
    { title: "Snow Match", rank: 4 },
    { title: "Counter Strike", rank: 6 },
    { title: "Blasted Back", rank: 7 },
    { title: "The Earth Quivered…", rank: 9 },
    { title: "A Broken Tusk", rank: 10 },
    { title: "Tusk's Vow", rank: 12 },
    { title: "Tusk Defeated", item: TUSK_CAPE }
];

export const FILM_GRID = {
    x: 169,
    y: 278,
    spacingX: 320,
    spacingY: 184,
    filmsPerRow: 3,
    title: { x: 140, y: 16 },
    button: { x: 104, y: 69, alpha: 0.82 }
};

export const SCROLL_LISTS = {
    saga: {
        frame: "sagaThumbs",
        position: { x: 186, y: 312 },
        view: { x: 159.3, y: 274.3, width: 983.7, height: 420 },
        track: { x: 1116, top: 298, bottom: 680 }
    },
    snowItems: {
        frame: "snowItems",
        position: { x: 1202, y: 431 },
        view: { x: 1174.6, y: 415.4, width: 225.9, height: 262.4 },
        track: { x: 1374, top: 412, bottom: 680 }
    }
};
