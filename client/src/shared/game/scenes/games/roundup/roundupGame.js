import Phaser from 'phaser';
import levelData from '../../../gamedata/games/roundup/levels.json';
import { hitMask, showScreen, toBoard, toScreen } from './roundupHelper.js';
import { recordEvent, recordStep } from "../../../minigames/gameRecorder.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const FRAME_DURATION = 1000 / 24;
const FRAMES_PER_SECOND_LEFT = 12;

export function startRound(scene) {
    clearPets(scene);

    const colors = Phaser.Utils.Array.Shuffle([...Phaser.Utils.Array.GetRandom(levelData.lineups)]);
    scene.pets = colors.map((color, index) => createPet(scene, color, levelData.startPositions[index], index));
    recordEvent("round", ...colors);
    scene.playedFrames = 0;
    scene.unplayedTime = 0;
    scene.playing = true;

    showScreen(scene, "game");
    updateScore(scene);
}

function createPet(scene, color, start, index) {
    const { scaredDistance, speed } = levelData.puffles[color];
    const sprite = scene.add.sprite(0, 0, "roundup", `${color}/still1/1`);
    sprite.setOrigin(0.5, 0.83);
    sprite.setDepth(2 + index / 100);

    const pet = {
        color: color,
        sprite: sprite,
        x: start.x,
        y: start.y,
        scaredDistance: scaredDistance,
        speed: speed,
        direction: 1,
        isCaptured: false,
        isEscaped: false
    };
    placePet(pet);
    playMove(pet, "still");

    return pet;
}

function clearPets(scene) {
    for(const pet of scene.pets) {
        pet.sprite.destroy();
    }

    scene.pets = [];
}

function placePet(pet) {
    const { x, y } = toScreen(pet.x, pet.y);
    pet.sprite.setPosition(x, y);
}

function playMove({ sprite, color, direction }, move) {
    sprite.play(`roundup_${color}_${move}${direction}`, true);
}

export function updateRound(scene, delta) {
    if(!scene.playing) {
        return;
    }

    scene.unplayedTime += delta;
    for(let i = 0; i < 5 && scene.playing && scene.unplayedTime >= FRAME_DURATION; i++) {
        scene.unplayedTime -= FRAME_DURATION;
        movePets(scene);
    }
}

function movePets(scene) {
    const pointer = scene.input.activePointer;
    const pointerX = Math.round(pointer.x);
    const pointerY = Math.round(pointer.y);
    const mouse = toBoard(pointerX, pointerY);
    recordStep([pointerX, pointerY]);
    scene.playedFrames++;
    for(const pet of scene.pets) {
        if(!pet.isEscaped) {
            movePet(scene, pet, mouse);
        }
    }

    updateScore(scene);
}

function movePet(scene, pet, mouse) {
    const distance = Phaser.Math.Distance.BetweenPoints(mouse, pet);
    if(distance === 0 || distance >= pet.scaredDistance) {
        playMove(pet, "still");
        return;
    }

    const stepX = (mouse.x - pet.x) / (distance / pet.speed);
    const stepY = (mouse.y - pet.y) / (distance / pet.speed);
    let nextX = pet.x - stepX;
    let nextY = pet.y - stepY;

    pet.direction = findDirection(findAngle(mouse, pet));
    playMove(pet, "run");

    if(hitMask(scene, "wallMask", nextX, nextY)) {
        nextX = pet.x + stepX * 1.5;
        nextY = pet.y + stepY * 1.5;
    }

    updateCapture(scene, pet, nextX, nextY);
    pet.x = nextX;
    pet.y = nextY;
    placePet(pet);
    pet.sprite.setDepth(3 + nextY / 1000);

    if(nextX < 0 || nextX > 600 || nextY < 0 || nextY > 400) {
        pet.sprite.visible = false;
        pet.isEscaped = true;
        scene.sound.play("roundupEscape");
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
    scene.sound.play(`roundupCapture${Math.round(Math.random() + 1)}`);
}

function findAngle(from, to) {
    const angle = Math.trunc(Phaser.Math.RadToDeg(Phaser.Math.Angle.BetweenPoints(from, to)) - 90);

    return angle < 0 ? angle + 360 : angle;
}

function findDirection(angle) {
    return Math.round(angle / 45) % 8 + 1;
}

function updateScore(scene) {
    const escaped = scene.pets.filter((pet) => pet.isEscaped).length;
    const captured = scene.pets.filter((pet) => pet.isCaptured).length;
    const seconds = levelData.timeLimitSeconds - Math.floor(scene.playedFrames / FRAMES_PER_SECOND_LEFT);
    const clockFrame = Math.min(Math.floor((levelData.timeLimitSeconds - seconds) / 10 + 1), 13);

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
    trackEarned("round", coins * 10);
    scene.playing = false;

    scene.endSeconds.setText(`TIMER: ${seconds}`);
    scene.endCaught.setText(`PUFFLES CAUGHT: ${captured}`);
    scene.endScore.setText(`SCORE THIS ROUND: ${seconds * captured}`);
    scene.endCoins.setText(`COINS THIS ROUND: ${coins}`);
    scene.endTotal.setText(`TOTAL COINS: ${scene.totalCoins}`);

    clearPets(scene);
    showScreen(scene, "end");
}
