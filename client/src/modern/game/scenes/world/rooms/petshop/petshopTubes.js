import Phaser from "phaser";

const FRAME_TIME = 1000 / 24;

export function startPuffleTubes(scene, containers) {
    const data = scene.cache.json.get("petshoptubes-data");
    containers.forEach((container, index) => {
        const tube = new PuffleTube(scene, container, data, data.tubes[index]);
        scene.time.addEvent({ delay: FRAME_TIME, loop: true, callback: () => tube.nextFrame() });
    });
}

class PuffleTube {
    constructor(scene, container, data, puffles) {
        this.paths = data.paths;
        this.puffles = puffles;
        this.puffleIndex = Phaser.Math.Between(0, puffles.length - 1);
        this.frame = 0;
        this.movingLayer = new TubeLayer(scene, container, data.states);
        this.stillLayer = new TubeLayer(scene, container, data.states);
        this.draw();
    }

    nextFrame() {
        this.frame++;
        if(this.frame >= this.puffles[this.puffleIndex].frames.length) {
            this.pickNextPuffle();
        }

        this.draw();
    }

    pickNextPuffle() {
        const steps = Phaser.Math.Between(1, this.puffles.length - 1);
        this.puffleIndex = (this.puffleIndex + steps) % this.puffles.length;
        this.frame = 0;
    }

    draw() {
        const puffle = this.puffles[this.puffleIndex];
        placePiece(this.movingLayer.container, this.paths[puffle.path][this.frame]);
        this.movingLayer.show(puffle.frames[this.frame]);
        this.stillLayer.show(puffle.still);
    }
}

class TubeLayer {
    constructor(scene, parent, states) {
        this.scene = scene;
        this.states = states;
        this.images = [];
        this.shownState = null;
        this.container = scene.add.container(0, 0);
        parent.add(this.container);
    }

    show(state) {
        if(this.shownState === state) {
            return;
        }

        this.shownState = state;
        this.images.forEach((image) => image.setVisible(false));
        this.states[state].forEach(([part, ...placement], index) => {
            const image = this.getImage(index);
            image.setFrame(`p${part}`);
            image.setVisible(true);
            placePiece(image, placement);
        });
    }

    getImage(index) {
        if(this.images[index] == null) {
            this.images[index] = this.scene.add.image(0, 0, "petshoptubes", "p0");
            this.container.add(this.images[index]);
        }

        return this.images[index];
    }
}

function placePiece(piece, [x, y, rotation, scaleX, scaleY]) {
    piece.setPosition(x, y);
    piece.setRotation(rotation);
    piece.setScale(scaleX, scaleY);
}
