import { SCENE_CLOSEUP_GIVE_TOUR } from "../scenes/closeups/givetour/givetour.js";

export const TOUR_GUIDE_HAT = 428;
export const TOUR_HAT_REQUIRED = "Sorry, you must wear the tour guide\nhat to use this feature";

export function openTourBooth(sceneManager, client, tourScene) {
    const closeup = client.ownsItem(TOUR_GUIDE_HAT) ? SCENE_CLOSEUP_GIVE_TOUR : tourScene;
    sceneManager.launch(closeup);
}
