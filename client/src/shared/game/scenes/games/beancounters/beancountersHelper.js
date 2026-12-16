import uiData from "../../../gamedata/games/beancounters/ui.json";
import { isRoundOver, updateHud } from "./beancountersHud.js";
import { HOLD_FRAME_LIMIT, updatePenguin } from "./beancountersPenguin.js";

const { styles } = uiData;

export function addImage(scene, parent, frame, x, y) {
    const image = scene.add.image(x, y, "beancounters", `beancounters/${frame}`);
    image.setOrigin(0, 0);
    parent?.add(image);

    return image;
}

export function addArt(scene, parent, frame, x, y) {
    const art = scene.add.image(x, y, "beancounters", `beancounters/${frame}`);
    parent?.add(art);

    return art;
}

function addText(scene, parent, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0.5, 0.5);
    parent.add(label);

    return label;
}

export function addButtonLabel(scene, parent, button, text) {
    return addText(scene, parent, button.x + button.width / 2, button.y + button.height / 2, text, styles.button);
}

export function addBanner(scene, parent, x, y, text) {
    const banner = addText(scene, parent, x, y, text, styles.banner);
    banner.visible = false;

    return banner;
}

export function addInstructionTexts(scene, parent, sections) {
    for(const section of sections) {
        const title = scene.add.text(section.x, section.y, section.title, styles.instructionTitle);
        const content = scene.add.text(section.x, section.bodyY, section.text, styles.instructionBody);
        title.setOrigin(1, 0);
        content.setOrigin(1, 0);
        parent.add([title, content]);
    }
}

export function addHudText(scene, parent, text, x) {
    const hud = scene.add.container(0, 0);
    const label = scene.add.text(x, 22, text, styles.hud);
    const value = scene.add.text(x + 15, 22, "", styles.hud);
    label.setOrigin(1, 0);
    hud.add([label, value]);
    parent.add(hud);

    return value;
}

export function setFrameAt(sprite, frame, x, y) {
    sprite.setFrame(`beancounters/${frame}`);
    sprite.setPosition(x, y);
}

export function playSound(scene, key, volume) {
    scene.sound.play(key, { volume: volume });
}

export function throwBag(scene) {
    const game = scene.gameState;
    if(!scene.playing || isRoundOver(scene) || game.tryAgainFrame > 0 || game.pengFrame < 2 || game.pengFrame > HOLD_FRAME_LIMIT) {
        return;
    }

    const isAtPlatform = game.pengX <= 460;
    const isAtTruck = game.mode === 2 && game.pengX > 800 && game.pengX <= 1140;
    if(!isAtPlatform && !isAtTruck) {
        return;
    }

    game.pengFrame--;
    playSound(scene, "sound_beanbagPlace", 0.25);

    const color = game.heldColors.pop();
    if(isAtPlatform) {
        stackBag(scene, color);
    }

    if(isAtTruck) {
        returnBag(scene, color);
    }

    updateHud(scene);
    updatePenguin(scene);
}

function addRightBag(game) {
    game.score += Math.ceil(game.levelConfig.points.stacked);
    game.rightStacked++;
    game.truckUnloaded ||= game.rightStacked === game.levelConfig.bagsToUnload;
}

function stackBag(scene, color) {
    const game = scene.gameState;
    if(game.mode === 1) {
        game.stackFrame = Math.min(61, game.stackFrame + 1);
        scene.stackSprite.visible = true;
        scene.stackSprite.setFrame(`beancounters/stack_${game.stackFrame}`);
        addRightBag(game);
        return;
    }

    const x = 90 + game.stackX;
    const y = 690 - game.stackY * 30;
    const colorBag = addArt(scene, scene.stackLayer, "stack_bag_color", x, y);
    const baseBag = addArt(scene, scene.stackLayer, "stack_bag_base", x, y);
    colorBag.setTint(color);
    game.stackBags.push(colorBag, baseBag);

    if(game.targetColors.includes(color)) {
        addRightBag(game);
        game.stackY++;
        if(game.rightStacked % 25 === 0) {
            game.stackX += 40;
            game.stackY = 0;
        }

        return;
    }

    const penalty = Math.ceil(game.levelConfig.points.wrongStacked * (1 + Math.floor(game.wrongStacked / 3)));
    game.score = Math.max(0, game.score + penalty);
    game.wrongStacked++;

    const penaltyText = addText(scene, scene.gameGroup, x + 30, y - 20, String(penalty), styles.penalty);
    fadeAway(scene, [penaltyText], 200);
    fadeAway(scene, [colorBag, baseBag], 0);
}

function fadeAway(scene, sprites, rise) {
    scene.tweens.add({
        targets: sprites,
        y: `-=${rise}`,
        alpha: 0,
        duration: 2000,
        ease: "Cubic.easeOut",
        onComplete: () => sprites.forEach((sprite) => sprite.destroy())
    });
}

function returnBag(scene, color) {
    const game = scene.gameState;
    if(!game.targetColors.includes(color)) {
        game.score += Math.ceil(game.levelConfig.points.wrongReturned);
    }

    game.returnFrame = 1;
    scene.returnBagSprite.setTint(color);
}

export function clearCandyStack(scene) {
    scene.gameState.stackBags.forEach((bag) => bag.destroy());
    scene.gameState.stackBags = [];
    scene.gameState.stackFrame = 1;
}

export function updateReturnBag(scene) {
    const game = scene.gameState;
    if(game.returnFrame === 0) {
        return;
    }

    const { path } = scene.flights.backIntoTruck;
    const { x, y } = path[game.returnFrame - 1];
    scene.returnBagSprite.setPosition(x, y);
    game.returnFrame = (game.returnFrame + 1) % (path.length + 1);
    scene.returnBagSprite.visible = game.returnFrame > 0;
}
