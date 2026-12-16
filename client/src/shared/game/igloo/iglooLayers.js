export function addIglooImage(scene, key, frame) {
    const image = scene.add.image(0, 0, key, frame);
    image.setOrigin(0, 0);

    return image;
}

export function showIglooLayers(layers, key) {
    for(const [name, image] of Object.entries(layers)) {
        showIglooLayer(image, key, name);
    }
}

function showIglooLayer(image, key, frame) {
    image.visible = image.scene.textures.get(key).has(frame);
    if(image.input) {
        image.input.enabled = image.visible;
    }

    if(image.visible) {
        image.setTexture(key, frame);
    }
}
