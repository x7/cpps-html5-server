import { ConclusionRoom } from "../missionConclusion.js";
import { MissionLights } from "../missionLights.js";
import { MissionQuestions } from "../missionQuestions.js";
import { MissionPhoneMessage } from "../missionSpeech.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission8Inventory, Mission8Map, Mission8ShellLayer } from "./interface.js";
import { BeachRoom } from "./rooms/beach.js";
import { BoilerRoom } from "./rooms/boilerroom.js";
import { CoffeeRoom } from "./rooms/coffee.js";
import { DockRoom } from "./rooms/dock.js";
import { FloorCookiesRoom } from "./rooms/floorcookies.js";
import { FortsRoom } from "./rooms/forts.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { GiftShopRoom } from "./rooms/giftshop.js";
import { GiftShopOfficeRoom } from "./rooms/giftshopoffice.js";
import { HQRoom } from "./rooms/hq.js";
import { LightHouseRoom } from "./rooms/lighthouse.js";
import { MazeBeginRoom, MazeRoom } from "./rooms/maze.js";
import { NightClubRoom } from "./rooms/nightclub.js";
import { PipesRoom } from "./rooms/pipes.js";
import { PizzaRoom } from "./rooms/pizza.js";
import { PlazaRoom } from "./rooms/plaza.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TownRoom } from "./rooms/town.js";
import { UndergroundBoilerRoom } from "./rooms/ugboiler.js";
import { UndergroundGiftShopRoom } from "./rooms/uggift.js";

export const MISSION_8 = {
    name: "mission8",
    number: 8,
    firstRoom: "gadgetroom",
    startX: -1480,
    medalItemId: 817,
    giftItemId: 818,
    giftEligibility: "haveGear",
    phoneAvatar: "gPhone",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "ClubPenguinSecretAgent2Bold", "cpCCComicrazyBoldItal", "cplcd",
        "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "ballCrash", "ballLift", "balloon", "balloonFill", "balloonTie", "bassDrum", "boatHorn", "boiler",
        "boilerCreak", "boilerMusic", "boilerSmash", "bubble", "bump", "cashRegister", "clank", "cookieDrop",
        "crabStep", "cymbal", "cymbal2", "danceMusic", "doorBolt", "doorClose", "doorLock", "doorOpen", "doorSwing",
        "doorThud", "doorTurn", "drillRumble", "drillStart", "floorDrum", "gadgetDoorClose", "gadgetDoorOpen",
        "getobject", "guitar", "hammerHit", "hatch", "hiHat", "iceBurst", "iceCrack", "intromusic", "jingle",
        "lampSqueak", "machineBell", "machineClank", "machineWhirr", "map", "mapBlow", "mapLand", "netSpread",
        "netThrow", "piano", "placeobject", "pop", "puffleChew", "puffleHop", "quake", "question", "sfx_select",
        "shopBump", "shopFall", "shopFixed", "shopRise", "shopThud", "shortPiano", "slideClose", "slideOpen",
        "sodaBurst", "sodaLeak", "sodaSpray", "stakeDrop", "stakePlace", "steam", "switch", "tomTom", "tomTom2",
        "tubes", "waves", "whooshDown", "whooshup", "windGust", "wrench"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1440 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Beach", file: "beach", x: -200 },
        { name: "Light House", file: "lighthouse", x: -690 },
        { name: "Dock", file: "dock", x: -10 },
        { name: "Town", file: "town", x: -570 },
        { name: "Coffee Shop", file: "coffee", x: -1040 },
        { name: "Night Club", file: "nightclub", x: -530 },
        { name: "Gift Shop", file: "giftshop", x: -1550 },
        { name: "Forts", file: "forts", x: -530 },
        { name: "Plaza", file: "plaza", x: -400 },
        { name: "Pizza Parlor", file: "pizza", x: -1360 }
    ],
    Lights: MissionLights,
    Map: Mission8Map,
    Inventory: Mission8Inventory,
    Questions: MissionQuestions,
    ShellLayer: Mission8ShellLayer,
    PhoneMessage: MissionPhoneMessage,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "MYSTERIOUS TREMORS",
        briefing: "EARTHQUAKES HAVE BEEN REPORTED ALL OVER\nTHE ISLAND.\n\nMEET G IN THE GADGET ROOM TO HELP TRACK\nDOWN THE SOURCE OF THE TREMORS.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        hq: HQRoom,
        gadgetroom: GadgetRoom,
        sportshop: SportShopRoom,
        skivillage: SkiVillageRoom,
        beach: BeachRoom,
        lighthouse: LightHouseRoom,
        dock: DockRoom,
        mazebegin: MazeBeginRoom,
        maze: MazeRoom,
        uggift: UndergroundGiftShopRoom,
        ugboiler: UndergroundBoilerRoom,
        town: TownRoom,
        coffee: CoffeeRoom,
        floorcookies: FloorCookiesRoom,
        nightclub: NightClubRoom,
        boilerroom: BoilerRoom,
        pipes: PipesRoom,
        giftshop: GiftShopRoom,
        giftshopoffice: GiftShopOfficeRoom,
        forts: FortsRoom,
        plaza: PlazaRoom,
        pizza: PizzaRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            gCon: "intro",
            askG: false,
            askedG: false,
            herbInBoiler: true,
            drillHole: false,
            giftShopFixed: false,
            endBoiler: false,
            boilerFixed: false,
            ending: false,
            needToCleanCookies: false,
            cookiesCollected: false,
            pickedUpJar: false,
            haveCookie: false,
            balloonsAvailable: false,
            gotBalloons: false,
            barrelAvailable: false,
            pressureLevel: 1,
            haveHammer: false,
            haveHelium: false,
            haveFedora: false,
            haveNet: false,
            havePegs: false,
            haveLantern: false,
            puffleState: "sad",
            mapState: "gone",
            haveMap1: false,
            fortsMap: "gone",
            plazaMap: false,
            haveNews: false,
            needPizza: false,
            havePizza: false,
            pipeMoved: false,
            gearLoose: false,
            haveGear: false,
            gNeedGear: false,
            mazePath: Array.from({ length: 6 }, () => (Math.random() < 0.5 ? "left" : "right")),
            mazeChoices: [],
            darkRooms: ["maze", "uggift"]
        };
    }
};
