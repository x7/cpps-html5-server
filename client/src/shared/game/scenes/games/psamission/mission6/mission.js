import { ConclusionRoom } from "../missionConclusion.js";
import { MissionQuestions } from "../missionQuestions.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission6Inventory, Mission6Map, Mission6ShellLayer } from "./interface.js";
import { BehindLodgeRoom } from "./rooms/behindlodge.js";
import { CaveRoom } from "./rooms/cave.js";
import { ClearingARoom, ClearingBRoom } from "./rooms/clearings.js";
import { CliffCloseRoom, CliffRoom, FallRoom } from "./rooms/cliff.js";
import { DockRoom } from "./rooms/dock.js";
import { FortsRoom } from "./rooms/forts.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { HQRoom } from "./rooms/hq.js";
import { LodgeRoom } from "./rooms/lodge.js";
import { MountainRoom } from "./rooms/mountain.js";
import { OutsideCaveRoom } from "./rooms/outsidecave.js";
import { PizzaRoom } from "./rooms/pizza.js";
import { PlazaRoom } from "./rooms/plaza.js";
import { PufflesRoom } from "./rooms/puffles.js";
import { RiverRoom } from "./rooms/river.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TownRoom } from "./rooms/town.js";

export const MISSION_6 = {
    name: "mission6",
    number: 6,
    firstRoom: "gadgetroom",
    startX: -200,
    medalItemId: 813,
    giftItemId: 814,
    giftEligibility: "havePlans",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "cpCCComicrazyBoldItal", "cplcd", "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "alarmClock", "balloon", "berryBounce", "berryThrow", "bubble", "bump", "cageBreak", "cageLand", "cageLift",
        "cashRegister", "caveStream", "chartBreak", "chartSet", "chopperAway", "chopperBump", "chopperSlide",
        "chopperStart", "crabClack", "crabClick", "crabDrop", "crabGasp", "crabJump", "crabLand", "crabLook",
        "crabPeek", "crabRun", "crabScuttle", "crabWalk", "crabYelp", "cuckoo", "doorBolt", "doorClose", "doorCreak",
        "doorLock", "doorOpen", "doorOpens", "doorPush", "doorSwing", "doorThud", "doorTurn", "drip1", "drip2",
        "drip3", "eggCrack", "eggFry", "explosion", "fallLanding", "fire", "fireBlast", "gateOpen", "getobject",
        "gulp", "herbertBurp", "herbertLaugh", "hitsnow1", "intromusic", "klutzyWave", "lampSqueak", "machineCrash",
        "machineFall", "map", "phone", "placeobject", "plateDrop", "pop", "puffleChew", "puffleEat", "puffleFlame",
        "puffleHop", "puffleJump", "puffleSniff", "puffleSqueeze", "pullCord", "question", "ropeClimb", "sfx_select",
        "shortPiano", "slideClose", "slideOpen", "smokeIn", "smokeOut", "snowFall", "snowThud", "splash", "steam",
        "stepSnow1", "stepSnow2", "streamloop", "switch", "toaster", "translatorBoil", "translatorShake",
        "translatorStart", "translatorWhistle", "treeshake", "tubes", "tumble", "waterRush", "waterSplash",
        "waterThump", "waves", "wheelChain", "wheelCreak", "wheelTurn", "whooshDown", "whooshup", "wrench"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1440 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Lodge", file: "lodge", x: -430 },
        { name: "Mountain", file: "mountain", x: -450 }
    ],
    transporterBroken: (state) => state.wilderness,
    Map: Mission6Map,
    Inventory: Mission6Inventory,
    Questions: MissionQuestions,
    ShellLayer: Mission6ShellLayer,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "QUESTIONS FOR A CRAB",
        briefing: "YOUR EFFORTS IN DISCOVERING THE SECRET OF THE\nFUR HAVE NOT GONE UNNOTICED. THE PSA IS\nLOOKING FOR MORE ANSWERS AND G NEEDS YOUR\nHELP! HE'S READY TO QUESTION THE CRAB.\n\nMEET HIM IN THE GADGET ROOM TO GET STARTED.",
        briefingSize: 68,
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        gadgetroom: GadgetRoom,
        hq: HQRoom,
        sportshop: SportShopRoom,
        skivillage: SkiVillageRoom,
        lodge: LodgeRoom,
        behindlodge: BehindLodgeRoom,
        mountain: MountainRoom,
        fall: FallRoom,
        cliff: CliffRoom,
        cliffclose: CliffCloseRoom,
        clearinga: ClearingARoom,
        clearingb: ClearingBRoom,
        puffles: PufflesRoom,
        river: RiverRoom,
        outsidecave: OutsideCaveRoom,
        cave: CaveRoom,
        dock: DockRoom,
        town: TownRoom,
        forts: FortsRoom,
        plaza: PlazaRoom,
        pizza: PizzaRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            comeback: false,
            crabEscaped: false,
            crabHQ: false,
            crabShop: false,
            crabVillage: false,
            crabMountain: false,
            crabCliff: false,
            crabClearing: false,
            crabRiver: false,
            crabCave: false,
            crabConvo: false,
            pengsConvo: 1,
            wilderness: false,
            berriesDown: false,
            haveBag: false,
            berryNum: 0,
            havePuffle: false,
            doorOpen: false,
            bearConStarted: false,
            bearGone: false,
            cageLifted: false,
            haveSauce: false,
            haveRope: false,
            haveAnchor: false,
            havePlans: false,
            doorBlocked: false,
            caveMelted: false,
            needPizza: false,
            pizzaType: null,
            havePizza: false,
            leverFlipped: false
        };
    }
};
