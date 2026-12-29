import { launchMinigame } from "../../../../../shared/game/minigames/minigames.js";
import { showFeatureNotAdded } from "../../error/errorHelper.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { SCENE_GAME_AQUA_GRABBER, SCENE_GAME_ASTRO_BARRIER, SCENE_GAME_BEAN_COUNTERS, SCENE_GAME_CART_SURFER, SCENE_GAME_CATCHIN_WAVES, SCENE_GAME_DANCE_CONTEST, SCENE_GAME_FIRE_SENSEI, SCENE_GAME_HYDRO_HOPPER, SCENE_GAME_ICE_FISHING, SCENE_GAME_JET_PACK_ADVENTURE, SCENE_GAME_MIX_MASTER, SCENE_GAME_PIZZATRON, SCENE_GAME_PUFFLE_RESCUE, SCENE_GAME_PUFFLE_ROUNDUP, SCENE_GAME_SENSEI, SCENE_GAME_SPY_DRILLS, SCENE_GAME_SYSTEM_DEFENDER, SCENE_GAME_THIN_ICE, SCENE_GAME_WATER_SENSEI } from "../../sceneNames.js";

const GAMES = {
    beans: { scene: SCENE_GAME_BEAN_COUNTERS, prompt: "Would you like to play\nBean Counters?" },
    thinice: { scene: SCENE_GAME_THIN_ICE, prompt: "Would you like to play\nThin Ice?" },
    astro: { scene: SCENE_GAME_ASTRO_BARRIER, prompt: "Would you like to play\nAstro Barrier?" },
    cart: { scene: SCENE_GAME_CART_SURFER, prompt: "Would you like to go\nCart Surfing?" },
    fish: { scene: SCENE_GAME_ICE_FISHING, prompt: "Would you like to go\nIce Fishing?" },
    hydro: { scene: SCENE_GAME_HYDRO_HOPPER, prompt: "Would you like to play\nHydro Hopper?" },
    roundup: { scene: SCENE_GAME_PUFFLE_ROUNDUP, prompt: "Would you like to play\nPuffle Roundup?" },
    dancing: { scene: SCENE_GAME_DANCE_CONTEST, prompt: "Would you like to play\nDance Contest?" },
    mixmaster: { scene: SCENE_GAME_MIX_MASTER, prompt: "Would you like to play\nDJ3K?" },
    waves: { scene: SCENE_GAME_CATCHIN_WAVES, prompt: "Would you like to\ncatch some waves?" },
    rescue: { scene: SCENE_GAME_PUFFLE_RESCUE, prompt: "Would you like to play\nPuffle Rescue?" },
    jetpack: { scene: SCENE_GAME_JET_PACK_ADVENTURE, prompt: "Would you like to play\nJet Pack Adventure?" },
    pizzatron: { scene: SCENE_GAME_PIZZATRON, prompt: "Would you like to play\nPizzatron 3000?" },
    aqua: { scene: SCENE_GAME_AQUA_GRABBER, prompt: "Would you like to play\nAqua Grabber?" },
    systemdefend: { scene: SCENE_GAME_SYSTEM_DEFENDER, prompt: "Would you like to play\nSystem Defender?" },
    spydrills: { scene: SCENE_GAME_SPY_DRILLS, prompt: "Would you like to play\nSpy Drills?" },
    sensei: { scene: SCENE_GAME_SENSEI, prompt: "Would you like to talk\nto the Sensei?" },
    firesensei: { scene: SCENE_GAME_FIRE_SENSEI, prompt: "Would you like to talk\nto the Sensei?" },
    watersensei: { scene: SCENE_GAME_WATER_SENSEI, prompt: "Would you like to talk\nto the Sensei?" }
};

export function onGameTrigger(scene, game) {
    const info = GAMES[game];
    if(info == null) {
        showFeatureNotAdded();
        return;
    }

    showPrompt("question", info.prompt, null, () => {
        closePrompt();
        launchMinigame(scene.sceneManager, info.scene);
    });
}
