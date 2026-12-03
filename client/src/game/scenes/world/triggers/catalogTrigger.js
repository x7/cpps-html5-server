import { isNewTriggerEntry } from "./triggerHelper";

export function onCatalogTrigger(scene, catalog) {
    if(!isNewTriggerEntry(scene, catalog)) {
        return;
    }

    scene.sceneManager.launch(catalog);
}
