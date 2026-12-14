import Phaser from 'phaser';
import levelData from '../../../gamedata/games/roundup/levels.json';
import { hitMask, playSound, showScreen, toBoard, toScreen } from './roundupHelper.js';

const rules = levelData.rules;
const PET_DEPTH = 2;
const MOVED_DEPTH = 3;

export function startRound(scene) {
    clearPets(scene);

    const roll = Math.random();
    const set = levelData.sets.find(entry => roll > entry.above);
    const kinds = Phaser.Utils.Array.Shuffle([...set.pets]);

    scene.pets = kinds.map((kind, idx) => createPet(scene, kind, levelData.starts[idx], idx));
    scene.startTime = scene.time.now;
    scene.tickAccumulator = 0;
    scene.playing = true;

    showScreen(scene, "game");
    updateScore(scene);
}

function createPet(scene, kind, start, idx) {
    const data = levelData.pets[kind];
    const sprite = scene.add.sprite(0, 0, "roundup", `pet${kind}_1_1`);
    sprite.setOrigin(data.origin[0], data.origin[1]);
    sprite.setDepth(PET_DEPTH + idx / 100);

    const pet = {
        kind: kind,
        sprite: sprite,
        x: start[0],
        y: start[1],
        distance: data.distance,
        speed: data.speed,
        frame: 1,
        isCaptured: false,
        isEscaped: false
    };
    placePet(pet);
    showFrame(pet, 1);

    return pet;
}

function clearPets(scene) {
    for(const pet of scene.pets) {
        pet.sprite.destroy();
    }

    scene.pets = [];
}

function placePet(pet) {
    const [x, y] = toScreen(pet.x, pet.y);
    pet.sprite.setPosition(x, y);
}

function showFrame(pet, frame) {
    pet.sprite.play(`roundup_pet${pet.kind}_${frame}`, true);
}

export function tick(scene) {
    const pointer = scene.input.activePointer;
    const [mouseX, mouseY] = toBoard(pointer.x, pointer.y);

    for(const pet of scene.pets) {
        if(!pet.isEscaped) {
            movePet(scene, pet, mouseX, mouseY);
        }
    }

    updateScore(scene);
}

function movePet(scene, pet, mouseX, mouseY) {
    const dist = Phaser.Math.Distance.Between(mouseX, mouseY, pet.x, pet.y);
    if(dist === 0 || dist >= pet.distance) {
        showFrame(pet, pet.frame);
        return;
    }

    const stepX = (mouseX - pet.x) / (dist / pet.speed);
    const stepY = (mouseY - pet.y) / (dist / pet.speed);
    let nextX = pet.x - stepX;
    let nextY = pet.y - stepY;

    pet.frame = findDirection(findAngle(mouseX, mouseY, pet.x, pet.y));
    showFrame(pet, pet.frame + 8);

    if(hitMask(scene, "wallMask", nextX, nextY)) {
        nextX = pet.x + stepX * 1.5;
        nextY = pet.y + stepY * 1.5;
    }

    updateCapture(scene, pet, nextX, nextY);
    pet.x = nextX;
    pet.y = nextY;
    placePet(pet);
    pet.sprite.setDepth(MOVED_DEPTH + nextY / 1000);

    if(nextX < 0 || nextX > rules.maxWidth || nextY < 0 || nextY > rules.maxHeight) {
        pet.sprite.visible = false;
        pet.isEscaped = true;
        playSound(scene, "roundupEscape");
    }
}

function updateCapture(scene, pet, x, y) {
    if(!hitMask(scene, "penMask", x, y)) {
        pet.isCaptured = false;
        return;
    }

    if(pet.isCaptured) {
        return;
    }

    pet.isCaptured = true;
    playSound(scene, `roundupCapture${Math.round(Math.random() + 1)}`);
}

function findAngle(x1, y1, x2, y2) {
    const angle = Math.trunc(Math.atan2(y2 - y1, x2 - x1) * 57.29577951308232 - 90);
    if(angle < 0) {
        return angle + 360;
    }

    return angle;
}

function findDirection(angle) {
    const dir = Math.round(angle / 45) + 1;
    if(dir > 8) {
        return 1;
    }

    return dir;
}

function updateScore(scene) {
    const escaped = scene.pets.filter(pet => pet.isEscaped).length;
    const captured = scene.pets.filter(pet => pet.isCaptured).length;
    const seconds = rules.totalSeconds - Math.floor((scene.time.now - scene.startTime) / 500);
    const clockFrame = Math.min(Math.floor((rules.totalSeconds - seconds) / 10 + 1), 13);

    scene.escapedText.setText(String(escaped));
    scene.capturedText.setText(String(captured));
    scene.clock.setFrame(`clock${clockFrame}`);
    scene.timerText.setText(String(seconds));

    if(escaped + captured === scene.pets.length || seconds < 1) {
        endRound(scene, captured, seconds);
    }
}

function endRound(scene, captured, seconds) {
    const coins = Math.floor(seconds * captured / 10);
    scene.totalCoins += coins;
    scene.playing = false;

    scene.endSeconds.setText(`TIMER: ${seconds}`);
    scene.endCaught.setText(`PUFFLES CAUGHT: ${captured}`);
    scene.endScore.setText(`SCORE THIS ROUND: ${seconds * captured}`);
    scene.endCoins.setText(`COINS THIS ROUND: ${coins}`);
    scene.endTotal.setText(`TOTAL COINS: ${scene.totalCoins}`);

    clearPets(scene);
    showScreen(scene, "end");
}
