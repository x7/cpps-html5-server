import uiData from "../../../gamedata/games/astrobarrier/ui.json";
import levelData from "../../../gamedata/games/astrobarrier/levels.json";

const { board, rules } = levelData;
const { strings, styles } = uiData;

export function playSound(scene, key, volume) {
    scene.sound.play(key, { volume: volume });
}

export function showScreen(scene, screen) {
    scene.titleGroup.visible = screen === "title";
    scene.instructionsGroup.visible = screen === "instructions";
    scene.gameGroup.visible = screen === "game";
    scene.endGroup.visible = screen === "end";
}

export function addZone(scene, parent, button) {
    const zone = scene.add.rectangle(button.x, button.y, button.w, button.h, 0x000000, 0.001);
    zone.setOrigin(0, 0);
    zone.setInteractive({ useHandCursor: true });
    parent.add(zone);

    return zone;
}

export function addBodyText(scene, layout, text) {
    const style = { ...styles.body, wordWrap: { width: layout.width } };
    const label = scene.add.text(layout.x, layout.y, text, style);
    label.setOrigin(0.5, 0);

    return label;
}

export function moveSprite(sprite, x, y) {
    sprite.setPosition(board.x + x * board.scale, board.y + y * board.scale);
}

export function updateHud(scene) {
    const { secretSet, displayLevel, lives, score, levelCleared, ammo } = scene.gameState;
    scene.hudTitle.setText(secretSet > 0 ? strings.secret : strings.title);
    scene.hudLevel.setText(String(displayLevel));
    scene.hudLives.setText(strings.lives + lives);
    scene.hudScore.setText(String(score));
    scene.hudNoShots.visible = levelCleared;
    scene.hudShots.forEach((shot, index) => {
        shot.visible = !levelCleared && index < ammo;
    });
}

function addBox(scene, { x, y, width, height, color, border, radius }) {
    const box = scene.add.graphics();
    box.fillStyle(color, 1);
    box.fillRoundedRect(x, y, width, height, radius);
    box.lineStyle(border, 0xffffff, 1);
    box.strokeRoundedRect(x, y, width, height, radius);

    return box;
}

export function createMessage(scene) {
    const { x, y, width, height, button } = uiData.message;
    const messageContainer = scene.add.container(0, 0);
    messageContainer.visible = false;

    const messageBox = addBox(scene, { x: x - width / 2, y: y - height / 2, width: width, height: height, color: 0x000000, border: 6, radius: 16 });
    const messageText = scene.add.text(x, y - 14, "", styles.message);
    messageText.setOrigin(0.5, 0.5);

    const messageButton = addBox(scene, { x: button.x, y: button.y, width: button.w, height: button.h, color: 0xcc0000, border: 4, radius: 10 });
    const messageButtonText = scene.add.text(button.x + button.w / 2, button.y + button.h / 2, strings.continue, styles.button);
    messageButtonText.setOrigin(0.5, 0.5);
    messageContainer.add([messageBox, messageText, messageButton, messageButtonText]);

    scene.messageContainer = messageContainer;
    scene.messageText = messageText;
    scene.messageButton = messageButton;
    scene.messageButtonText = messageButtonText;
    scene.messageZone = addZone(scene, messageContainer, button);

    return messageContainer;
}

export function showMessage(scene, text, withButton) {
    scene.messageContainer.visible = true;
    scene.messageText.setText(text);
    scene.messageButton.visible = withButton;
    scene.messageButtonText.visible = withButton;
    scene.messageZone.input.enabled = withButton;
}

export function hideMessage(scene) {
    scene.messageContainer.visible = false;
    scene.messageZone.input.enabled = false;
}

export function showEndScreen(scene, title) {
    const { gameState, endValues } = scene;
    gameState.screen = "end";

    scene.endTitle.setText(title);
    endValues.level.setText(String(gameState.displayLevel));
    endValues.score.setText(String(gameState.score));
    endValues.lives.setText(String(gameState.lives));
    endValues.coins.setText(String(Math.floor(gameState.score / rules.pointsPerCoin)));
    showScreen(scene, "end");
}

export function pressClose(scene) {
    if(scene.gameGroup.visible && scene.gameState.screen !== "end") {
        showEndScreen(scene, strings.gameOver);
        return;
    }

    scene.sendGameOver(scene.gameState?.score ?? 0);
}
