import { launchMinigame } from "../../../minigames/minigames.js";
import { playSteps } from "../../stepHelper.js";

const HIGHLIGHT_ALPHA = 0.4;
const ALMOST_INVISIBLE = 0.001;

export function getAtlasKey(scene) {
    return `library-${scene.book}`;
}

export function showPage(scene, pageIndex) {
    scene.layer?.destroy();
    scene.time.removeAllEvents();
    scene.layer = scene.add.container(0, 0);
    scene.page = addPiece(scene, `page${pageIndex}`);
    for(const button of scene.pages[pageIndex].buttons) {
        addButton(scene, button);
    }
}

function addPiece(scene, frame) {
    const image = scene.add.image(0, 0, getAtlasKey(scene), frame);
    scene.layer.add(image);

    return image;
}

function addButton(scene, button) {
    const hover = button.hover ? createHover(scene, button.hover) : null;
    const target = button.shape ? addShape(scene, button.shape) : addArea(scene, button.area);
    target.on("pointerup", () => {
        runAction(scene, button);
    });

    if(hover != null) {
        target.on("pointerover", hover.start);
        target.on("pointerout", hover.stop);
    }
}

function addShape(scene, piece) {
    const image = addPiece(scene, piece);
    image.setAlpha(ALMOST_INVISIBLE);
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });

    return image;
}

function addArea(scene, area) {
    const zone = scene.add.zone(area.x, area.y, area.width, area.height);
    zone.setOrigin(0, 0);
    zone.setInteractive({ useHandCursor: true });
    scene.layer.add(zone);

    return zone;
}

function createHover(scene, hover) {
    const hovers = {
        showPiece: showPieceOnHover,
        swapPage: swapPageOnHover,
        highlight: highlightOnHover,
        curlPage: curlPageOnHover
    };

    return hovers[hover.type](scene, hover);
}

function showPieceOnHover(scene, { piece }) {
    const image = addPiece(scene, piece);
    image.visible = false;

    return {
        start: () => image.setVisible(true),
        stop: () => image.setVisible(false)
    };
}

function swapPageOnHover(scene, { piece }) {
    const page = scene.page;
    const normalFrame = page.frame.name;

    return {
        start: () => page.setFrame(piece),
        stop: () => page.setFrame(normalFrame)
    };
}

function highlightOnHover(scene, { piece }) {
    const image = addPiece(scene, piece);
    image.setAlpha(0);

    return {
        start: () => image.setAlpha(HIGHLIGHT_ALPHA),
        stop: () => image.setAlpha(0)
    };
}

function curlPageOnHover(scene, { piece, frames, curlFrom, uncurlFrom }) {
    const image = addPiece(scene, `${piece}:0`);
    const showFrame = (frame) => image.setFrame(`${piece}:${frame % frames}`);

    return {
        start: () => playSteps(scene, image, curlFrom, uncurlFrom - 1, showFrame),
        stop: () => playSteps(scene, image, uncurlFrom, frames, showFrame)
    };
}

function runAction(scene, button) {
    const actions = {
        turnToPage: () => showPage(scene, button.page),
        close: () => scene.sceneManager.stop(scene.sceneKey),
        pickUpItem: () => scene.hooks.pickUpItem(button.item),
        openBook: () => scene.sceneManager.launch(scene.hooks.bookScene, { book: button.book }),
        playGame: () => playGame(scene, button.game),
        adoptPuffle: () => scene.hooks.adoptPuffle(button.puffle)
    };

    actions[button.action]();
}

function playGame(scene, name) {
    scene.sceneManager.stop(scene.sceneKey);
    launchMinigame(scene.sceneManager, scene.hooks.games[name]);
}
