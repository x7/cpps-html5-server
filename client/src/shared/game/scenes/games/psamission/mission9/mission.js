import { ConclusionRoom } from "../missionConclusion.js";
import { MissionLights } from "../missionLights.js";
import { MissionQuestions } from "../missionQuestions.js";
import { MissionPhoneMessage } from "../missionSpeech.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission9Inventory, Mission9Map, Mission9ShellLayer } from "./interface.js";
import { AtticRoom } from "./rooms/attic.js";
import { BeachRoom } from "./rooms/beach.js";
import { BehindLodgeRoom } from "./rooms/behindlodge.js";
import { BergRoom } from "./rooms/berg.js";
import { BinocsRoom } from "./rooms/binocs.js";
import { DockRoom } from "./rooms/dock.js";
import { ForestRoom } from "./rooms/forest.js";
import { FortsRoom } from "./rooms/forts.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { HerbsCampRoom } from "./rooms/herbscamp.js";
import { HQRoom } from "./rooms/hq.js";
import { LodgeRoom } from "./rooms/lodge.js";
import { MineShackRoom } from "./rooms/mineshack.js";
import { MountainRoom } from "./rooms/mountain.js";
import { PlazaRoom } from "./rooms/plaza.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TownRoom } from "./rooms/town.js";
import { TroughRoom } from "./rooms/trough.js";
import { VideoRoom } from "./rooms/video.js";
import { WeldRoom } from "./rooms/weld.js";

export const MISSION_9 = {
    name: "mission9",
    number: 9,
    firstRoom: "gadgetroom",
    startX: -1480,
    medalItemId: 819,
    giftItemId: 820,
    giftEligibility: "gaveChips",
    phoneAvatar: "gPhone",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "ClubPenguinSecretAgent2Bold", "cpCCComicrazyBoldItal", "cplcd",
        "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "balloon", "bowlingHit", "bubble", "bubblePop", "bump", "cashRegister", "crabStep", "cuckoo", "doorBolt",
        "doorClose", "doorLock", "doorOpen", "doorSwing", "doorThud", "doorTurn", "gadgetDoorClose", "gadgetDoorOpen",
        "getobject", "intromusic", "lampSqueak", "machineClick", "map", "placeobject", "pop", "pullStartSound",
        "pumpDownSound", "pumpUpSound", "question", "runMotorSound", "sfx_select", "slideClose", "slideOpen",
        "switch", "tubes", "waves", "weldingSound", "whooshDown", "whooshup"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1440 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Ski Lodge", file: "lodge", x: -320 },
        { name: "Lodge Attic", file: "attic", x: -1270 },
        { name: "Ski Hill", file: "mountain", x: -450, y: -290 },
        { name: "Beach", file: "beach", x: -200 },
        { name: "Dock", file: "dock", x: -50 },
        { name: "Town", file: "town", x: -570 },
        { name: "Forts", file: "forts", x: -530 },
        { name: "Plaza", file: "plaza", x: -400 },
        { name: "Forest", file: "forest", x: -1500 },
        { name: "Mine Shack", file: "mineshack", x: -1620 },
        { name: "Iceberg", file: "berg", x: -400 }
    ],
    Lights: MissionLights,
    Map: Mission9Map,
    Inventory: Mission9Inventory,
    Questions: MissionQuestions,
    ShellLayer: Mission9ShellLayer,
    PhoneMessage: MissionPhoneMessage,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "OPERATION: SPY & SEEK",
        briefing: "YOUR HELP IS REQUESTED IN TRACKING DOWN\nSUSPECT AT LARGE:HERBERT P. BEAR,\nAND UNCOVERING HIS NEXT PLOT.\n\nG WILL MEET YOU IN THE GADGET ROOM FOR\nFURTHER DETAILS.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        gadgetroom: GadgetRoom,
        hq: HQRoom,
        video: VideoRoom,
        sportshop: SportShopRoom,
        skivillage: SkiVillageRoom,
        lodge: LodgeRoom,
        attic: AtticRoom,
        behindlodge: BehindLodgeRoom,
        binocs: BinocsRoom,
        herbscamp: HerbsCampRoom,
        mountain: MountainRoom,
        beach: BeachRoom,
        dock: DockRoom,
        berg: BergRoom,
        town: TownRoom,
        forts: FortsRoom,
        plaza: PlazaRoom,
        forest: ForestRoom,
        mineshack: MineShackRoom,
        trough: TroughRoom,
        weld: WeldRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            gIntro: false,
            haveMission: false,
            showX: false,
            haveTM1: false,
            haveTM2: false,
            haveTM3: false,
            haveDuck: false,
            havePlans: false,
            haveString: false,
            haveSticks: false,
            needGum: false,
            haveGum: false,
            askedAboutPump: false,
            tryFixBoat: false,
            allowedPump: false,
            gotPump: false,
            duckT: false,
            duckLaunchX: 0,
            kiteT: false,
            cartT: false,
            allT: false,
            roryNeedHelp: false,
            troughFixed: false,
            roryTrough: false,
            needToWeld: false,
            cartFixed: false,
            mineCart: "down",
            roryGone: false,
            takeBinocs: false,
            haveBinocs: false,
            viewedBinocs: false,
            havePhone: false,
            setCam: false,
            lodgeIntro: false,
            chipNum: 0,
            gaveChips: false,
            darkRooms: []
        };
    }
};
