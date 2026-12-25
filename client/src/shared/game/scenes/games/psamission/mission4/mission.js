import { ConclusionRoom } from "../missionConclusion.js";
import { MissionQuestions } from "../missionQuestions.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission4Inventory, Mission4Map } from "./interface.js";
import { BeachRoom } from "./rooms/beach.js";
import { BeaconRoom, TelescopeRoom } from "./rooms/beacon.js";
import { CliffRoom, FallAnimationRoom, Maze1Room, Maze2Room, Maze3Room, Maze4Room, Maze5Room } from "./rooms/cliff.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { GRoom } from "./rooms/groom.js";
import { HQRoom } from "./rooms/hq.js";
import { LightHouseRoom } from "./rooms/lighthouse.js";
import { LodgeRoom } from "./rooms/lodge.js";
import { MiniGameRoom } from "./rooms/minigame.js";
import { MountainRoom } from "./rooms/mountain.js";
import { SkiLiftRoom } from "./rooms/skilift.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";

export const MISSION_4 = {
    name: "mission4",
    number: 4,
    firstRoom: "hq",
    startX: -560,
    medalItemId: 808,
    giftItemId: 809,
    giftEligibility: "liftFixed",
    emptyHandToTalk: true,
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCFaceFront", "cpCCComicrazyBoldItal", "cplcd", "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "alarmClock", "balloon", "bassDrum", "bubble", "bump", "cashRegister", "cuckoo", "cymbal", "cymbal2",
        "digging", "doorBolt", "doorClose", "doorLock", "doorOpen", "doorThud", "doorTurn", "floorDrum", "footstep",
        "getobject", "guitar", "hiHat", "intromusic", "lampSqueak", "landing", "map", "pantsFall", "piano",
        "placeobject", "pop", "question", "scan", "scanDone", "scanUnlock", "sfx_select", "shoot", "skiLift", "slide",
        "slideClose", "slideOpen", "slideShut", "sticksBreak", "switch", "tomTom", "tomTom2", "tumble", "whooshDown",
        "whooshup", "wind"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1940 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Lodge", file: "lodge", x: -430 },
        { name: "Mountain", file: "mountain", x: -100 },
        { name: "Beach", file: "beach", x: -10 },
        { name: "Light House", file: "lighthouse", x: -580 },
        { name: "Beacon", file: "beacon", x: -510 }
    ],
    Map: Mission4Map,
    Inventory: Mission4Inventory,
    Questions: MissionQuestions,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "AVALANCHE RESCUE",
        briefing: "THERE HAS BEEN AN AVALANCHE AT \nTHE MOUNTAIN, AND YOUR HELP IS NEEDED. \n\nREPORT TO THE HQ AND G WILL GIVE \nFURTHER DETAILS.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        hq: HQRoom,
        gadgetroom: GadgetRoom,
        sportshop: SportShopRoom,
        groom: GRoom,
        skivillage: SkiVillageRoom,
        skilift: SkiLiftRoom,
        lodge: LodgeRoom,
        beach: BeachRoom,
        lighthouse: LightHouseRoom,
        beacon: BeaconRoom,
        telescope: TelescopeRoom,
        mountain: MountainRoom,
        maze01: Maze1Room,
        maze02: Maze2Room,
        maze03: Maze3Room,
        maze04: Maze4Room,
        maze05: Maze5Room,
        cliff: CliffRoom,
        fallanimation: FallAnimationRoom,
        minigame: MiniGameRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        const mazePaths = [[1, 2, 3, 4, 5], [3, 1, 4, 2, 5], [4, 3, 2, 5, 1]];
        const mazeNum = Math.floor(Math.random() * 3) + 1;

        return {
            mazeNum: mazeNum,
            mazePath: mazePaths[mazeNum - 1],
            mazeRoomNum: 0,
            gadgetRoomOpen: false,
            triedDoor: false,
            askedG: false,
            haveShooter: false,
            haveFlashLight: false,
            haveBelt: false,
            havePole: false,
            haveRope: false,
            haveFur: false,
            haveTelescope: false,
            telescopeInGRoom: false,
            liftFixed: false,
            sadHappy: false,
            penguinsRescued: false
        };
    }
};
