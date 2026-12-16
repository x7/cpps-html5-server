import enemyTypes from "../../../gamedata/games/systemdefender/enemies.json";
import shop from "../../../gamedata/games/systemdefender/shop.json";
import speakers from "../../../gamedata/games/systemdefender/speakers.json";
import { listEnemies } from "./defenderStory.js";
import { holdTower } from "./defenderTowers.js";
import { buyUpgrade } from "./defenderUpgrades.js";

const RADAR_TIME = 10000;

export function createHud(game) {
    const hud = game.engine.child("hud").attach("DisplayView", "display", 0);
    game.hud = hud;
    game.buying = false;
    game.radar = { coming: planRadar(game.level.story), shown: [] };
    hud.child("energy.energyText.txt").setText(game.energy);
    for(const { price, cost } of Object.values(shop)) {
        hud.child("towers").child(price).setText(cost);
    }

    hideSpeech(game);
    refreshMenu(game);
}

export function refreshMenu(game) {
    for(const [type, item] of Object.entries(shop)) {
        const button = game.hud.child("towers").child(item.button);
        const canAfford = game.energy >= item.cost;
        button.gotoAndStop(canAfford ? 1 : 2);
        if(canAfford) {
            bindIcon(game, type, button, button.child(item.icon));
        }
    }
}

function bindIcon(game, type, button, icon) {
    icon.onRollOver = () => icon.gotoAndStop(2);
    icon.onRollOut = () => icon.gotoAndStop(1);
    icon.onPress = () => {
        game.buying = true;
        hideMenu(game);
        if(type === "upgrade") {
            buyUpgrade(game);
            return;
        }

        holdTower(game, type, button);
    };
}

export function hideMenu(game) {
    for(const { button } of Object.values(shop)) {
        game.hud.child("towers").child(button).gotoAndStop(2);
    }
}

export function finishBuying(game, cost) {
    if(cost <= game.energy) {
        game.buying = false;
        setEnergy(game, game.energy - cost);
    }

    refreshMenu(game);
}

export function addEnergy(game, amount) {
    setEnergy(game, game.energy + amount);
    if(!game.buying) {
        refreshMenu(game);
    }
}

function setEnergy(game, energy) {
    game.energy = energy;
    game.hud.child("energy.energyText.txt").setText(energy);
}

export function showSpeech(game, speaker, text) {
    const [character] = speaker.split("_");
    const speech = game.hud.child("dialogue.speech");
    game.hud.child("dialogue.avatar").gotoAndStop(speaker);
    speech.visible = true;
    speech.child("name").setText(speakers[character]);
    speech.child("body").setText(text);
}

export function hideSpeech(game) {
    game.hud.child("dialogue.avatar").gotoAndStop("none");
    game.hud.child("dialogue.speech").visible = false;
}

function planRadar(story) {
    const icons = [];
    let partTime = 0;
    for(const part of story) {
        const enemies = listEnemies(part);
        icons.push(...enemies.map(({ type }, index) => ({ type: type, time: partTime + index * part.spawnDelay })));
        partTime += part.nextAfter;
    }

    return icons.sort((first, second) => first.time - second.time);
}

export function updateRadar(game) {
    const { coming, shown } = game.radar;
    const holder = game.hud.child("container_mc");
    while(coming.length > 0 && coming[0].time - game.time <= RADAR_TIME) {
        const { type, time } = coming.shift();
        shown.push({ time: time, clip: holder.attach(enemyTypes[type].radarIcon, null, holder.nextLayer) });
    }

    for(const { clip, time } of shown) {
        const timeLeft = (time - game.time) / RADAR_TIME;
        clip.setPosition(700 - 440 * timeLeft, 440);
    }

    while(shown.length > 0 && shown[0].clip.x > 760) {
        shown.shift().clip.remove();
    }
}
