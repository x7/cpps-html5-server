import { ConclusionRoom } from "../missionConclusion.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission2Guide, Mission2Inventory, Mission2Map, Mission2Questions, Mission2ShellLayer } from "./interface.js";
import { CaveRoom } from "./rooms/cave.js";
import { Clearing1Room, Clearing2Room } from "./rooms/clearings.js";
import { CrashSiteRoom } from "./rooms/crashsite.js";
import { MinigameRoom } from "./rooms/minigame.js";
import { HillSignsRoom, MountainRoom } from "./rooms/mountain.js";
import { OutsideCaveRoom } from "./rooms/outsidecave.js";
import { PufflesRoom } from "./rooms/puffles.js";
import { RiverRoom } from "./rooms/river.js";
import { SportShopRoom } from "./rooms/sportshop.js";

export const MISSION_2 = {
    name: "mission2",
    number: 2,
    firstRoom: "sportshop",
    startX: -320,
    medalItemId: 803,
    giftItemId: 804,
    giftEligibility: "gotFish",
    answerLimit: Infinity,
    mapSound: true,
    questionSound: "snd34",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "cpCCComicrazyBoldItal", "cplcd", "cpRasterGothTwentyEightCndBold"
    ],
    sounds: [
        "boilingwater", "CAsnd122", "CAsnd136", "CAsnd33", "CAsnd36", "CAsnd57", "CAsnd84", "fire", "fishingline",
        "getobject", "gulp", "hitsnow1", "intromusic", "map", "MGsnd316", "OCsnd25", "OCsnd57", "OCsnd63", "paper",
        "placeobject", "pop", "RVsnd142", "RVsnd153", "RVsnd98", "scoopwater", "sfx_select", "sledcrash2",
        "sledpiececrash1", "snd112", "snd128", "snd131", "snd154", "snd34", "splash", "SSsnd20", "SSsnd46", "SSsnd50",
        "SSsnd73", "SSsnd83", "streamloop", "switch", "treeshake", "whooshDown", "whooshup"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "Ski Mountain", file: "mountain", x: -360, y: -60 },
        { name: "Sport Shop", file: "sportshop", x: -320 }
    ],
    Map: Mission2Map,
    Inventory: Mission2Inventory,
    Questions: Mission2Questions,
    Guide: Mission2Guide,
    shellLayers: ["survivalguide"],
    ShellLayer: Mission2ShellLayer,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "G'S SECRET MISSION",
        briefing: "SECRET AGENT G HAS YOUR MISSION IN THE \nSPORT SHOP. \n\nYOU WILL BE ASKED TO PROVE YOU ARE AN \nAGENT BEFORE HE ASSIGNS YOU THE \nMISSION.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty second\n  square. Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Letter"
    },
    rooms: {
        sportshop: SportShopRoom,
        mountain: MountainRoom,
        hillsigns: HillSignsRoom,
        minigame: MinigameRoom,
        crashsite: CrashSiteRoom,
        clearing1: Clearing1Room,
        clearing2: Clearing2Room,
        puffles: PufflesRoom,
        river: RiverRoom,
        outsidecave: OutsideCaveRoom,
        cave: CaveRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            berryNum: 0,
            fireTryCount: 0,
            gaveRiddle: false,
            missionReady: false,
            gotMission: false,
            gotSled: false,
            wakeUp: false,
            brokenSpyPhone: false,
            gotSki: false,
            gotString: false,
            gotGuide: false,
            gotPot: false,
            potFell: false,
            potClick: false,
            shakeTree: false,
            scaredPuffles: false,
            gotPuffle: false,
            gotWood: false,
            gotWater: false,
            caughtFish: false,
            gotFish: false,
            caveOpen: false,
            rocksArranged: false,
            logOnFire: false,
            tinderOnFire: false,
            fireLite: false,
            boiledWater: false,
            cookedFish: false,
            fishCookAnimPlayed: false,
            drankWater: false,
            ateFish: false,
            rescued: false
        };
    }
};
