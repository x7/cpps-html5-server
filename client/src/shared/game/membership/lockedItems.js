import Phaser from "phaser";
import { isMember } from "./membership.js";

const LOCKED_TINT = 0x808080;

export function isLockedItem(item) {
    return item.member === true && !isMember();
}

export function fadeLockedIcon(icon) {
    icon.setTint(LOCKED_TINT);
    icon.setTintMode(Phaser.TintModes.SCREEN);
}
