import { createSuitMovie } from "../cardjitsu/suitGame.js";
import { hitTestPoint } from "../movie/moviePlayer.js";

export const WATER_MOVIE = createSuitMovie("cardjitsuwater");

export function createWaterScripts(scene) {
    return {
        frames: {
            ...createWaveScripts(scene),
            "stoneBurst:16": (burst) => {
                hideBurst(burst);
                rewind(burst);
            },
            "launcherFish:16": rewind,
            "launcherFish:30": rewind,
            "launcherFish:44": rewind,
            "gong:16": rewind,
            "frontWave:124": rewind,
            "poof:15": (poof) => poof.parent.remove(),
            "heldElement:17": (held) => held.child("content").gotoAndStop(held.vars.element),
            "penguinLayers:1": (layers) => {
                for(const part of layers.children) {
                    part.stop();
                }
            },
            "penguinOrb:221": () => scene.engine.bridge.kickGong(),
            "penguinOrb:241": () => scene.engine.bridge.startWave(),
            "dialogBackdrop:1": (backdrop) => {
                backdrop.child("blocker").useHandCursor = false;
            },
            "resultDialog:3": () => scene.engine.dialogs.fillResult(),
            "awardDialog:26": () => scene.engine.dialogs.fillAward(),
            "finishStar:1": (star) => {
                star.child("superScript_mc").visible = false;
            },
            "finishStar:29": (star) => {
                star.stop();
                star.child("superScript_mc").visible = true;
            },
            "amuletGem:48": (gem) => gem.gotoAndStop("shown")
        },
        buttons: {
            stone: {
                enabled: (stone) => hitTestPoint(stone.child("hitarea"), scene.movie.mouse.x, scene.movie.mouse.y)
            }
        }
    };
}

function createWaveScripts(scene) {
    const washRow = (row) => () => scene.engine.washRow(row);

    return {
        "backWave:55": washRow(2),
        "backWave:59": washRow(3),
        "backWave:65": washRow(4),
        "backWave:69": washRow(5),
        "backWave:73": washRow(6),
        "backWave:77": washRow(7),
        "backWave:81": washRow(8),
        "backWave:124": (wave) => {
            rewind(wave);
            scene.engine.finish();
        }
    };
}

export function hideBurst(burst) {
    for(const element of burst.children) {
        element.visible = false;
    }
}

function rewind(clip) {
    clip.gotoAndStop(1);
}
