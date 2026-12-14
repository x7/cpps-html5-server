// all taken 1:1 from the original swf dont edit these unless your doing something custom

export const PROGRESS_PANEL = "progress";
export const CARD_PANEL = "card";
export const SNOW_PANEL = "snow";

export const PANELS = {
    [SNOW_PANEL]: {
        title: "Card-Jitsu Saga",
        content: { x: 27, y: 105 },
        scroll: { x: 46, y: 80 },
        clipOffset: 31,
        scrollTitle: { left: 68, top: 253, right: 114, bottom: 538 }
    },
    [CARD_PANEL]: {
        title: "My Cards",
        content: { x: 175, y: 116 },
        scroll: { x: 146, y: 96 },
        clipOffset: 33,
        scrollTitle: { left: 171, top: 289, right: 210, bottom: 573 }
    },
    [PROGRESS_PANEL]: {
        title: "My Progress",
        content: { x: 279, y: 100 },
        scroll: { x: 250, y: 72 },
        clipOffset: 33,
        scrollTitle: { left: 270, top: 256, right: 313, bottom: 540 }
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
        box: { left: 385, top: 146, right: 844, bottom: 293 }
    },
    [CARD_PANEL]: {
        size: 68,
        box: { left: 508, top: 147, right: 1031, bottom: 235 }
    },
    [PROGRESS_PANEL]: {
        size: 68,
        box: { left: 611, top: 137, right: 1133, bottom: 225 }
    }
};

export const WINDOWS = [
    {
        name: "ninja",
        body: "Talk to Sensei to begin your Ninja journey.",
        total: 10,
        progressSize: 24,
        position: { x: 354, y: 223 },
        bodyBox: { left: 373, top: 325, right: 594, bottom: 455 },
        buttonBox: { left: 357, top: 681, right: 527, bottom: 719 },
        progressBox: { left: 383, top: 350, right: 584, bottom: 393 },
        backBox: { left: 377, top: 681, right: 526, bottom: 723 }
    },
    {
        name: "fire",
        body: "Become a Fire Ninja. Discover the power of the flame.",
        total: 4,
        progressSize: 24,
        position: { x: 622, y: 258 },
        bodyBox: { left: 642, top: 355, right: 864, bottom: 511 },
        buttonBox: { left: 634, top: 715, right: 804, bottom: 753 },
        progressBox: { left: 640, top: 381, right: 866, bottom: 426 },
        backBox: { left: 650, top: 717, right: 799, bottom: 760 }
    },
    {
        name: "water",
        body: "Become a Water Ninja. Discover the power of the wave.",
        total: 4,
        progressSize: 24,
        position: { x: 890, y: 233 },
        bodyBox: { left: 908, top: 321, right: 1129, bottom: 485 },
        buttonBox: { left: 893, top: 692, right: 1063, bottom: 730 },
        progressBox: { left: 908, top: 357, right: 1131, bottom: 401 },
        backBox: { left: 910, top: 695, right: 1060, bottom: 738 }
    },
    {
        name: "snow",
        body: "Become a Snow Ninja. Discover the power of the flurry.",
        total: 24,
        progressSize: 28,
        position: { x: 1158, y: 267 },
        bodyBox: { left: 1177, top: 361, right: 1399, bottom: 523 },
        buttonBox: { left: 1169, top: 723, right: 1339, bottom: 761 },
        progressBox: { left: 1176, top: 370, right: 1404, bottom: 415 },
        backBox: { left: 1189, top: 722, right: 1338, bottom: 765 }
    }
];

// earned belts drawn over the faded ones in ninjaDetail, last one is the mask
export const NINJA_BELTS = [
    { x: 30, y: 183 }, { x: 101, y: 183 }, { x: 170, y: 183 },
    { x: 30, y: 244 }, { x: 101, y: 244 }, { x: 170, y: 244 },
    { x: 29, y: 306 }, { x: 101, y: 307 }, { x: 169, y: 306 },
    { x: 94, y: 360, frame: "ninjaMask" }
];

// front of the ninja window once a game was played, relative to the window
export const NINJA_PLAYED = {
    titleBox: { left: 20, top: 122, right: 243, bottom: 152 },
    countBox: { left: 20, top: 178, right: 243, bottom: 208 },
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
    origin: { x: 305, y: 272 },
    columns: [0, 182.6, 367.1, 551.6, 736.3],
    rows: [0, 197]
};

export const CARD_TEXTS = {
    members: {
        text: "Members Only",
        box: { left: 843, top: 760, right: 1205, bottom: 802 }
    },
    code: {
        text: "I've got a Code",
        box: { left: 377, top: 716, right: 659, bottom: 760 }
    },
    buy: {
        text: "Buy Power Cards",
        box: { left: 840, top: 714, right: 1210, bottom: 763 }
    },
    count: {
        box: { left: 1121, top: 212, right: 1228, bottom: 271 }
    },
    page: {
        box: { left: 317, top: 222, right: 1214, bottom: 271 }
    }
};

export const SNOW_SUBTITLE = {
    text: "Unite with ninjas in Card-Jitsu Snow battle to unlock",
    box: { left: 165, top: 228, right: 1076, bottom: 282 }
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
