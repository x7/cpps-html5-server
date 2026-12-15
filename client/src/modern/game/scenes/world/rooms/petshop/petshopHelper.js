import Phaser from "phaser";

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

export function startPuffleTubes(scene, containers) {
    const data = scene.cache.json.get("petshoptubes-data");
    for(let idx = 0; idx < containers.length; idx++) {
        playTube(scene, containers[idx], data, data.tubes[idx]);
    }
}

function playTube(scene, container, data, colours) {
    const tube = {
        colour: Phaser.Math.Between(0, colours.length - 1),
        frame: 0,
        puffle: createTubeLayer(scene, container),
        still: createTubeLayer(scene, container)
    };
    showTubeFrame(scene, tube, data, colours[tube.colour]);

    scene.time.addEvent({
        delay: 1000 / 24,
        loop: true,
        callback: () => {
            tube.frame++;
            if(tube.frame >= colours[tube.colour].frames.length) {
                tube.colour = (tube.colour + Phaser.Math.Between(1, colours.length - 1)) % colours.length;
                tube.frame = 0;
            }

            showTubeFrame(scene, tube, data, colours[tube.colour]);
        }
    });
}

function createTubeLayer(scene, container) {
    const layer = { holder: scene.add.container(0, 0), images: [], shown: -1 };
    container.add(layer.holder);

    return layer;
}

function showTubeFrame(scene, tube, data, colour) {
    placePiece(tube.puffle.holder, data.paths[colour.path][tube.frame]);
    drawTubeLayer(scene, tube.puffle, data.states, colour.frames[tube.frame]);
    drawTubeLayer(scene, tube.still, data.states, colour.still);
}

function placePiece(piece, [x, y, rotation, scaleX, scaleY]) {
    piece.setPosition(x, y);
    piece.setRotation(rotation);
    piece.setScale(scaleX, scaleY);
}

function drawTubeLayer(scene, layer, states, state) {
    if(layer.shown === state) {
        return;
    }

    layer.shown = state;
    const placements = states[state];
    while(layer.images.length < placements.length) {
        const image = scene.add.image(0, 0, "petshoptubes", "p0");
        layer.holder.add(image);
        layer.images.push(image);
    }

    layer.images.forEach((image, idx) => {
        image.setVisible(idx < placements.length);
    });

    placements.forEach(([part, ...transform], idx) => {
        const image = layer.images[idx];
        image.setFrame(`p${part}`);
        placePiece(image, transform);
    });
}
