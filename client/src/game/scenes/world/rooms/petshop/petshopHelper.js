const PUFFLE_BOUNCES = [
    ["white", 2],
    ["purple", 2],
    ["green", 4],
    ["pink", 6],
    ["blue", 8],
    ["bluedog", 9],
    ["red", 10],
    ["brown", 12],
    ["orange", 12],
    ["orangecat", 12],
    ["yellow", 14]
];

export function startPuffleBounce(scene) {
    const frameTime = 1000 / 24;

    scene.pufflesHovered = true;
    scene.houseLight.setFrame("petshoppuffles/houseLight/houseLight0002");
    scene.audioManager.play("petshop_sfx_puffle_bounce");
    scene.audioManager.setLoop("petshop_sfx_puffle_bounce", true);

    scene.puffleTimers = [];
    for(const [name, frame] of PUFFLE_BOUNCES) {
        const timer = scene.time.delayedCall((frame - 1) * frameTime, () => {
            bouncePuffle(scene, name);
        });
        scene.puffleTimers.push(timer);
    }
}

export function stopPuffleBounce(scene) {
    scene.pufflesHovered = false;
    scene.houseLight.setFrame("petshoppuffles/houseLight/houseLight0001");
    scene.audioManager.stop("petshop_sfx_puffle_bounce");

    for(const timer of scene.puffleTimers ?? []) {
        timer.remove();
    }

    scene.puffleTimers = [];
}

function bouncePuffle(scene, name) {
    const puffle = scene.puffles[name];
    if(puffle.bouncing) {
        return;
    }

    puffle.bouncing = true;
    if(puffle.eyes != null) {
        puffle.eyes.visible = false;
    }

    puffle.sprite.play(`petshop_puffle_${name}_bounce_play`);
    puffle.sprite.once("animationcomplete", () => {
        continueBounce(scene, name);
    });
}

function continueBounce(scene, name) {
    const puffle = scene.puffles[name];

    if(scene.pufflesHovered) {
        puffle.sprite.play(`petshop_puffle_${name}_bounce_loop_play`);
        puffle.sprite.once("animationcomplete", () => {
            continueBounce(scene, name);
        });
        return;
    }

    puffle.sprite.play(`petshop_puffle_${name}_bounce_end_play`);
    puffle.sprite.once("animationcomplete", () => {
        puffle.sprite.setFrame(`petshoppuffles/${name}/${name}0001`);
        puffle.bouncing = false;

        if(puffle.eyes != null) {
            puffle.eyes.visible = true;
        }
    });
}
