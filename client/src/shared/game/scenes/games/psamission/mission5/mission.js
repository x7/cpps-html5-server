import { ConclusionRoom } from "../missionConclusion.js";
import { MissionQuestions } from "../missionQuestions.js";
import { DIALOG, MESSAGES } from "./dialog.js";
import { Mission5Inventory, Mission5Map, TrackingGoggles } from "./interface.js";
import { AnalyzerRoom } from "./rooms/analyzer.js";
import { BeachRoom } from "./rooms/beach.js";
import { BeaconRoom, TelescopeRoom } from "./rooms/beacon.js";
import { BehindLodgeRoom } from "./rooms/behindlodge.js";
import { CoffeeRoom } from "./rooms/coffee.js";
import { CoffeeMachineRoom } from "./rooms/coffeemachine.js";
import { DockRoom } from "./rooms/dock.js";
import { FortsRoom } from "./rooms/forts.js";
import { GadgetRoom } from "./rooms/gadgetroom.js";
import { HQRoom } from "./rooms/hq.js";
import { LightHouseRoom } from "./rooms/lighthouse.js";
import { LodgeRoom } from "./rooms/lodge.js";
import { PizzaRoom } from "./rooms/pizza.js";
import { PlazaRoom } from "./rooms/plaza.js";
import { SkiVillageRoom } from "./rooms/skivillage.js";
import { SportShopRoom } from "./rooms/sportshop.js";
import { TownRoom } from "./rooms/town.js";

export const MISSION_5 = {
    name: "mission5",
    number: 5,
    firstRoom: "gadgetroom",
    startX: -1600,
    medalItemId: 810,
    giftItemId: 811,
    giftEligibility: "gavePizza",
    mapSound: true,
    questionSound: "question",
    fonts: [
        "BurbankBigCondensedBlack", "BurbankBigRegularBlack", "BurbankBigWideBold", "BurbankSmallBlack",
        "CCComicrazyBold", "CCFaceFront", "cpCCComicrazyBoldItal", "cplcd", "cpRasterGothTwentyEightCndBold", "DSDigital"
    ],
    sounds: [
        "analyzerScan", "analyzerStart", "balloon", "bassDrum", "boing", "bubble", "bump", "calibratorFire",
        "calibratorSpit", "cashRegister", "comb", "crabMusic", "crabWalk", "cuckoo", "cymbal", "cymbal2", "doorBolt",
        "doorClose", "doorLock", "doorOpen", "doorSwing", "doorThud", "doorTurn", "fanWind", "floorDrum", "fuelDrop",
        "getobject", "guitar", "heatSwitch", "hiHat", "intromusic", "lampSqueak", "map", "milkPipe", "mugDown",
        "netDrop", "piano", "placeobject", "pop", "question", "scanFailed", "scanMatch", "scanPicture", "scanResult",
        "sfx_select", "shortPiano", "showClue", "slideClose", "slideOpen", "squirt", "switch", "toaster", "tomTom",
        "tomTom2", "tubes", "typeClue", "waves", "whooshDown", "whooshup"
    ],
    goggles: true,
    spyPhoneLocations: [
        { name: "HQ", file: "hq", x: -1850 },
        { name: "Sport Shop", file: "sportshop", x: -1940 },
        { name: "Ski Village", file: "skivillage", x: -1270 },
        { name: "Lodge", file: "lodge", x: -430 },
        { name: "Beach", file: "beach", x: -10 },
        { name: "Light House", file: "lighthouse", x: -580 },
        { name: "Beacon", file: "beacon", x: -510 },
        { name: "Dock", file: "dock", x: -2940 },
        { name: "Town", file: "town", x: -570 },
        { name: "Forts", file: "forts", x: -240 },
        { name: "Coffee Shop", file: "coffee", x: -720 },
        { name: "Plaza", file: "plaza", x: -390 },
        { name: "Pizza Parlor", file: "pizza", x: -1260 }
    ],
    Map: Mission5Map,
    Inventory: Mission5Inventory,
    Questions: MissionQuestions,
    Lights: TrackingGoggles,
    dialog: DIALOG,
    messages: MESSAGES,
    text: {
        title: "SECRET OF THE FUR",
        briefing: "HELP SOLVE THE MYSTERY OF THE FUR\nFOUND IN PREVIOUS MISSIONS.\n\nMEET G IN THE GADGET ROOM TO GET \nSTARTED.",
        help: "- You can talk to penguins by clicking on them.\n- Click the mouse to advance the conversation faster or press\n  the space bar.\n- Click the map in the top left corner to travel around Club\n  Penguin (or use your spy phone's transporter).\n- Remember that your spy phone has gadgets that may help you.\n- To hold an item, pick it up, then place it in an empty square.\n- Be careful not to lose any items.\n- Try using different items on things or with each other to see\n  what happens.\n- To scroll, press and hold the scroll arrows.",
        giftButton: "Get Gift"
    },
    rooms: {
        gadgetroom: GadgetRoom,
        analyzer: AnalyzerRoom,
        hq: HQRoom,
        sportshop: SportShopRoom,
        skivillage: SkiVillageRoom,
        lodge: LodgeRoom,
        behindlodge: BehindLodgeRoom,
        beach: BeachRoom,
        lighthouse: LightHouseRoom,
        beacon: BeaconRoom,
        telescope: TelescopeRoom,
        dock: DockRoom,
        town: TownRoom,
        coffee: CoffeeRoom,
        coffeemachine: CoffeeMachineRoom,
        forts: FortsRoom,
        plaza: PlazaRoom,
        pizza: PizzaRoom,
        conclusion: ConclusionRoom
    },
    createState() {
        return {
            fixing: false,
            comeback: false,
            fur1Analyzed: false,
            fur2Analyzed: false,
            fur3Analyzed: false,
            gaveFur: false,
            gaveMission: false,
            haveFan: false,
            messConvo: false,
            cocoaConvo: false,
            cocoaFixed: false,
            fixedConvo: false,
            haveMug: false,
            mugInMachine: false,
            cocoaPoured: false,
            milkConnected: false,
            sauceAdded: false,
            machineHot: false,
            haveCocoa: false,
            pizzaIntro: false,
            pizzaMessConvo: false,
            askPizza: false,
            takeSauces: false,
            deliverPizza: false,
            haveCSauce: false,
            haveHSauce: false,
            havePizza: false,
            gavePizza: false,
            haveCandle: false,
            takenCandle: null,
            lodgeCandleTaken: false,
            stoppedArguing: false,
            checkBeacon: false,
            haveRope: false,
            haveNet: false,
            gasFloating: false,
            gasCut: false,
            haveFuel: false,
            addedCocoa: false,
            addedSauce: false,
            addedFuel: false,
            trackingReady: false,
            haveTracking: false,
            needToCalibrate: false,
            toldCreature: false,
            sawCreature: false,
            trapSet: false,
            crabCaught: false,
            haveCrab: false,
            haveFur: false,
            waitingForCrab: false,
            gaveCrab: false,
            needEvidence: false,
            finalFur: false
        };
    }
};
