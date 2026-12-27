import { getSceneManager } from '../../../main.js';
import { ClientPenguin } from '../../penguin/clientPenguin.js';
import { SCENE_INTERFACE, SCENE_MANAGE_ACCOUNT, SCENE_NEWS_FORM } from '../sceneNames.js';
import { isTypingInText } from '../../../../shared/game/inputs/textFocus.js';
import safeMessages from '../../gamedata/chat/safeMessages.json';
import jokes from '../../gamedata/chat/jokes.json';
import { sendChatPacket } from '../../../network/packets/world/chatPacket.js';
import { sendThrowSnowballPacket } from '../../../network/packets/penguin/throwSnowballPacket.js';
import { bounceIcons } from '../../../../shared/game/scenes/mail/mailHelper.js';

export function closeMenu(scene, sceneKey) {
    scene.time.delayedCall(0, () => {
        scene.sceneManager.stop(sceneKey);
    });
}

export function addMenuCloseEvents(scene, sceneKey, back, close) {
    const onClose = () => {
        closeMenu(scene, sceneKey);
    };

    back.on("pointerover", onClose);
    back.on("pointerup", onClose);
    close.on("pointerup", onClose);
}

export function addMenuButtonEvents(scene, sceneKey, hover, button, onClick) {
    button.on("pointerover", () => {
        hover.setCrop(button.x - hover.x, button.y - hover.y, button.width, button.height);
        hover.visible = true;
    });

    button.on("pointerout", () => {
        hover.visible = false;
    });

    button.on("pointerup", () => {
        closeMenu(scene, sceneKey);
        onClick();
    });
}

export function sendChatMessage(chatInput) {
    const message = formatMessage(chatInput.node.value);
    chatInput.node.value = "";
    if(message == "") {
        return;
    }

    say(message);
}

export function sendEmote(emote) {
    if(emote == null) {
        return;
    }

    ClientPenguin.getClient().showEmote(emote);
    sendChatPacket("", emote);
}

export function checkSafeChat(chatParts) {
    if(!ClientPenguin.getClient().isSafeChat()) {
        return;
    }

    for(const part of chatParts) {
        part.setVisible(false);
    }
}

export function say(message) {
    ClientPenguin.getClient().showChat(message, 0, (part) => sendChatPacket(part));
}

export function sendSafeMessage(id) {
    const message = findSafeMessage(safeMessages, id);
    if(message == null) {
        return;
    }

    say(message);
}

export function sendJoke() {
    const index = Math.floor(Math.random() * jokes.length);

    say(jokes[index]);
}

function findSafeMessage(list, id) {
    for(const item of list) {
        if(item.id == id) {
            return item.message;
        }

        const result = item.menu != null ? findSafeMessage(item.menu, id) : null;
        if(result != null) {
            return result;
        }
    }

    return null;
}

export function showCrosshair() {
    setCrosshairVisible(true);
}

export function hideCrosshair() {
    setCrosshairVisible(false);
}

function setCrosshairVisible(visible) {
    const ui = getSceneManager().get(SCENE_INTERFACE);
    ui.crosshair.visible = visible;
}

export function moveCrosshair(crosshair, x, y) {
    const posX = Math.min(Math.max(x, 40), 1480);
    const posY = Math.min(Math.max(y, 40), 880);
    crosshair.setPosition(posX, posY);
}

export function throwAtCrosshair(crosshair) {
    crosshair.visible = false;

    const client = ClientPenguin.getClient();
    const room = client.getPenguinContainer().scene;
    if(room.movementManager.isMoving(client)) {
        return;
    }

    const x = Math.round(crosshair.x + getThrowOffset());
    const y = Math.round(crosshair.y + getThrowOffset());
    client.throwSnowball(x, y);
    sendThrowSnowballPacket(x, y);
}

function getThrowOffset() {
    return (Math.floor(Math.random() * 20) - 10) * 2;
}

export function addChatInputEvents(scene) {
    const chatInput = scene.chatText;

    const onKeyDown = (event) => {
        if(event.key == "Enter" && !isFormOpen(chatInput)) {
            onChatEnter(chatInput);
        }
    };

    const onPointerDown = (event) => {
        if(event.target != chatInput.node) {
            chatInput.node.blur();
        }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    scene.events.once("shutdown", () => {
        window.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("pointerdown", onPointerDown);
    });
}

function isFormOpen(chatInput) {
    if(isTypingInText() && document.activeElement != chatInput.node) {
        return true;
    }

    return [SCENE_MANAGE_ACCOUNT, SCENE_NEWS_FORM].some((key) => getSceneManager().isActive(key));
}

function onChatEnter(chatInput) {
    const input = chatInput.node;
    if(document.activeElement != input) {
        input.focus();
        return;
    }

    if(input.value == "") {
        input.blur();
        return;
    }

    sendChatMessage(chatInput);
}

function formatMessage(message) {
    const words = message.split(" ").filter((word) => word != "");

    return words.map(getSafeCase).join(" ");
}

function getSafeCase(word) {
    if(word.length < 2) {
        return word;
    }

    if(isCapital(word[1])) {
        return word.toUpperCase();
    }

    if(isCapital(word[0])) {
        return word[0] + word.slice(1).toLowerCase();
    }

    return word.toLowerCase();
}

function isCapital(char) {
    return char >= "A" && char <= "Z";
}

export function showNewMail(scene, count, bounce) {
    const { badge, text } = scene.mailBadge;
    badge.visible = count > 0;
    text.visible = count > 0;
    text.setText(count);

    if(bounce) {
        bounceIcons(scene, [scene.mailIcon, badge, text]);
    }
}
