export function loadGridIcon(scene, itemId, onLoad, onError) {
    const key = `${scene.gridIcons.key}_${itemId}`;
    if(scene.textures.exists(key)) {
        onLoad();
        return;
    }

    const completeEvent = `filecomplete-multiatlas-${key}`;
    const onComplete = () => {
        scene.load.off("loaderror", onFail);
        onLoad();
    };

    const onFail = (file) => {
        if(file.key !== key) {
            return;
        }

        scene.load.off("loaderror", onFail);
        scene.load.off(completeEvent, onComplete);
        onError();
    };

    scene.load.on("loaderror", onFail);
    scene.load.once(completeEvent, onComplete);

    scene.load.multiatlas(key, `${scene.gridIcons.path}/${itemId}.json`, scene.gridIcons.path);
    if(!scene.load.isLoading()) {
        scene.load.start();
    }
}
