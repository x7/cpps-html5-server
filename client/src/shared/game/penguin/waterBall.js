import { createAnimation } from "../../animations/animations.js";
import { ASSET_TYPES } from "../assets/assetTypes.js";

const WATER_BALL_STYLE = {
    texture: "waterball",
    shadow: "waterball/waterballShadow",
    ball: "waterball/waterball0001",
    flyAnimation: "waterball_fly_play",
    flyOrigin: { x: 0.515, y: 0.576 },
    landAnimation: "waterball_splash_play",
    landOrigin: { x: 0.477, y: 0.447 }
};

export function preloadWaterBalls(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: "waterball",
        paths: ["/shared/assets/world/rooms/waterball/waterball.json"]
    });
}

export function useWaterBalls(scene) {
    createAnimation({
        scene: scene,
        logicalAnimationKey: "waterball_fly",
        phaserAnimationKey: "waterball_fly_play",
        textureKey: "waterball",
        framePrefix: "waterball/waterball",
        frames: Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
        frameRate: 24,
        repeat: -1
    });

    createAnimation({
        scene: scene,
        logicalAnimationKey: "waterball_splash",
        phaserAnimationKey: "waterball_splash_play",
        textureKey: "waterball",
        framePrefix: "waterball/waterballSplash",
        frames: Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
        frameRate: 24,
        repeat: 0
    });

    scene.snowballStyle = WATER_BALL_STYLE;
}
