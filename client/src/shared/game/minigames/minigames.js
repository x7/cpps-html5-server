import { launchWithLoading } from "../scenes/loadingHelper.js";

const MINIGAMES = {
    AstroBarrierScene: { room: 900, name: "Astro Barrier", logo: "astro" },
    BeanCountersScene: { room: 901, name: "Bean Counters", logo: "beans" },
    PuffleRoundupScene: { room: 902, name: "Puffle Roundup", logo: "roundup" },
    HydroHopperScene: { room: 903, name: "Hydro Hopper", logo: "hydro" },
    IceFishingScene: { room: 904, name: "Ice Fishing", logo: "fish" },
    CartSurferScene: { room: 905, name: "Cart Surfer", logo: "cart" },
    JetPackAdventureScene: { room: 906, name: "Jet Pack Adventure", logo: "jetpack" },
    ThinIceScene: { room: 909, name: "Thin Ice", logo: "thinice" },
    PizzatronScene: { room: 910, name: "Pizzatron 3000", logo: "pizzatron" },
    CatchinWavesScene: { room: 912, name: "Catchin' Waves", logo: "waves" },
    AquaGrabberScene: { room: 916, name: "Aqua Grabber", logo: "aqua" },
    MyPuffleScene: { room: 917, name: "Paint By Letters: My Puffle", logo: "mypuffle" },
    BurntOutBulbsScene: { room: 918, name: "Paint By Letters: Burnt out Bulbs", logo: "burntoutbulbs" },
    LimeGreenDojoCleanScene: { room: 919, name: "Paint By Letters: Lime Green Dojo Clean", logo: "limegreendojo" },
    MixMasterScene: { room: 926, name: "DJ3K" },
    SoundStudioScene: { room: 926, name: "SoundStudio" },
    PuffleRescueScene: { room: 949, name: "Puffle Rescue", logo: "rescue" },
    SystemDefenderScene: { room: 950, name: "System Defender", logo: "systemdefend" },
    DanceContestScene: { room: 952, name: "Dance Contest", logo: "dancing" },
    PuffleLaunchScene: { room: 955, name: "Puffle Launch", logo: "cannon" },
    BitsAndBoltsScene: { room: 956, name: "Bits & Bolts", logo: "bitsandbolts" },
    PuffleScapeScene: { room: 957, name: "Pufflescape", logo: "pufflescape" },
    SmoothieSmashScene: { room: 959, name: "Smoothie Smash", logo: "smoothie" },
    SpyDrillsScene: { room: 963, name: "Spy Drills", logo: "spydrills" },
    SledRacingScene: { room: 999, name: "Sled Race", logo: "sled" },
    FindFourScene: { name: "Find Four", logo: "four" },
    MancalaScene: { name: "Mancala", logo: "mancala" },
    TreasureHuntScene: { name: "Treasure Hunt", logo: "treasurehunt" },
    SenseiScene: { name: "Card-Jitsu" },
    FireSenseiScene: { name: "Card-Jitsu Fire" },
    WaterSenseiScene: { name: "Card-Jitsu Water" }
};

const CARD_GAMES = {
    38: { name: "Card-Jitsu", logo: "card" },
    32: { name: "Card-Jitsu Fire", title: "Card-Jitsu : Fire", logo: "fire" },
    34: { name: "Card-Jitsu Water", title: "Card-Jitsu : Water", logo: "water" }
};

export const TABLE_GAMES = ["FindFourScene", "MancalaScene", "TreasureHuntScene"];

export function getMinigame(sceneKey) {
    return MINIGAMES[sceneKey];
}

export function getCardGame(stampGroup) {
    return CARD_GAMES[stampGroup];
}

export function getMinigameByRoom(room) {
    return Object.values(MINIGAMES).find((minigame) => minigame.room === room);
}

export function launchMinigame(sceneManager, sceneKey, data = {}) {
    const minigame = MINIGAMES[sceneKey];
    if(minigame == null) {
        sceneManager.launch(sceneKey, data);
        return;
    }

    launchWithLoading(sceneManager, sceneKey, `Loading ${minigame.name}`, data);
}

export function getStampFrame(packet) {
    if(packet.totalGameStamps <= 0) {
        return "noStamps";
    }

    if(packet.gameStamps === packet.totalGameStamps) {
        return isJustCompleted(packet) ? "congrats" : "completed";
    }

    return packet.stamps.length === 0 ? "noNewStamps" : "progress";
}

export function isJustCompleted(packet) {
    return packet.stamps.length > 0 && packet.gameStamps - packet.stamps.length < packet.totalGameStamps;
}

export function hasCoins(packet) {
    return packet.earned != null;
}

export function hasDoubleCoins(packet) {
    return hasCoins(packet) && packet.totalGameStamps > 0 && packet.gameStamps === packet.totalGameStamps;
}

export function fitTitle(title, maxWidth) {
    title.setScale(Math.min(1, maxWidth / title.width));
}
