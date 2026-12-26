import Phaser from "phaser";
import { useLightenBlend } from "../webgl/lightenBlend.js";

export function blendStones(scene, lights, glows) {
    for(const light of lights) {
        light.setBlendMode(Phaser.BlendModes.ADD);
    }

    useLightenBlend(scene.game.renderer, glows);
}

export function lightStones(stones, gems) {
    for(const [suit, sprites] of Object.entries(stones)) {
        const lit = gems.includes(suit);
        for(const sprite of sprites) {
            sprite.visible = lit;
        }
    }
}
