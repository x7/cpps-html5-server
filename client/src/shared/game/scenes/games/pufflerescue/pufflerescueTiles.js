import tiles from "../../../gamedata/games/pufflerescue/tiles.json";
import { addSnowParts, addSnowTiles } from "./pufflerescueSnowTiles.js";
import { addTempleParts, addTempleTiles } from "./pufflerescueTempleTiles.js";
import { addVolcanoParts, addVolcanoTiles } from "./pufflerescueVolcanoTiles.js";

export function createTileScripts(scene, engine) {
    const context = { scene, engine };
    const frames = {};
    const add = (sprite, kinds, handler) => {
        for(const frame of kinds.flatMap((kind) => tiles[sprite][kind])) {
            frames[`${sprite}:${frame}`] = (clip) => handler(context, clip);
        }
    };

    addVolcanoTiles(add);
    addTempleTiles(add);
    addSnowTiles(add);
    addVolcanoParts(add);
    addTempleParts(add);
    addSnowParts(add);

    return frames;
}
