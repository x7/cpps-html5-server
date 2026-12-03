import { showFeatureNotAdded } from "../../error/errorHelper";
import { isNewTriggerEntry } from "./triggerHelper";

// TODO: launch the actual minigames once they exist
export function onGameTrigger(scene, game) {
    if(!isNewTriggerEntry(scene, game)) {
        return;
    }

    showFeatureNotAdded();
}
