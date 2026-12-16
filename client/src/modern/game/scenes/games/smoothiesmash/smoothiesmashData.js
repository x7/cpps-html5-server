export const FPS = 24;
export const NORMAL = "normal";
export const SURVIVAL = "survival";
export const GROUND_Y = 380;
export const DEFAULT_SPEED = 2.4;
export const MAX_SPEED = { [NORMAL]: 4.5, [SURVIVAL]: 8 };
export const TIME_LIMIT = 120 * FPS;
export const DIFFICULTY_TIME = 10 * FPS;
export const CLOCK_TIME = 12 * FPS;
export const CLOCK_BONUS = 10 * FPS;
export const MAX_HEALTH = 100;
export const HIT_DAMAGE = 20;
export const FRUIT_HEAL = 2;
export const MAX_COMBO = 5;
export const SPLASH_PARTICLES = 8;

const BLUE = 0x003366;
const GREEN = 0x009900;
const PINK = 0xFF3399;
const BLACK = 0x333333;
const RED = 0xCC0000;
const ORANGE = 0xFF6600;
const YELLOW = 0xFFCC00;
const PURPLE = 0x660099;
const BROWN = 0x996600;
const PEACH = 0xFF6666;
const DARK_GREEN = 0x006600;
const LIGHT_BLUE = 0x0099CC;
const LIME = 0x8AE302;

export const CUSTOMER_COLORS = [BLUE, BLUE, GREEN, PINK, BLACK, RED, ORANGE, YELLOW, PURPLE, BROWN, PEACH, DARK_GREEN, LIGHT_BLUE, LIME, BLUE];

export const FRUIT_SOUNDS = {
    apple: "squish1",
    strawberry: "squish2",
    orange: "squish1",
    banana: "squish3",
    grapes: "squish3",
    passionfruit: "squish2",
    peach: "squish2",
    blackberry: "squish3",
    raspberry: "squish3",
    mango: "squish2",
    pineapple: "squish1",
    blackcurrants: "squish3"
};

export const FRUITS = Object.keys(FRUIT_SOUNDS);

export const PENGUIN_ORDERS = [
    { customer: "penguin", fruits: ["banana", "grapes", "orange", "passionfruit", "peach"] },
    { customer: "penguin", fruits: ["apple", "banana", "blackberry", "orange", "raspberry", "strawberry", "grapes"] },
    { customer: "penguin", fruits: ["banana", "mango", "orange", "pineapple", "peach"] },
    { customer: "penguin", fruits: ["apple", "apple", "banana", "blackcurrants", "grapes"] },
    { customer: "penguin", fruits: ["apple", "banana", "grapes", "orange", "strawberry"], canRepeat: true }
];

export const SPECIAL_ORDER_CHANCE = 50;
export const SPECIAL_ORDERS = {
    20: { customer: "rockhopper", fruits: ["banana", "banana", "banana", "orange", "orange", "banana", "banana"] },
    30: { customer: "auntarctic", fruits: ["strawberry", "peach", "passionfruit", "raspberry", "grapes", "apple", "blackberry"] },
    40: { customer: "herbert", fruits: ["blackberry", "blackberry", "blackcurrants", "blackcurrants", "blackberry", "blackcurrants", "peach"] }
};

export const HAZARD_WAVES = [
    { afterSeconds: 540, extraHazards: 3, maxFruits: 6 },
    { afterSeconds: 360, extraHazards: 2, maxFruits: 5 },
    { afterSeconds: 180, extraHazards: 1, maxFruits: 4 },
    { afterSeconds: 30, extraHazards: 0, maxFruits: 3 },
    { afterSeconds: -1, extraHazards: 0, maxFruits: 10 }
];
