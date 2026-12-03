export function onCatalogTrigger(scene, catalog) {
    const now = scene.time.now;
    const justWalkedOn = now - (scene.catalogTriggerTime ?? 0) > 200;
    scene.catalogTriggerTime = now;

    if(!justWalkedOn) {
        return;
    }

    scene.sceneManager.launch(catalog);
}
