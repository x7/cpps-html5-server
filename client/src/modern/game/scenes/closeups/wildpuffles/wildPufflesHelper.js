import Phaser from "phaser";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import wildPuffles from "../../../gamedata/closeups/wildPuffles.json";
import { getMyPuffles } from "../../../puffles/puffleHelper";
import { addFrame, createAdoptForm } from "../../catalogs/adopt/adoptForm.js";
import { displayError } from "../../error/errorHelper";
import { getLastFrame } from "../../interfaces/puffle/care/pufflePart.js";
import { SCENE_CLOSEUP_WILD_ADOPTION, SCENE_CLOSEUP_WILD_PUFFLE_CHOOSER } from "../../sceneNames";

const MAX_PUFFLES = 75;
const MEMBER_POPUP = "puffle_wild";

const HOP_SOUND = "wildpuffles_hop";
const PRESS_SOUND = "wildpuffles_press";
const CLOSE_SOUND = "wildpuffles_close";
const HOP_FRAMES = [9, 25];
const VOICES = [0, 1, 2];

const ADOPTION_LAYOUT = {
    atlas: "wildadoption",
    y: 0,
    closes: [SCENE_CLOSEUP_WILD_ADOPTION],
    nameBox: { x: 1022, y: 406, width: 240, height: 44, fontSize: 25 },
    title: { x: 1021, y: 285, style: { fontFamily: "cpBurbankSmall", fontSize: "25px", color: "#181a2c" } },
    price: { x: 1126, y: 587, originX: 0, style: { fontFamily: "cpBurbankSmallBold", fontSize: "21px", color: "#64420c" } },
    defaultName: { x: 911, y: 392, originX: 0, style: { fontFamily: "cpBurbankSmallBold", fontSize: "25px", color: "#666666" } },
    error: { x: 680, y: 382, style: { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#000000", wordWrap: { width: 320 } } },
    adopt: { x: 1057, y: 530, disabledColor: "#64420c", style: { fontFamily: "cpBurbankSmallBold", fontSize: "21px", color: "#64420c" } }
};

export function adoptWildPuffle(scene, animal) {
    if(!canAdopt(scene)) {
        return;
    }

    if(animal === "unicorn") {
        showWildAdoption(scene, wildPuffles.unicorn[0]);
        return;
    }

    scene.sceneManager.launch(SCENE_CLOSEUP_WILD_PUFFLE_CHOOSER, { animal: animal });
}

function canAdopt(scene) {
    if(getMyPuffles().length >= MAX_PUFFLES) {
        displayError({ key: "puffle_limit_m", replacements: { "%number%": MAX_PUFFLES } });
        return false;
    }

    return checkMember(scene, MEMBER_POPUP);
}

function showWildAdoption(scene, puffle) {
    scene.sceneManager.launch(SCENE_CLOSEUP_WILD_ADOPTION, { puffle: puffle });
}

export function getChooserAtlas(animal) {
    return `wildpuffles_${animal}`;
}

function getVoices(animal) {
    return VOICES.map((number) => `wildpuffles_${animal}_${number}`);
}

export function getChooserSounds(animal) {
    return [HOP_SOUND, PRESS_SOUND, CLOSE_SOUND, ...getVoices(animal)];
}

export function createChooser(scene) {
    const background = addPicture(scene, "background");
    background.setInteractive();
    for(const puffle of wildPuffles[scene.animal]) {
        addChoice(scene, puffle);
    }

    addPicture(scene, "text");

    const closeButton = addPicture(scene, "close");
    closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(closeButton, `${getChooserAtlas(scene.animal)}/close`);
    closeButton.on("pointerdown", () => scene.audioManager.play(CLOSE_SOUND));
    closeButton.on("pointerup", () => closeChooser(scene));
}

function closeChooser(scene) {
    scene.sceneManager.stop(SCENE_CLOSEUP_WILD_PUFFLE_CHOOSER);
}

function addPicture(scene, name) {
    const atlas = getChooserAtlas(scene.animal);
    const picture = scene.add.sprite(0, 0, atlas, `${atlas}/${name}`);
    picture.setOrigin(0, 0);

    return picture;
}

function addChoice(scene, puffle) {
    const { subtype } = puffle;
    const frame = `${getChooserAtlas(scene.animal)}/${subtype}`;
    const hop = createClip(scene, getChooserAtlas(scene.animal), `${subtype}/over`, -1);
    const sprite = addPicture(scene, subtype);
    const button = addPicture(scene, subtype);
    button.setAlpha(0.001);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });

    sprite.on("animationupdate", (animation, { index }) => playHopSounds(scene, puffle, index));
    button.on("pointerover", () => sprite.play(hop));
    button.on("pointerout", () => showStill(sprite, frame));
    button.on("pointerdown", () => {
        scene.audioManager.play(PRESS_SOUND);
        showStill(sprite, `${frame}Down`);
    });
    button.on("pointerup", () => {
        showStill(sprite, frame);
        if(canAdopt(scene)) {
            showWildAdoption(scene, puffle);
            closeChooser(scene);
        }
    });
}

function showStill(sprite, frame) {
    sprite.stop();
    sprite.setFrame(frame);
}

export function createClip(scene, atlas, path, repeat = 0) {
    const key = `${atlas}_${path}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const prefix = `${atlas}/${path}/`;
    const end = getLastFrame(scene.textures.get(atlas), `${atlas}/${path}`);
    const frames = scene.anims.generateFrameNames(atlas, { prefix, start: 1, end });
    scene.anims.create({ key, frames, frameRate: 24, repeat });

    return key;
}

function playHopSounds(scene, puffle, index) {
    if(HOP_FRAMES.includes(index)) {
        scene.audioManager.play(HOP_SOUND);
    }

    if(index === puffle.voiceFrame) {
        scene.audioManager.play(Phaser.Utils.Array.GetRandom(getVoices(scene.animal)));
    }
}

export function createWildAdoption(scene) {
    createAdoptForm(scene, ADOPTION_LAYOUT, () => addFrame(scene, `puffle/${scene.puffle.subtype}`));
}
