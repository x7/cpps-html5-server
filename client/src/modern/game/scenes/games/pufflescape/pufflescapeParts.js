import { libraries } from "./pufflescapeData.js";
import { DisplayClip } from "./player/displayClip.js";

export function newPart(game, name, library = libraries.Main) {
    return new DisplayClip(game.scene, null, library.symbols[name], library);
}

export function newEmptyClip(game) {
    return new DisplayClip(game.scene, null, "empty", libraries.Main);
}

export function newLevelRoot(game, levelName) {
    return new DisplayClip(game.scene, null, "root", libraries[levelName]);
}

export function placePart(clip, x, y, scale = 1) {
    clip.x = x;
    clip.y = y;
    clip.scaleX = scale;
    clip.scaleY = scale;
}

export function makeButton(clip, onClick) {
    clip.buttonMode = true;
    clip.mouseChildren = false;
    clip.stop();
    clip.on("click", onClick);
}

export function showScreen(game, screen) {
    const { clip } = screen;
    game.main.attachClip(clip);
    clip.mouseEnabled = true;
    clip.mouseChildren = true;
    clip.visible = true;
    screen.shown = true;
    clip.gotoAndPlay("start");
}
