import Phaser from "phaser";

export function useLightenBlend(renderer, sprites) {
    const gl = renderer.gl;
    const max = gl.MAX ?? gl.getExtension("EXT_blend_minmax")?.MAX_EXT;
    if(max == null) {
        return;
    }

    renderer.blendModes[Phaser.BlendModes.LIGHTEN].equation = [max, max];
    for(const sprite of sprites) {
        sprite.setBlendMode(Phaser.BlendModes.LIGHTEN);
    }
}
