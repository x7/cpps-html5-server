export function showPage(scene, page) {
    if(page < 0 || page > scene.spreads.length) {
        return;
    }

    const isOpen = page > 0;
    scene.page = page;

    for(const coverObject of scene.coverObjects) {
        coverObject.visible = !isOpen;
    }

    for(const bookObject of scene.bookObjects) {
        bookObject.visible = isOpen;
    }

    for(let i = 0; i < scene.spreads.length; i++) {
        scene.spreads[i].visible = i === page - 1;
    }

    scene.unlockZone.visible = page >= 2;
    scene.nextZone.visible = isOpen && page < scene.spreads.length;
}
