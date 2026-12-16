import Phaser from "phaser";

const IDLE_ANIMATIONS = ["amb", "amb", "amb", "amb", "amb", "amb2", "amb2", "sel", "sel"];

export function createPuffle(scene) {
    scene.puffleSprite = scene.add.sprite(470, 980, "adoptcatalog", `puffle_${scene.puffle.key}_amb_0`);
    scene.puffleSprite.setOrigin(0.5, 0.95);
    scene.puffleSprite.setScale(2.5);
    playIdleAnimation(scene);
}

function playIdleAnimation(scene) {
    const key = `puffle_${scene.puffle.key}_${Phaser.Utils.Array.GetRandom(IDLE_ANIMATIONS)}`;
    if(!scene.anims.exists(key)) {
        return;
    }

    scene.puffleSprite.play({ key, repeat: 0 });
    scene.puffleSprite.once("animationcomplete", () => {
        scene.time.delayedCall(scene.animationDelay, () => playIdleAnimation(scene));
    });
}
