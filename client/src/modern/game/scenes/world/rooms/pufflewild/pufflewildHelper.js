import Phaser from "phaser";
import { adoptWildPuffle, createClip } from "../../../closeups/wildpuffles/wildPufflesHelper.js";

const ATLAS = "pufflewildpuffles";
const SASQUATCH_CHANCE = 5;

export function showWildPuffles(scene, puffles) {
    for(const [animal, sprite] of Object.entries(puffles)) {
        popOut(scene, sprite, animal);
        sprite.setInteractive({ pixelPerfect: true, useHandCursor: true });
        sprite.on("pointerup", () => adoptWildPuffle(scene, animal));
    }
}

export function showSasquatch(scene, sasquatch, eyes) {
    if(Phaser.Math.Between(1, SASQUATCH_CHANCE) !== 1) {
        eyes.play(createClip(scene, ATLAS, "watching", -1));
        return;
    }

    eyes.visible = false;
    popOut(scene, sasquatch, "sasquatch");
}

function popOut(scene, sprite, animal) {
    sprite.visible = true;
    sprite.play(createClip(scene, ATLAS, `${animal}/appear`));
    sprite.chain(createClip(scene, ATLAS, `${animal}/idle`, -1));
}
