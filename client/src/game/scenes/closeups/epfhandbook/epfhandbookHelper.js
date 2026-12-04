import handbookData from "../../../gamedata/closeups/epfHandbook.json";

const pages = handbookData.pages;

function getPageKey(index) {
    return `epfhandbook_${pages[index].image}`;
}

export function loadPage(scene, index) {
    scene.load.image(getPageKey(index), `assets/closeups/epfhandbook/pages/${pages[index].image}.webp`);
}

export function showPage(scene, index) {
    if(index < 0 || index >= pages.length || scene.loadingPage) {
        return;
    }

    if(scene.textures.exists(getPageKey(index))) {
        displayPage(scene, index);
        return;
    }

    scene.loadingPage = true;
    loadPage(scene, index);
    scene.load.once("complete", () => {
        scene.loadingPage = false;
        displayPage(scene, index);
    });
    scene.load.start();
}

function displayPage(scene, index) {
    const page = pages[index];
    const previous = scene.pageIndex;

    scene.pageIndex = index;
    scene.pageImage.setTexture(getPageKey(index));
    scene.pageImage.setPosition(page.x, page.y);
    scene.closeZone.setPosition(page.close.x, page.close.y);

    for(const name of ["prev", "next"]) {
        placeCurl(scene, name, page.buttons[name]);
    }

    if(previous != null && previous !== index) {
        scene.textures.remove(getPageKey(previous));
    }
}

function placeCurl(scene, name, button) {
    const curl = scene.curls[name];
    curl.visible = button != null;
    curl.input.enabled = button != null;
    if(button == null) {
        return;
    }

    curl.setPosition(button.x, button.y);
    setCurlState(scene, name, "");
}

export function setCurlState(scene, name, state) {
    scene.curls[name].setFrame(`${pages[scene.pageIndex].image}_${name}${state}`);
}

export function turnPage(scene, name) {
    const direction = name === "next" ? 1 : -1;

    showPage(scene, scene.pageIndex + direction);
}

export function unloadPage(scene) {
    if(scene.pageIndex != null && scene.textures.exists(getPageKey(scene.pageIndex))) {
        scene.textures.remove(getPageKey(scene.pageIndex));
    }
}
