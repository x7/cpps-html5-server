import { FIGHT_SENSEI, PLAY } from "../cardjitsu/senseiMenus.js";
import { ask, createModeMenus, explain, greet } from "../cardjitsu/suitSenseiHelper.js";

const FLAME_SANDALS = 6025;

const MODES = [
    { text: "menu_title_competition", icon: "beltIcon", hover: "competition", goTo: PLAY },
    { text: "menu_title_sensei", icon: "senseiIcon", hover: "sensei", goTo: FIGHT_SENSEI },
    { text: "menu_title_instructions", icon: "instructionsIcon", hover: "instructions", goTo: "chooseCard" }
];

const SUIT_GREETINGS = {
    helmetofoceans: [1087],
    torrentmask: [2025],
    waterfallcoat: [4121],
    wavesandals: [6026],
    fieryhelmet: [1086],
    lavamask: [2013],
    magmacoat: [4120],
    flamesandals: [FLAME_SANDALS]
};

const WORN_GREETINGS = {
    squidLid: [1160],
    amulet: [3032],
    blackPuffle: [752],
    whitePuffle: [757],
    yellowPuffle: [756],
    redPuffle: [755],
    purplePuffle: [754],
    greenPuffle: [753],
    pinkPuffle: [751],
    bluePuffle: [750],
    orangePuffle: [758],
    beta: [413],
    partyHat: [444, 430, 1019, 1098, 1192],
    santaBeard: [162, 10162],
    tuba: [293],
    bracers: [5040]
};

const OWNED_GREETINGS = {
    inventory_helmetOfOceans: [1087],
    inventory_torrentMask: [2025],
    inventory_waterfallCoat: [4121],
    inventory_waveSandals: [6026],
    inventory_bracers: [5040],
    inventory_pumpkinhead: [1095],
    inventory_discoWig: [652],
    inventory_squidzoid: [767, 10767],
    inventory_dazzlingBlueTux: [4101],
    inventory_goldsmithApron: [4132]
};

export const WATER_QUESTIONS = {
    gi_btn: "askItems",
    amulet_btn: "askAmulet",
    volcano1_btn: "askDojo",
    volcano2_btn: "askDojo"
};

const WATER_MENUS = {
    ...createModeMenus(MODES),
    firstTraining: explain("help_firstTime_welcome2", null, "firstDeck"),
    firstDeck: {
        ...explain("help_firstTime_welcome3", "fireDeck", "receiveDeck"),
        pose: "point"
    },
    noResponse: {
        ...greet("help_return_noResponse", MODES),
        options: MODES.map(({ text, icon }) => ({ text, icon }))
    },
    chooseCard: instruct(1, "playCard"),
    playCard: instruct(2, "jumpAhead"),
    jumpAhead: instruct(3, "reachGong"),
    reachGong: instruct(4, "tips"),
    tips: {
        ...instruct(5, "chooseMode"),
        texts: { content_txt: "menu_scroll_instruction5_point1", content2_txt: "menu_scroll_instruction5_point2" }
    },
    askItems: ask("help_return_itemsQuestion", "itemLevels"),
    itemLevels: explain("help_return_itemsLevels", "items", "itemSuit"),
    itemSuit: explain("help_return_itemsSuit", "fireSuit", "itemChallenge"),
    itemChallenge: explain("help_return_itemsChallenge", "challenge", "itemGem"),
    itemGem: explain("help_return_itemsGem", "amulet", "chooseMode"),
    askAmulet: ask("help_return_amuletQuestion", "amuletKey"),
    amuletKey: explain("help_return_amuletPowerful", "keyElements", "amuletGems"),
    amuletGems: explain("help_return_amuletMasterElements", "change", "amuletSecret"),
    amuletSecret: explain("help_return_amuletSecret", "manyPlaces", "chooseMode"),
    askDojo: ask("help_return_dojoQuestion", "dojoWaited"),
    dojoWaited: explain("help_return_dojoWaited", "waited", "dojoChanneled"),
    dojoChanneled: explain("help_return_dojoChanneled", "channeled", "dojoChallenges"),
    dojoChallenges: explain("help_return_dojoChallenges", "challenges", "chooseMode")
};

for(const greeting of Object.keys({ ...SUIT_GREETINGS, ...WORN_GREETINGS, ...OWNED_GREETINGS })) {
    WATER_MENUS[greeting] = greet(`help_return_${greeting}`, MODES);
}

function instruct(number, next) {
    return {
        ...explain(`menu_title_instruction${number}`, `instructions${number}`, next),
        texts: { content_txt: `menu_scroll_instruction${number}` }
    };
}

export function createWaterMenus(isFireNinja, ownedItems) {
    const firstWelcome = pickFireText(isFireNinja, ownedItems, "fireNinja1", "firePartial1", "ninja1");
    const welcome = pickFireText(isFireNinja, ownedItems, "fireNinja", "firePath", "ninja");

    return {
        ...WATER_MENUS,
        firstWelcome: explain(`help_firstTime_welcome_${firstWelcome}`, null, "firstTraining"),
        welcome: greet(`help_return_welcome_${welcome}`, MODES)
    };
}

function pickFireText(isFireNinja, ownedItems, ninjaText, partialText, otherText) {
    if(isFireNinja) {
        return ninjaText;
    }

    return ownedItems.includes(FLAME_SANDALS) ? partialText : otherText;
}

export function pickGreeting(wornItems, ownedItems) {
    const [suitGreeting] = findGreetings(SUIT_GREETINGS, wornItems);
    const wornGreeting = pickRandom(findGreetings(WORN_GREETINGS, wornItems));
    const ownedGreeting = pickRandom(findGreetings(OWNED_GREETINGS, ownedItems));

    return suitGreeting ?? wornGreeting ?? ownedGreeting ?? "welcome";
}

function findGreetings(greetings, items) {
    return Object.keys(greetings).filter((greeting) => greetings[greeting].some((id) => items.includes(id)));
}

function pickRandom(choices) {
    return choices[Math.floor(Math.random() * choices.length)];
}
