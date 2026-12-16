import { raiseGameFrame } from "./pufflescapeButtons.js";
import { setFrameRate } from "./pufflescapeClock.js";
import { localize } from "./pufflescapeData.js";
import { newPart } from "./pufflescapeParts.js";
import { setPuffleColor } from "./pufflescapePuffle.js";
import { playIntroMusic, setMusicVolume } from "./pufflescapeSounds.js";

const MAX_PUFFLES = 22;
const COLOR_FRAMES = { blue: 1, pink: 2, black: 3, green: 4, purple: 5, red: 6, yellow: 7, white: 8, orange: 9, brown: 10, rainbow: 11 };
const HAPPY_FRAME = 2;
const DEFAULT_FRAME = 3;

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

export function createPuffleSelect(game, puffleColors) {
    const clip = newPart(game, "ui.PuffleSelectScreen");
    const colors = puffleColors.filter((color) => COLOR_FRAMES[color] != null).slice(0, MAX_PUFFLES);
    clip.getPart("puffleNameText").text = localize("puffleselect_choose") + localize("puffleselect_yourpuffle");
    clip.getPart("nextButton").visible = false;
    clip.stop();
    for(let i = 0; i < MAX_PUFFLES; i++) {
        const puffle = clip.getPart("puffle" + i);
        puffle.stop();
        puffle.getPart("art").stop();
        puffle.visible = false;
        puffle.graphics.beginFill(0xffffff, 0);
        puffle.graphics.drawRect(-75, -88, 149, 152);
        puffle.graphics.endFill();
    }

    if(colors.length === 0) {
        addPuffle(game, clip, 0, "white", "DEFAULT", DEFAULT_FRAME);
    }

    for(let i = 0; i < colors.length; i++) {
        addPuffle(game, clip, i, colors[i], capitalize(colors[i]), HAPPY_FRAME);
    }

    return { clip: clip, hasPuffles: colors.length > 0 };
}

function addPuffle(game, clip, index, color, name, mood) {
    const puffle = clip.getPart("puffle" + index);
    puffle.visible = true;
    puffle.mouseChildren = false;
    puffle.gotoAndStop(COLOR_FRAMES[color]);
    puffle.getPart("art").gotoAndStop(mood);

    const pose = puffle.getPart("art").getPart("art");
    pose.gotoAndStop(Math.floor(pose.totalFrames * Math.random()) + 1);
    const states = pose.getPart("art");
    puffle.on("click", () => {
        playState(states, "press");
        choosePuffle(game, color);
    });

    puffle.on("mouseOver", () => {
        playState(states, "over");
        clip.getPart("puffleNameText").text = localize("puffleselect_choose") + name;
    });
}

function playState(states, label) {
    states.gotoAndStop(label);
    const animation = states.children[0].totalFrames === 1 ? states.children[1] : states.children[0];
    animation.gotoAndPlay(1);
    animation.addFrameScript(animation.totalFrames, () => states.gotoAndStop("still"));
}

function choosePuffle(game, color) {
    const { clip } = game.ui.puffleSelect;
    setPuffleColor(game.puffle, color);
    clip.visible = false;
    clip.detach();
    setFrameRate(game, 45);
    setFrameRate(game, 24);
    if(color !== "rainbow") {
        playIntro(game, "art.Intro" + capitalize(color));
    }
}

function playIntro(game, name) {
    const clip = newPart(game, name);
    clip.x = 375;
    clip.y = 200;
    clip.addFrameScript(clip.totalFrames, () => {
        clip.stop();
        setFrameRate(game, 45);
        clip.detach();
    });

    game.main.attachClip(clip);
}

export function showPuffleSelect(game) {
    const { clip, hasPuffles } = game.ui.puffleSelect;
    setFrameRate(game, 24);
    game.main.attachClip(clip);
    raiseGameFrame(game);
    if(!hasPuffles) {
        choosePuffle(game, "white");
    }

    playIntroMusic(game);
    setMusicVolume(game, 0.5);
}
