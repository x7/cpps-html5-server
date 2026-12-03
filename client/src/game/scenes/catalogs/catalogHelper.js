export function turnCatalogPage(scene, pages, amount) {
    goToCatalogPage(scene, pages, scene.catalogPage + amount);
}

export function goToCatalogPage(scene, pages, page) {
    if(page < 0 || page >= pages.length) {
        return;
    }

    for(const object of pages[scene.catalogPage]) {
        object.visible = false;
    }

    for(const object of pages[page]) {
        object.visible = true;
    }

    scene.catalogPage = page;
}

export function showCatalogSecret(secrets, secret) {
    hideCatalogSecrets(secrets);

    for(const object of secrets[secret]) {
        object.visible = true;
    }
}

export function hideCatalogSecrets(secrets) {
    for(const secret of Object.values(secrets)) {
        for(const object of secret) {
            object.visible = false;
        }
    }
}

export function selectCatalogColour(container, colour) {
    for(const object of container.list) {
        object.visible = object.name === colour;
    }

    container.colour = colour;
}

export function selectCatalogHoodie(container, colour, design) {
    container.hoodieColour = colour ?? container.hoodieColour;
    container.hoodieDesign = design ?? container.hoodieDesign;
    selectCatalogColour(container, `${container.hoodieColour}_${container.hoodieDesign}`);
}
