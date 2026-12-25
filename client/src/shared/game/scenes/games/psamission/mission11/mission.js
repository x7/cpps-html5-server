import Phaser from "phaser";
import { ConclusionRoom } from "../missionConclusion.js";
import { MissionQuestions } from "../missionQuestions.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { divertTransporter, Mission11Inventory, Mission11Map, Mission11PhoneMessage, Mission11ShellLayer } from "./interface.js";
import { BeachRoom } from "./rooms/beach.js";
import { BeaconRoom } from "./rooms/beacon.js";
import { ColorLockRoom } from "./rooms/colorlock.js";
import { DockRoom } from "./rooms/dock.js";
import { DVDDeviceRoom } from "./rooms/dvddevice.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { GiftShopRoom } from "./rooms/giftshop.js";
import { GiftShopOfficeRoom } from "./rooms/giftshopoffice.js";
import { HerbDeskRoom } from "./rooms/herbdesk.js";
import { HQRoom } from "./rooms/hq.js";
import { LightHouseRoom } from "./rooms/lighthouse.js";
import { MazeRoom } from "./rooms/maze.js";
import { MazeCliffRoom } from "./rooms/mazecliff.js";
import { MazeEndRoom } from "./rooms/mazeend.js";
import { MazePopcornRoom } from "./rooms/mazepopcorn.js";
import { MazeRiverRoom } from "./rooms/mazeriver.js";
import { MineShackRoom } from "./rooms/mineshack.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TownRoom } from "./rooms/town.js";
import { TrackingRoom } from "./rooms/tracking.js";

function randomPath(length) {
    return Array.from({ length: length }, () => Phaser.Math.RND.pick(["left", "right"]));
}

export const MISSION_11 = {
    name: "mission11",
    number: 11,
    firstRoom: "hq",
    startX: -1850,
    medalItemId: 8007,
    giftItemId: 8008,
    giftEligibility: "glassesFixed",
    phoneAvatar: "gPhone",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "ClubPenguinSecretAgent2Bold", "cpCCComicrazyBoldItal", "cplcd",
        "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "balloon", "bassDrum", "beamDown", "beamEnd", "bubble", "bump", "cashRegister", "chamberFire",
        "chamberFreeze", "chamberSlide", "coverOff", "cymbal", "cymbal2", "discDrop", "doorBolt", "doorClose",
        "doorLock", "doorOpen", "doorSwing", "doorThud", "doorTurn", "dotJump", "dotLand", "fire", "floorDrum",
        "gadgetDoorClose", "gadgetDoorOpen", "getobject", "glassesClick", "guitar", "handleTurn", "hiHat",
        "intromusic", "jingle", "keyTap", "klutzySnap", "klutzyStep", "ladderKnock", "lampSqueak", "lid",
        "machineBounce", "machineEngine", "machineHop", "machineKnock", "machineLand", "machineLever", "machineRoll",
        "machineSnap", "machineStop", "machineTick", "machineTube", "machineWhistle", "map", "panelOpen",
        "panelSlide", "piano", "placeobject", "pop", "question", "rub", "scan", "scanDone", "sfx_select",
        "slideClose", "slideOpen", "switch", "tomTom", "tomTom2", "tubes", "volumeCrack", "waterDrain", "waterPour",
        "waterValve", "waves", "whooshDown", "whooshup", "wrench"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Beach", file: "beach", x: -2650 },
        { name: "Beacon", file: "beacon", x: -500 },
        { name: "Dock", file: "dock", x: -150 },
        { name: "Gift Shop", file: "giftshop", x: -1550 },
        { name: "Lighthouse", file: "lighthouse", x: 0 },
        { name: "Sport Shop", file: "sportshop", x: -1440 },
        { name: "Town", file: "town", x: -550 },
        { name: "Ski Village", file: "skivillage", x: -1270 }
    ],
    Map: Mission11Map,
    Inventory: Mission11Inventory,
    Questions: MissionQuestions,
    ShellLayer: Mission11ShellLayer,
    PhoneMessage: Mission11PhoneMessage,
    divertTransporter: divertTransporter,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "THE VEGGIE VILLAIN",
        briefing: "THERE HAS BEEN A DISTURBANCE AT THE\nGIFT SHOP, AND SEVERAL ITEMS HAVE BEEN\nREPORTED MISSING. HERBERT IS THE\nPRIMARY SUSPECT.\n\nREPORT TO G IN THE HQ.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        hq: HQRoom,
        beach: BeachRoom,
        beacon: BeaconRoom,
        dock: DockRoom,
        lighthouse: LightHouseRoom,
        town: TownRoom,
        gadgetroom: GadgetRoom,
        giftshop: GiftShopRoom,
        giftshopoffice: GiftShopOfficeRoom,
        herbdesk: HerbDeskRoom,
        mineshack: MineShackRoom,
        skivillage: SkiVillageRoom,
        sportshop: SportShopRoom,
        maze: MazeRoom,
        mazecliff: MazeCliffRoom,
        mazeend: MazeEndRoom,
        mazepopcorn: MazePopcornRoom,
        mazeriver: MazeRiverRoom,
        dvddevice: DVDDeviceRoom,
        tracking: TrackingRoom,
        colorlock: ColorLockRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            mazePaths: { 1: randomPath(4), 2: randomPath(2), 3: ["left", "right", "left", "left"] },
            mazeChoices: { 1: [], 2: [], 3: [] },
            currentPath: 1,
            haveMission: false,
            gIntro: false,
            jpgIntro: false,
            giftRookie: false,
            haveCorn: false,
            giftCorn: false,
            officeCorn: false,
            receivedMessage: false,
            computerHacked: false,
            inHerbCamp: false,
            herbCon: 1,
            stopHerb: false,
            haveCleaning: false,
            haveDisc: false,
            havePaper1: false,
            havePaper2: false,
            havePaper3: false,
            havePaper4: false,
            havePlank: false,
            plankOnRiver: false,
            ladderDown: false,
            haveCan: false,
            haveLens: false,
            roryIntro: false,
            roryCan: false,
            roryWater: false,
            roryLens: false,
            marblePengs: false,
            sadPeng: false,
            glassesFixed: false,
            skiRookie: false,
            dvdConvo: false,
            discIn: false,
            discPlay: false,
            doorState: "close",
            volumeBroken: false,
            trackingPanelOpen: false,
            trackHerb: false,
            tracedLocation: false,
            rookieHQ: false,
            testChamber: "none",
            endScene: false,
            needToEscape: false,
            colorLockOpen: false,
            darkRooms: []
        };
    }
};
