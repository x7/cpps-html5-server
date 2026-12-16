import { addEnemy } from "./defenderEnemies.js";
import { endLevel } from "./defenderGame.js";
import { hideSpeech, showSpeech } from "./defenderHud.js";

export function startStory(game) {
    game.storyParts = [];
    startPart(game, 0);
}

function startPart(game, number) {
    const part = game.level.story[number];
    if(part == null) {
        endLevel(game, true);
        return;
    }

    game.storyParts.push({
        ...part,
        number: number,
        startedAt: game.time,
        startedNext: false,
        speaking: part.text != null,
        waiting: listEnemies(part),
        lastSpawn: game.time - part.spawnDelay
    });
    if(part.text != null) {
        showSpeech(game, part.speaker, part.text);
    }
}

export function listEnemies(part) {
    return (part.enemies ?? []).flatMap((enemy) => Array(enemy.count).fill(enemy));
}

export function updateStory(game) {
    for(const part of game.storyParts) {
        updatePart(game, part);
        if(!game.playing) {
            return;
        }
    }

    game.storyParts = game.storyParts.filter((part) => !part.startedNext || part.speaking || part.waiting.length > 0);
}

function updatePart(game, part) {
    if(part.waiting.length > 0 && game.time > part.lastSpawn + part.spawnDelay) {
        spawnEnemy(game, part);
    }

    const elapsed = game.time - part.startedAt;
    if(!part.startedNext && elapsed >= part.nextAfter) {
        part.startedNext = true;
        startPart(game, part.number + 1);
    }

    if(part.speaking && elapsed >= part.duration) {
        part.speaking = false;
        hideSpeech(game);
    }
}

function spawnEnemy(game, part) {
    const enemy = part.waiting.shift();
    part.lastSpawn = game.time;
    addEnemy(game, enemy, part.dropsUpgrade === true && part.waiting.length === 0);
}
