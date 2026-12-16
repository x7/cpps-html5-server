const ART_WIDTH = 990;
const ART_HEIGHT = 740;

export function showArt(scene, artIndex) {
    const count = scene.artList.length;
    if(count === 0) {
        return;
    }

    scene.artIndex = (artIndex + count) % count;
    scene.page.setText(`${scene.artIndex + 1} / ${count}`);
    loadArt(scene, scene.artList[scene.artIndex]);
}

function loadArt(scene, url) {
    const key = `penguinart_${url}`;
    if(scene.textures.exists(key)) {
        setArt(scene, key);
        return;
    }

    scene.artwork.visible = false;
    scene.loading.visible = true;
    scene.loading.play("penguinart_loading");
    scene.load.image(key, url);
    scene.load.once(`filecomplete-image-${key}`, () => {
        if(scene.artList[scene.artIndex] === url) {
            setArt(scene, key);
        }
    });
    scene.load.once("loaderror", () => stopLoading(scene));
    scene.load.start();
}

function setArt(scene, key) {
    stopLoading(scene);
    scene.artwork.setTexture(key);
    scene.artwork.setDisplaySize(ART_WIDTH, ART_HEIGHT);
    scene.artwork.visible = true;
}

function stopLoading(scene) {
    scene.loading.stop();
    scene.loading.visible = false;
}
