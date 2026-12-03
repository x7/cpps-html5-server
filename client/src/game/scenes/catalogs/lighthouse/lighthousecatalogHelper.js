export function turnCatalogPage(scene, pages, amount) {
    const page = scene.catalogPage + amount;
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
