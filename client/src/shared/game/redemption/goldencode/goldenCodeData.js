export const SHARED_ATLAS = "goldencode";
export const PARTS_ATLAS = "goldencodeparts";
export const TITLE_FONT = "CandombeCyr";

export const FRAME_TIME = 1000 / 24;
export const HOVER_LIFT = 6;

// first frame each Sensei drawing is on
export const SENSEI_POSES = [
    { from: 43, pose: 8 },
    { from: 42, pose: 7 },
    { from: 41, pose: 6 },
    { from: 40, pose: 5 },
    { from: 38, pose: 4 },
    { from: 36, pose: 3 },
    { from: 35, pose: 2 },
    { from: 1, pose: 1 }
];

export const BELT_COLOURS = ["White", "Yellow", "Orange", "Green", "Blue", "Red", "Purple", "Brown", "Black"];
export const SNOW_GEM_RANK = 13;

export const TITLE = { x: 764, size: 111, smallSize: 84, maxWidth: 1052, stroke: 12, spacing: 1 };

export const CARD_ORIGIN = { x: 85.5 / 168, y: 87.5 / 172 };

const LEVEL_CARD_SPOTS = [
    { x: 290.7, y: 681.2 },
    { x: 604, y: 680.4 },
    { x: 916, y: 680.4 },
    { x: 1228, y: 680.4 }
];

const CARD_SPOTS = [
    { x: 451, y: 335.1 },
    { x: 759.9, y: 335.9 },
    { x: 1068.8, y: 334.9 },
    { x: 451, y: 638.3 },
    { x: 759.9, y: 638.3 },
    { x: 1068.8, y: 638.3 }
];

const LEVEL_LIST = { spots: LEVEL_CARD_SPOTS, titleY: 125, header: "bonus", next: "rewardNext", frames: 7, shadeSteps: 10 };

export const REWARD_LISTS = {
    ninja: { ...LEVEL_LIST, titleY: 120, panel: "panel/belt", item: "reward/belt" },
    fire: { ...LEVEL_LIST, panel: "panel/fire", item: "reward/fire" },
    water: { ...LEVEL_LIST, panel: "panel/water", item: "reward/water", spots: LEVEL_CARD_SPOTS.map(({ x, y }) => ({ x: x - 3.9, y: y - 7 })) },
    snow: { ...LEVEL_LIST, panel: "panel/snow", item: "reward/snow" },
    cards: { spots: CARD_SPOTS, header: "cardsHeader", next: "cardsNext", frames: 5, shadeSteps: 8, panel: "panel/cards" }
};
