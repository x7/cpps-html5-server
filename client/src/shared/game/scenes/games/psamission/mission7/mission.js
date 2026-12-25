import { ConclusionRoom } from "../missionConclusion.js";
import { MissionQuestions } from "../missionQuestions.js";
import { MissionPhoneMessage } from "../missionSpeech.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission7Inventory, Mission7Map, Mission7ShellLayer } from "./interface.js";
import { BeachRoom } from "./rooms/beach.js";
import { BergRoom } from "./rooms/berg.js";
import { ClockRoom } from "./rooms/clock.js";
import { DockRoom } from "./rooms/dock.js";
import { FootageRoom } from "./rooms/footage.js";
import { FortsRoom } from "./rooms/forts.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { HQRoom } from "./rooms/hq.js";
import { LockRoom } from "./rooms/lock.js";
import { MinigameRoom } from "./rooms/minigame.js";
import { PetShopRoom } from "./rooms/petshop.js";
import { PianoRoom } from "./rooms/piano.js";
import { PizzaRoom } from "./rooms/pizza.js";
import { PlazaRoom } from "./rooms/plaza.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TheatreRoom } from "./rooms/theatre.js";
import { TownRoom } from "./rooms/town.js";

export const MISSION_7 = {
    name: "mission7",
    number: 7,
    firstRoom: "hq",
    startX: -1910,
    medalItemId: 815,
    giftItemId: 816,
    giftEligibility: "gavePerserver",
    phoneAvatar: "herbertPhone",
    phonePose: 1,
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "ClubPenguinSecretAgent2Bold", "cpCCComicrazyBoldItal", "cplcd",
        "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "balloon", "boatHorn", "boatSplash", "boing", "bubble", "bump", "cashRegister", "chamberFire",
        "chamberFreeze", "chamberSlide", "doorBolt", "doorClose", "doorLock", "doorOpen", "doorSwing", "doorThud",
        "doorTurn", "gadgetDoorClose", "gadgetDoorOpen", "gearCrumble", "gearTurn", "getobject", "iceBreak",
        "iceForm", "intromusic", "lampSqueak", "leftJog", "leftStep", "lose", "machineClunk", "machineDing",
        "machineHiss", "machineWhirr", "magnetPull", "map", "penguinHit", "pianoNote1", "pianoNote10", "pianoNote2",
        "pianoNote3", "pianoNote4", "pianoNote5", "pianoNote6", "pianoNote7", "pianoNote8", "pianoNote9",
        "placeobject", "pop", "powerDown", "powerUp", "question", "rightJog", "rightStep", "sculpt", "sfx_select",
        "shakeBox", "shortPiano", "slideClose", "slideOpen", "snoreIn", "snoreOut", "snowCollapse", "snowCrackle",
        "snowHit", "snowPour", "snowSplat", "success", "switch", "targetHit", "targetTurn", "throwSnowball", "tick",
        "tock", "tubes", "unlock", "waterDrain", "waterPour", "waterValve", "waves", "whooshDown", "whooshup"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1440 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Beach", file: "beach", x: -200 },
        { name: "Dock", file: "dock", x: -10 },
        { name: "Town", file: "town", x: -570 },
        { name: "Forts", file: "forts", x: -530 },
        { name: "Plaza", file: "plaza", x: -400 },
        { name: "Pet Shop", file: "petshop", x: -330 },
        { name: "The Stage", file: "theatre", x: -1490 },
        { name: "Pizza Parlor", file: "pizza", x: -1360 },
        { name: "Iceberg", file: "berg", x: -750 }
    ],
    Map: Mission7Map,
    Inventory: Mission7Inventory,
    Questions: MissionQuestions,
    ShellLayer: Mission7ShellLayer,
    PhoneMessage: MissionPhoneMessage,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "CLOCKWORK REPAIRS",
        briefing: "THE CLOCK HAS BROKEN DOWN WHICH IS\nCAUSING PROBLEMS ALL OVER THE ISLAND.\nG HAS REQUESTED YOUR HELP IN FIXING THE\nCLOCK.\n\nMEET HIM IN THE HQ ROOM TO GET STARTED.",
        briefingSize: 72,
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        hq: HQRoom,
        footage: FootageRoom,
        lock: LockRoom,
        gadgetroom: GadgetRoom,
        sportshop: SportShopRoom,
        skivillage: SkiVillageRoom,
        beach: BeachRoom,
        dock: DockRoom,
        minigame: MinigameRoom,
        town: TownRoom,
        forts: FortsRoom,
        clock: ClockRoom,
        plaza: PlazaRoom,
        petshop: PetShopRoom,
        theatre: TheatreRoom,
        piano: PianoRoom,
        pizza: PizzaRoom,
        berg: BergRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            needMagnet: false,
            videoViewed: false,
            videoConvo: false,
            videoWaiting: false,
            gComeback: false,
            lockOpen: false,
            haveMagnet: false,
            testChamber: "none",
            havePerserver: false,
            havePerserver2: false,
            rookieChat: false,
            havePoster: false,
            beachChat: false,
            petIntro: false,
            petChat: false,
            snowmanChat: false,
            targetChat: false,
            haveTarget: false,
            gavePerserver: false,
            gameLine: null,
            haveIceSpring: false,
            haveBucket: false,
            gavePic: false,
            madeGear: false,
            puffleOut: false,
            puffleHappy: false,
            haveGear: false,
            springAdded: false,
            gearAdded: false,
            targetAdded: false,
            clockFixed: false,
            needMusic: false,
            music: false,
            haveMusic: false,
            clockChat: false,
            roryIntro: false
        };
    }
};
