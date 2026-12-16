import Phaser from "phaser";
import { getLocaleText } from "../movie/moviePlayer.js";

export const FIRE_MOVIE = {
    assetKey: "cardjitsufire_",
    assetPath: "/shared/assets/games/cardjitsufire",
    atlasPrefix: "cardjitsufire-",
    options: { masks: "groups", tints: "folded", exactLabels: true, firstNameWins: true, keepFieldText: true }
};

const TEXT_LIFT = 3.5;
const BUTTON_TEXT_LIFT = 2.5;

export function createFireScripts() {
    return {
        frames: {
            "spinnerTablet:9": (tablet) => {
                tablet.child("flame_mc").visible = tablet.vars.chosen;
                tablet.child("glowText").visible = tablet.vars.chosen;
            },
            "spinnerNumber:1": (number) => number.gotoAndStop(number.parent.vars.number),
            "finishStar:29": (star) => {
                star.stop();
                star.child("superScript_mc").visible = true;
            },
            "awardSensei:1": (sensei) => {
                sensei.child("speech").visible = false;
            },
            "awardSenseiPoint:47": (sensei) => {
                sensei.parent.child("speech").visible = true;
            }
        }
    };
}

export function mixColours(base, colour, amount) {
    const { ColorWithColor } = Phaser.Display.Color.Interpolate;
    const { r: red, g: green, b: blue } = ColorWithColor(toRGB(base), toRGB(colour), 1, amount);

    return Phaser.Display.Color.GetColor(red, green, blue);
}

function toRGB(colour) {
    return Phaser.Display.Color.IntegerToRGB(colour);
}

export function setPlaceText(clip, place) {
    clip.setText(getLocaleText(`ui_after_num${place}`));
}

export function raiseText(clip) {
    clip.offsetY = -TEXT_LIFT;
}

export function setButtonText(clip, textId) {
    clip.offsetY = -BUTTON_TEXT_LIFT;
    clip.setText(getLocaleText(textId));
}
