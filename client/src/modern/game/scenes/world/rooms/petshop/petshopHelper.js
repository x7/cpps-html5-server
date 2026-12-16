const FRAME_TIME = 1000 / 24;
const BOUNCE_SOUND = "petshop_sfx_puffle_bounce";

const BOUNCE_START_FRAMES = {
    white: 2,
    purple: 2,
    green: 4,
    pink: 6,
    blue: 8,
    bluedog: 9,
    red: 10,
    brown: 12,
    orange: 12,
    orangecat: 12,
    yellow: 14
};

export function startPuffleBounce(scene) {
    scene.pufflesHovered = true;
    scene.houseLight.setFrame("petshoppuffles/houseLight/houseLight0002");
    scene.audioManager.play(BOUNCE_SOUND);
    scene.audioManager.setLoop(BOUNCE_SOUND, true);

    scene.puffleTimers = Object.entries(BOUNCE_START_FRAMES).map(([name, startFrame]) => {
        return scene.time.delayedCall((startFrame - 1) * FRAME_TIME, () => startBounce(scene, name));
    });
}

export function stopPuffleBounce(scene) {
    scene.pufflesHovered = false;
    scene.houseLight.setFrame("petshoppuffles/houseLight/houseLight0001");
    scene.audioManager.stop(BOUNCE_SOUND);

    for(const timer of scene.puffleTimers ?? []) {
        timer.remove();
    }

    scene.puffleTimers = [];
}

function startBounce(scene, name) {
    const puffle = scene.puffles[name];
    if(puffle.bouncing) {
        return;
    }

    puffle.bouncing = true;
    puffle.eyes?.setVisible(false);
    playBounce(puffle, `${name}_bounce`, () => keepBouncing(scene, name));
}

function keepBouncing(scene, name) {
    const puffle = scene.puffles[name];
    if(scene.pufflesHovered) {
        playBounce(puffle, `${name}_bounce_loop`, () => keepBouncing(scene, name));
        return;
    }

    playBounce(puffle, `${name}_bounce_end`, () => endBounce(puffle, name));
}

function endBounce(puffle, name) {
    puffle.bouncing = false;
    puffle.sprite.setFrame(`petshoppuffles/${name}/${name}0001`);
    puffle.eyes?.setVisible(true);
}

function playBounce(puffle, animation, onComplete) {
    puffle.sprite.play(`petshop_puffle_${animation}_play`);
    puffle.sprite.once("animationcomplete", onComplete);
}
