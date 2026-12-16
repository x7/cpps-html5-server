import { FIGHT_SENSEI, PLAY } from "../cardjitsu/senseiMenus.js";

const MODES = [
    { text: "menu_title_competition", icon: "beltIcon", hover: "competition", goTo: PLAY },
    { text: "menu_title_sensei", icon: "senseiIcon", hover: "sensei", goTo: FIGHT_SENSEI }
];
const GREETING_MODES = MODES.map(({ text, icon, goTo }) => ({ text, icon, goTo }));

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

const CHOOSE_MODE = {
    pose: "wait",
    speech: null,
    anim: null,
    options: MODES
};

export const FIRE_MENUS = {
    chooseMode: { ...CHOOSE_MODE, idleNext: "idlePrompt" },
    competition: describeMode("menu_description_competition"),
    sensei: describeMode("menu_description_sensei"),
    idlePrompt: {
        pose: "talk",
        speech: "help_return_idleClickPrompt",
        next: "chooseMode"
    },
    firstWelcome: explain("help_firstTime_welcome", null, "firstTraining"),
    firstTraining: explain("help_firstTime_welcome2", null, "firstDeck"),
    firstDeck: {
        ...explain("help_firstTime_welcome3", "fireDeck", "receiveDeck"),
        pose: "point"
    },
    receiveDeck: { ...CHOOSE_MODE, idleNext: "idlePrompt", giveDeck: true },
    welcome: greet("help_return_welcome"),
    noResponse: greet("help_return_noResponse"),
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
    FIRE_MENUS[greeting] = greet(`help_return_${greeting}`);
}

const QUESTION_BUTTONS = {
    gi_btn: "askItems",
    amulet_btn: "askAmulet",
    volcano1_btn: "askVolcano",
    volcano2_btn: "askVolcano"
};

function describeMode(speech) {
    return { pose: "talk", speech, anim: null, options: MODES };
}

function greet(speech) {
    return { pose: "talk", speech, anim: null, options: GREETING_MODES, next: "chooseMode" };
}

function explain(speech, anim, next) {
    return { pose: "talk", speech, anim, options: null, next };
}

function ask(speech, yesMenu) {
    return {
        pose: "talk",
        speech,
        anim: null,
        options: [
            { text: "help_response_yes", goTo: yesMenu },
            { text: "help_response_no", goTo: "noResponse" }
        ]
    };
}

export function getGreeting(wornItems) {
    const item = Object.keys(ITEM_GREETINGS).find((id) => wornItems.includes(Number(id)));

    return ITEM_GREETINGS[item] ?? "welcome";
}

export function createFireSenseiScripts(scene) {
    return {
        frames: {
            "waitingPlayer:71": (player) => {
                if(Math.random() < 0.7) {
                    player.gotoAndPlay(1);
                }
            },
            "senseiMenus:1": (menus) => {
                menus.child("widget").visible = false;
            },
            "menuBackground:1": (background) => {
                background.child("hitarea").useHandCursor = false;
            }
        },
        buttons: {
            menuBackground: {
                release: () => scene.menu?.handleClick(),
                rollOver: () => scene.menu?.handleMouseOver()
            }
        }
    };
}

export function setupQuestions(menu) {
    const { movie, sensei } = menu;
    for(const [name, question] of Object.entries(QUESTION_BUTTONS)) {
        movie.child(name).onRelease = () => askQuestion(menu, question);
    }

    const suit = movie.child("gi_btn");
    suit.onRollOver = () => suit.gotoAndStop(2);
    suit.onRollOut = () => suit.gotoAndStop(1);

    const amulet = movie.child("amulet_btn");
    amulet.onRollOver = () => sensei.child("sensei.amulet")?.gotoAndStop(2);
    amulet.onRollOut = () => sensei.child("sensei.amulet")?.gotoAndStop(1);
}

function askQuestion(menu, question) {
    if(menu.paused) {
        return;
    }

    if(menu.isModeMenu() || menu.current === "welcome") {
        menu.loadMenu(question);
        return;
    }

    menu.handleClick();
}

export class FireSenseiWidget {
    constructor(scene) {
        this.scene = scene;
        this.clip = scene.gameClip.child("menus.widget");
        this.clip.child("blocker").useHandCursor = false;
        this.clip.visible = true;
    }

    showPlayers(players) {
        this.clip.gotoAndStop(players.length);
        players.forEach(({ name, color }, index) => {
            this.clip.child(`name${index + 1}_mc.name_txt`).setText(name);
            this.clip.child(`player${index + 1}_mc.bodyColor_mc`).setTint(this.scene.getPlayerColor(color));
        });
        this.showTime("");
    }

    showTime(seconds) {
        this.clip.child("timer.timer_txt").setText(String(seconds));
    }

    remove() {
        this.clip.visible = false;
    }
}
