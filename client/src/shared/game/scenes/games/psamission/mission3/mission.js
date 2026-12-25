import { ConclusionRoom } from "../missionConclusion.js";
import { MissionLights } from "../missionLights.js";
import { MissionQuestions } from "../missionQuestions.js";
import { MissionPhoneMessage } from "../missionSpeech.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission3Inventory, Mission3Map } from "./interface.js";
import { BoilerRoom, FuseBoxRoom } from "./rooms/boilerroom.js";
import { ComputerRoom } from "./rooms/computer.js";
import { GiftShopRoom } from "./rooms/giftshop.js";
import { DrawerRoom, HQRoom, VideoScreenRoom } from "./rooms/hq.js";
import { NightClubRoom } from "./rooms/nightclub.js";
import { OfficeRoom, UnderCouchRoom } from "./rooms/office.js";
import { PowerBoxRoom, RoofTopRoom } from "./rooms/rooftop.js";
import { TownRoom } from "./rooms/town.js";
import { VaultLockRoom, VaultRoom } from "./rooms/vault.js";

export const MISSION_3 = {
    name: "mission3",
    number: 3,
    firstRoom: "giftshop",
    startX: -2960,
    medalItemId: 805,
    giftItemId: 806,
    giftEligibility: "powerOn",
    emptyHandToTalk: true,
    phoneAvatar: "gPhone",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCFaceFront", "CCFaceFrontBold", "cpCCComicrazyBoldItal", "cplcd", "cpRasterGothTwentyEightCndBold", "sans"
    ],
    sounds: [
        "boilerMusic", "bubble", "bump", "cashRegister", "chair", "coinsFalling", "coinsLanding", "computerBeep",
        "computerOn", "danceMusic", "diskLoading", "drawerOpen", "getobject", "guitar", "hum", "intromusic", "jingle",
        "key", "lampSqueak", "lid", "map", "placeobject", "question", "scan", "scanDone", "sfx_select", "switch",
        "unlock", "whooshDown", "whooshup", "wrench", "wrong"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "Gift Shop", file: "giftshop", x: -1940 },
        { name: "Town", file: "town", x: -550 },
        { name: "Night Club", file: "nightclub", x: -960 },
        { name: "Boiler Room", file: "boilerroom", x: -1920 },
        { name: "HQ", file: "hq", x: -1850 }
    ],
    Map: Mission3Map,
    Inventory: Mission3Inventory,
    Questions: MissionQuestions,
    Lights: MissionLights,
    PhoneMessage: MissionPhoneMessage,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "CASE OF THE MISSING COINS",
        briefing: "THE COINS HAVE GONE MISSING FROM THE \nVAULT IN THE GIFT SHOP. \n\nREPORT TO THE GIFT SHOP TO INVESTIGATE. \nANOTHER AGENT WILL MEET YOU THERE.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n   Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Card"
    },
    rooms: {
        giftshop: GiftShopRoom,
        office: OfficeRoom,
        undercouch: UnderCouchRoom,
        computer: ComputerRoom,
        vaultlock: VaultLockRoom,
        vault: VaultRoom,
        rooftop: RoofTopRoom,
        powerbox: PowerBoxRoom,
        town: TownRoom,
        nightclub: NightClubRoom,
        boilerroom: BoilerRoom,
        fusebox: FuseBoxRoom,
        hq: HQRoom,
        drawer: DrawerRoom,
        videoscreen: VideoScreenRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        const digit = () => Math.floor(Math.random() * 9);

        return {
            combination: [digit(), digit(), digit(), digit()],
            darkRooms: [],
            metAgent: false,
            closedDoor: false,
            doorLocked: false,
            doorOpening: false,
            doorOpen: false,
            viewedVault: false,
            foundCoins: false,
            coinsDown: false,
            gotMessage: false,
            viewedVideo: false,
            viewedVideo2: false,
            readyForVideo: false,
            knowRoof: false,
            drawerOpen: false,
            haveKey: false,
            officeDoorUnlocked: false,
            checkedDoor: false,
            haveBootDisk: false,
            diskInComputer: false,
            computerOn: false,
            havePaperClip: false,
            haveFlashLight: false,
            boxOpen: false,
            boxBlowingUp: false,
            boxBlown: false,
            powerOn: true,
            needEvidence: false,
            haveEvidence: false,
            visitedNC: false,
            visitedFuse: false,
            gaveMission: false
        };
    }
};
