import { FIGHT_SENSEI, PLAY } from "../cardjitsu/senseiMenus.js";
import { ask, createModeMenus, createSuitSenseiFrames, explain, greet } from "../cardjitsu/suitSenseiHelper.js";

const MODES = [
    { text: "menu_title_competition", icon: "beltIcon", hover: "competition", goTo: PLAY },
    { text: "menu_title_sensei", icon: "senseiIcon", hover: "sensei", goTo: FIGHT_SENSEI }
];

const ITEM_GREETINGS = {
    752: "blackPuffle",
    757: "whitePuffle",
    756: "yellowPuffle",
    755: "redPuffle",
    754: "purplePuffle",
    753: "greenPuffle",
    751: "pinkPuffle",
    750: "bluePuffle",
    413: "beta",
    444: "partyhat",
    430: "partyhat",
    1019: "partyhat",
    1098: "partyhat",
    162: "santabeard",
    293: "tuba",
    5040: "bracers"
};

export const FIRE_MENUS = {
    ...createModeMenus(MODES),
    firstWelcome: explain("help_firstTime_welcome", null, "firstTraining"),
    firstTraining: explain("help_firstTime_welcome2", null, "firstDeck"),
    firstDeck: {
        ...explain("help_firstTime_welcome3", "fireDeck", "receiveDeck"),
        pose: "point"
    },
    welcome: greet("help_return_welcome", MODES),
    noResponse: greet("help_return_noResponse", MODES),
    askItems: ask("help_return_itemsQuestion", "itemLevels"),
    itemLevels: explain("help_return_itemsLevels", "items", "itemSuit"),
    itemSuit: explain("help_return_itemsFireSuit", "fireSuit", "itemChallenge"),
    itemChallenge: explain("help_return_itemsChallenge", "challenge", "itemGem"),
    itemGem: explain("help_return_itemsGem", "amulet", "chooseMode"),
    askAmulet: ask("help_return_amuletQuestion", "amuletKey"),
    amuletKey: explain("help_return_amuletPowerful", "keyElements", "amuletGems"),
    amuletGems: explain("help_return_amuletMasterElements", "change", "amuletSecret"),
    amuletSecret: explain("help_return_amuletSecret", "manyPlaces", "chooseMode"),
    askVolcano: ask("help_return_volcanoQuestion", "volcanoAwake"),
    volcanoAwake: explain("help_return_volcanoAwake", "awake", "volcanoSmoke"),
    volcanoSmoke: explain("help_return_volcanoGrassHoppers", "grasshoppers", "volcanoNinja"),
    volcanoNinja: explain("help_return_volcanoOnlyNinja", "onlyNinja", "chooseMode")
};

for(const greeting of Object.values(ITEM_GREETINGS)) {
    FIRE_MENUS[greeting] = greet(`help_return_${greeting}`, MODES);
}

export const FIRE_QUESTIONS = {
    gi_btn: "askItems",
    amulet_btn: "askAmulet",
    volcano1_btn: "askVolcano",
    volcano2_btn: "askVolcano"
};

export function getGreeting(wornItems) {
    const item = Object.keys(ITEM_GREETINGS).find((id) => wornItems.includes(Number(id)));

    return ITEM_GREETINGS[item] ?? "welcome";
}

export function createFireSenseiScripts(scene) {
    return {
        frames: createSuitSenseiFrames(),
        buttons: {
            menuBackground: {
                release: () => scene.menu?.handleClick(),
                rollOver: () => scene.menu?.handleMouseOver()
            }
        }
    };
}
