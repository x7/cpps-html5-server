import { runQueue } from "./clips.js";
import { boxHasPoint } from "./hitTests.js";
import { current } from "./movieState.js";

export function pointerMove(movie, x, y) {
    movie.mouse.x = x / current.ui.stageScale;
    movie.mouse.y = y / current.ui.stageScale;

    const target = findButton(movie, x, y);
    const hasHand = target != null && target.useHandCursor !== false;
    movie.scene.input.setDefaultCursor(hasHand ? "pointer" : "default");
    if(target === movie.hover) {
        return;
    }

    const previous = movie.hover;
    movie.hover = target;
    if(previous != null) {
        previous.state = "u";
        fireButton(previous, "rollOut");
    }

    if(target != null) {
        target.state = movie.pressed === target ? "d" : "o";
        playButtonSound(target, "over");
        fireButton(target, "rollOver");
    }

    runQueue(movie);
}

export function pointerDown(movie, x, y) {
    pointerMove(movie, x, y);
    sendMouseEvent(movie.root, "mouseDown");

    const target = movie.hover;
    if(target != null) {
        movie.pressed = target;
        target.state = "d";
        playButtonSound(target, "down");
        fireButton(target, "press");
    }

    runQueue(movie);
}

export function pointerUp(movie, x, y) {
    pointerMove(movie, x, y);
    sendMouseEvent(movie.root, "mouseUp");
    runQueue(movie);

    const target = movie.pressed;
    movie.pressed = null;
    if(target == null || target.removed) {
        return;
    }

    if(target !== movie.hover) {
        fireButton(target, "releaseOutside");
        runQueue(movie);

        return;
    }

    target.state = "o";
    fireButton(target, "release");
    runQueue(movie);
}

function findButton(movie, x, y) {
    const hit = movie.hitList.findLast(({ clip, box }) => !clip.removed && boxHasPoint(box, x, y) && isEnabled(clip));

    return hit?.clip ?? null;
}

function isEnabled(clip) {
    const check = clip.movie.scripts.buttons[clip.key]?.enabled;

    return check == null || check(clip);
}

function playButtonSound(clip, state) {
    const sound = clip.sounds?.[state];
    if(sound != null) {
        clip.movie.scripts.playSound(sound);
    }
}

function fireButton(clip, type) {
    const handler = "on" + type[0].toUpperCase() + type.slice(1);
    clip[handler]?.(clip);
    clip.movie.scripts.buttons[clip.key]?.[type]?.(clip);
}

function sendMouseEvent(clip, type) {
    if(clip.removed) {
        return;
    }

    clip.events[type]?.(clip);
    for(const child of clip.children.slice()) {
        sendMouseEvent(child, type);
    }
}
