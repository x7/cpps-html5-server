import { ConclusionRoom } from "../missionConclusion.js";
import { MissionQuestions } from "../missionQuestions.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission10Inventory, Mission10Map, Mission10PhoneMessage, Mission10ShellLayer } from "./interface.js";
import { BeachRoom } from "./rooms/beach.js";
import { BeakersRoom } from "./rooms/beakers.js";
import { CircuitBoardRoom } from "./rooms/circuitboard.js";
import { DockRoom } from "./rooms/dock.js";
import { GearboxRoom } from "./rooms/gearbox.js";
import { GiftShopRoom } from "./rooms/giftshop.js";
import { HQRoom } from "./rooms/hq.js";
import { LightHouseRoom } from "./rooms/lighthouse.js";
import { NightClubRoom } from "./rooms/nightclub.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TownRoom } from "./rooms/town.js";

export const MISSION_10 = {
    name: "mission10",
    number: 10,
    firstRoom: "hq",
    startX: -1850,
    medalItemId: 822,
    giftItemId: 823,
    giftEligibility: "setSale",
    phoneAvatar: "gPhone",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "ClubPenguinSecretAgent2Bold", "cpCCComicrazyBoldItal", "cplcd",
        "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "bassDrum", "boltDrop", "bubble", "bump", "cageLand", "cagePull", "cageThrow", "cashRegister", "connect",
        "cymbal", "cymbal2", "danceMusic", "doorBolt", "doorClose", "doorLock", "doorOpen", "doorSwing", "doorThud",
        "doorTurn", "erase", "floorDrum", "gearBreak", "gearGrind", "getobject", "giftMagnet", "guitar", "hiHat",
        "intromusic", "jetPack", "jetPackHit", "jetPackStart", "lampSqueak", "leverPull", "magnetHum", "map",
        "packetRustle", "pageFlip", "panelFall", "piano", "placeGear", "placeobject", "pop", "pour", "puffleHop",
        "question", "ropeSnap", "ropeTie", "setDown", "sfx_select", "slideClose", "slideOpen", "switch", "tomTom",
        "tomTom2", "tubes", "wallBreak", "wallCrack", "wallFall", "waves", "whooshDown", "whooshup"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1440 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Beach", file: "beach", x: -2650 },
        { name: "Dock", file: "dock", x: -150 },
        { name: "Town", file: "town", x: -550 },
        { name: "Night Club", file: "nightclub", x: -580 },
        { name: "Gift Shop", file: "giftshop", x: -1550 }
    ],
    Map: Mission10Map,
    Inventory: Mission10Inventory,
    Questions: MissionQuestions,
    ShellLayer: Mission10ShellLayer,
    PhoneMessage: Mission10PhoneMessage,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "WADDLE SQUAD",
        briefing: "YOU HAVE BEEN REQUESTED TO JOIN A\nSPECIAL TEAM OF AGENTS FOR AN IMPORTANT\nSECRET MISSION.\n\nG AND THE OTHER AGENTS WILL MEET YOU\nIN THE HQ.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        hq: HQRoom,
        beach: BeachRoom,
        dock: DockRoom,
        lighthouse: LightHouseRoom,
        town: TownRoom,
        giftshop: GiftShopRoom,
        nightclub: NightClubRoom,
        skivillage: SkiVillageRoom,
        sportshop: SportShopRoom,
        beakers: BeakersRoom,
        circuitboard: CircuitBoardRoom,
        gearbox: GearboxRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            haveMission: false,
            jetPackGuyIntro: false,
            needFuel: false,
            jetPackGuyAirborne: false,
            readyForSoda: false,
            attemptedBeakers: false,
            leaveBeakers: false,
            beakerPuzzleSolved: false,
            haveBarrel: false,
            haveRope: false,
            ropeSet: false,
            trapSet: false,
            liftCage: false,
            gearOpen: false,
            gearNeedFix: false,
            gearFixed: false,
            rookieInto: false,
            needSolar: false,
            haveSolar: false,
            solarSolved: false,
            solarInstalled: false,
            solarFailed: false,
            solarFailedConvo: false,
            giftIntro: false,
            giftHelp: false,
            haveTable: false,
            haveClothes: false,
            haveBox: false,
            tableSet: false,
            clothesSet: false,
            boxSet: false,
            setSale: false,
            seeKlutzy: false,
            seenKlutzy: false,
            klutzyConvo: false,
            herbHasPuffle: false,
            trapHerb: false,
            magnetThroughWall: false,
            haveJetPack: false,
            darkRooms: []
        };
    }
};
