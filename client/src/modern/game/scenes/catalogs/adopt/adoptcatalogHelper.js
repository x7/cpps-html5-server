import adoptData from "../../../gamedata/catalogs/adopt.json";
import { isMember, showMembersOnly } from "../../../../../shared/game/membership/membership.js";
import { getMyPuffles } from "../../../puffles/puffleHelper";

const FREE_PUFFLES = ["blue", "red"];
const NON_MEMBER_PUFFLE_LIMIT = 2;

function createPuffleAnimation(scene, key, indexes, repeat) {
    if(indexes == null || scene.anims.exists(key)) {
        return;
    }

    const frames = [];
    for(const index of indexes) {
        frames.push({ key: "adoptcatalog", frame: `${key}_${index}` });
    }

    scene.anims.create({ key: key, frames: frames, frameRate: 12, repeat: repeat });
}

export function createPuffleAnimations(scene, animationData) {
    for(const puffle of adoptData.puffles) {
        const animations = animationData[puffle.key];
        if(animations == null) {
            continue;
        }

        createPuffleAnimation(scene, `puffle_${puffle.key}_amb`, animations.amb, 0);
        createPuffleAnimation(scene, `puffle_${puffle.key}_amb2`, animations.amb2, 0);
        createPuffleAnimation(scene, `puffle_${puffle.key}_att`, animations.att, 0);
        createPuffleAnimation(scene, `puffle_${puffle.key}_sel`, animations.sel, -1);
    }
}

function getAmbientAnimation(scene, puffle) {
    const roll = Math.random();
    const attack = `puffle_${puffle.key}_att`;
    const ambient = `puffle_${puffle.key}_amb2`;
    if(roll < 0.22 && scene.anims.exists(attack)) {
        return attack;
    }

    if(roll < 0.62 && scene.anims.exists(ambient)) {
        return ambient;
    }

    return `puffle_${puffle.key}_amb`;
}

function playNextAmbient(scene, puffle) {
    const sprite = scene.penSprites[puffle.key];
    if(scene.selectedPuffle === puffle || !sprite.active) {
        return;
    }

    const animation = getAmbientAnimation(scene, puffle);
    if(scene.anims.exists(animation)) {
        sprite.play(animation);
    }
}

export function queueAmbient(scene, puffle, minDelay, maxDelay) {
    const delay = minDelay + Math.floor(Math.random() * maxDelay);

    scene.time.delayedCall(delay, () => {
        playNextAmbient(scene, puffle);
    });
}

function releasePuffle(scene) {
    const puffle = scene.selectedPuffle;
    if(puffle == null) {
        return;
    }

    scene.selectedPuffle = null;
    scene.penSprites[puffle.key].setScale(1.32);
    playNextAmbient(scene, puffle);
}

function drawSpotlight(scene, puffle) {
    const spotlight = scene.spotlight;
    spotlight.clear();
    spotlight.fillStyle(0xffffcc, 0.22);
    spotlight.fillPoints([
        { x: puffle.penX - 75, y: 20 },
        { x: puffle.penX + 75, y: 20 },
        { x: puffle.penX + 95, y: puffle.penY - 12 },
        { x: puffle.penX - 95, y: puffle.penY - 12 }
    ], true);
    spotlight.fillStyle(0xffffb8, 0.25);
    spotlight.fillEllipse(puffle.penX, puffle.penY - 12, 190, 80);
    spotlight.visible = true;
}

export function canAdopt(scene, puffle) {
    if(isMember()) {
        return true;
    }

    if(!FREE_PUFFLES.includes(puffle.key)) {
        showMembersOnly(scene, puffle.subtype === 0 ? `puffle_${puffle.key}` : "general");
        return false;
    }

    if(getMyPuffles().length >= NON_MEMBER_PUFFLE_LIMIT) {
        showMembersOnly(scene, "adoption_ovr2puffle");
        return false;
    }

    return true;
}

export function selectPuffle(scene, puffle) {
    const selected = `puffle_${puffle.key}_sel`;
    releasePuffle(scene);
    scene.selectedPuffle = puffle;
    scene.penSprites[puffle.key].setScale(1.32);

    if(scene.anims.exists(selected)) {
        scene.penSprites[puffle.key].play(selected);
    }

    drawSpotlight(scene, puffle);
    scene.factIcon.setFrame(`icon_${puffle.key}`);
    scene.factTitle.setText(puffle.name);
    scene.factAttitude.setText(puffle.attitude);
    scene.factSnacks.setText(puffle.snacks);
    scene.factCool.setText(puffle.fact);
    scene.factPrice.setText(String(puffle.price));
    scene.defaultGroup.visible = false;
    scene.factsGroup.visible = true;
}

export function clearSelection(scene) {
    releasePuffle(scene);
    scene.spotlight.visible = false;
    scene.factsGroup.visible = false;
    scene.defaultGroup.visible = true;
}

export function showChosenPuffle(scene) {
    const poster = scene.posters[scene.puffleName];
    if(poster != null) {
        poster.visible = true;
        return;
    }

    const puffle = adoptData.puffles.find((option) => option.key === scene.puffleName);
    if(puffle != null) {
        selectPuffle(scene, puffle);
    }
}
