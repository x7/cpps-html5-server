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
export const CUSTOMER_COLORS = [0x003366, 0x003366, 0x009900, 0xFF3399, 0x333333, 0xCC0000, 0xFF6600, 0xFFCC00, 0x660099, 0x996600, 0xFF6666, 0x006600, 0x0099CC, 0x8AE302, 0x003366];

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

export const RECIPES = {
    1: ["banana", "grapes", "orange", "passionfruit", "peach"],
    2: ["apple", "banana", "blackberry", "orange", "raspberry", "strawberry", "grapes"],
    3: ["banana", "mango", "orange", "pineapple", "peach"],
    4: ["apple", "apple", "banana", "blackcurrants", "grapes"],
    5: ["banana", "banana", "banana", "orange", "orange", "banana", "banana"],
    6: ["strawberry", "peach", "passionfruit", "raspberry", "grapes", "apple", "blackberry"],
    7: ["blackberry", "blackberry", "blackcurrants", "blackcurrants", "blackberry", "blackcurrants", "peach"],
    8: ["apple", "banana", "grapes", "orange", "strawberry"]
};

export const SPECIAL_ROLLS = { 20: 5, 30: 6, 40: 7 };
export const SPECIAL_CUSTOMERS = { 5: "rockhopper", 6: "auntarctic", 7: "herbert" };

// seconds survived, extra hazards in a row, longest run of fruit
export const HAZARD_WAVES = [[540, 3, 6], [360, 2, 5], [180, 1, 4], [30, 0, 3], [-1, 0, 10]];
