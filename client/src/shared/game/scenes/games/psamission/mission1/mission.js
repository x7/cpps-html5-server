import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission1Inventory, Mission1Map, Mission1Questions } from "./interface.js";
import { AuntArcticRoom } from "./rooms/auntarctic.js";
import { ConclusionRoom } from "../missionConclusion.js";
import { IcebergRoom } from "./rooms/iceberg.js";
import { IceRinkRoom } from "./rooms/icerink.js";
import { MinigameRoom } from "./rooms/minigame.js";
import { MountainRoom } from "./rooms/mountain.js";
import { PetShopRoom } from "./rooms/petshop.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TallMountainRoom, TallMountainTopRoom } from "./rooms/tallmountain.js";
import { TelescopeRoom } from "./rooms/telescope.js";

export const MISSION_1 = {
    name: "mission1",
    firstRoom: "auntarctic",
    startX: -200,
    medalItemId: 801,
    giftItemId: 802,
    giftEligibility: "spyGavePictures",
    emptyHandToTalk: true,
    answerLimit: 3,
    questionSound: "snd27",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazy", "CCComicrazyBold", "cpCCComicrazyBoldItal", "ClubPenguinSecretAgent2", "cplcd",
        "cpRasterGothTwentyEightCndBold"
    ],
    sounds: [
        "boing", "cannon", "flagflap", "getobject", "hitsnow1", "intromusic", "IRsnd31", "IRsnd32", "IRsnd33",
        "IRsnd38", "map", "paper", "placeobject", "puffle1", "sfx_select", "snd27", "splash", "switch", "TMsnd38",
        "whooshDown", "whooshup", "wind"
    ],
    spyPhoneLocations: [
        { name: "Ice Rink", file: "icerink", x: -50 },
        { name: "Pet Shop", file: "petshop", x: -250 },
        { name: "Iceberg", file: "iceberg" },
        { name: "Ski Mountain", file: "mountain", x: -250 },
        { name: "Sport Shop", file: "sportshop", x: -50 },
        { name: "Tallest Mtn", file: "tallmountain" },
        { name: "Aunt Arctic's", file: "auntarctic", x: -40 }
    ],
    Map: Mission1Map,
    Inventory: Mission1Inventory,
    Questions: Mission1Questions,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "THE MISSING PUFFLES",
        briefing: "AUNT ARCTIC... FAMOUS REPORTER FOR THE \nCLUB PENGUIN TIMES... HAS LOST TWO OF HER\nPET PUFFLES. \n\nIT IS YOUR ASSIGNMENT TO FIND AND RESCUE\nTHEM.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n   Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll faster, just press the scroll arrows.",
        giftButton: "Get Letter"
    },
    rooms: {
        auntarctic: AuntArcticRoom,
        iceberg: IcebergRoom,
        icerink: IceRinkRoom,
        minigame: MinigameRoom,
        mountain: MountainRoom,
        petshop: PetShopRoom,
        sportshop: SportShopRoom,
        tallmountain: TallMountainRoom,
        tallmountaintop: TallMountainTopRoom,
        telescope: TelescopeRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        let socksAmount = 0;
        while(socksAmount % 10 === 0) {
            socksAmount = Math.floor(Math.random() * 79 + 20);
        }

        return {
            socksAmount: socksAmount,
            spyGotPictures: false,
            spyGavePictures: false,
            spyGotGraphook: false,
            spyGotLPShooter: false,
            auntArcticMode: 0,
            auntConvo1: false,
            spyCanGetGadgets: false,
            spySavedPenguins: false,
            spyNeedFixTelescope: false,
            telescopeFixed: false,
            sawPuffle: false,
            ending: false,
            savedPuffles: false,
            gAwareOfSpy: false,
            startGame: false
        };
    }
};
