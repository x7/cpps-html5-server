import { getAnimation } from "../../../../shared/animations/animations";
import { sendThrowSnowballPacket } from "../../../network/packets/penguin/throwSnowballPacket";
import { sendChatPacket } from "../../../network/packets/world/chatPacket";
import { ClientPenguin } from "../../penguin/clientPenguin";
import emojiShortcuts from "../../gamedata/chat/emojiShortcuts.json";
import jokes from "../../gamedata/chat/jokes.json";
import { showPlayerCard } from "./playercard/playerCardHelper";
import { isTypingInText } from "../../../../shared/game/inputs/textFocus";
import { isEmoteChord } from "../../../../shared/game/inputs/emoteChord.js";
import { bounceIcons } from "../../../../shared/game/scenes/mail/mailHelper.js";
import { getDisplayName } from "../../../../shared/game/penguin/displayNames.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_INTERFACE, SCENE_INTERFACE_EPF_PHONE } from "../sceneNames.js";

export function sendChatMessage(chatInput) {
    const message = chatInput.node.value.trim();
    if(message === "") {
        return;
    }

    say(message);
    chatInput.node.value = "";
    chatInput.node.dispatchEvent(new Event("input"));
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
    ClientPenguin.getClient().sendChat(message, (part) => sendChatPacket(part));
}

export function sendJoke() {
    const index = Math.floor(Math.random() * jokes.length);

    say(jokes[index]);
}

export function sendEmoji(emoji) {
    ClientPenguin.getClient().sendChatEmoji(emoji);
    sendChatPacket("", emoji);
}

export function handleEmojiShortcut(scene, event) {
    if(event.repeat || isTypingInText() || !scene.sys.settings.visible) {
        return;
    }

    const key = event.key.toLowerCase();
    if(key === "e") {
        startEmojiKey(scene, event);
        return;
    }

    if(scene.waitingForEmojiKey) {
        scene.waitingForEmojiKey = false;
        scene.emojiKeyEvent = event;
        sendShortcutEmoji(emojiShortcuts.emoteKeys[key]);
        return;
    }

    sendShortcutEmoji(emojiShortcuts.quickKeys[key]);
}

function startEmojiKey(scene, event) {
    if(scene.crosshair.visible && isEmoteChord(scene.crosshairKeyTime, event)) {
        scene.crosshair.visible = false;
        sendShortcutEmoji(emojiShortcuts.emoteKeys.t);
        return;
    }

    scene.waitingForEmojiKey = true;
}

export function isEmojiKey(scene, event) {
    return scene != null && (scene.waitingForEmojiKey || scene.emojiKeyEvent === event);
}

function sendShortcutEmoji(emoji) {
    if(emoji == null) {
        return;
    }

    sendEmoji(emoji);
}

export function toggleSnowballCrosshair(scene) {
    if(scene.crosshair.visible) {
        scene.crosshair.visible = false;
        return;
    }

    showSnowballCrosshair(scene);
}

function showSnowballCrosshair(scene) {
    const pointer = scene.input.activePointer;
    moveSnowballCrosshair(scene, pointer.worldX, pointer.worldY);
    scene.crosshair.visible = true;
}

export function moveSnowballCrosshair(scene, x, y) {
    const left = 40;
    const right = 1480;
    const top = 40;
    const bottom = 880;

    const crosshairX = Math.min(Math.max(x, left), right);
    const crosshairY = Math.min(Math.max(y, top), bottom);
    scene.crosshair.setPosition(crosshairX, crosshairY);
}

export function throwSnowballAtCrosshair(scene) {
    if(!scene.crosshair.visible) {
        return;
    }

    scene.crosshair.visible = false;

    const x = Math.round(scene.crosshair.x + (Math.floor(Math.random() * 20) - 10) * 2);
    const y = Math.round(scene.crosshair.y + (Math.floor(Math.random() * 20) - 10) * 2);

    const client = ClientPenguin.getClient();
    const room = client.getPenguinContainer().scene;
    if(room.movementManager != null && room.movementManager.isMoving(client)) {
        return;
    }

    const animationKey = getThrowAnimation(client, x, y);
    const animation = getAnimation(animationKey);
    client.playAnimation(animationKey, animation[0], animation[1]);
    client.throwSnowball(x, y);
    sendThrowSnowballPacket(x, y);
}

function getThrowAnimation(penguin, x, y) {
    const vertical = y > penguin.getY() ? "bottom" : "top";
    const horizontal = x > penguin.getX() ? "right" : "left";

    return `penguin_throw_snowball_${vertical}_${horizontal}`;
}

export function createChatLogLines(scene) {
    const maxLines = 19;
    scene.chatLogLines = [];

    for(let i = 0; i < maxLines; i++) {
        const posY = -68 - i * 40;

        const highlight = scene.add.image(-385, posY - 8, "chatlog", "chatlog/highlight");
        highlight.setOrigin(0, 0);
        highlight.alpha = 0.001;
        highlight.visible = false;
        highlight.setInteractive({ useHandCursor: true });
        scene.chatLog.add(highlight);

        const line = scene.add.text(-357, posY, "", {
            fontFamily: "cpBurbankSmall",
            fontSize: "24px",
            color: "#000000"
        });
        line.visible = false;
        line.highlight = highlight;
        scene.chatLog.add(line);
        scene.chatLogLines.push(line);

        highlight.on("pointerover", () => {
            highlight.alpha = 1;
        });
        highlight.on("pointerout", () => {
            highlight.alpha = 0.001;
        });
        highlight.on("pointerup", () => {
            openChatLogPlayerCard(line.username);
        });
    }
}

export function addChatLogMessage(scene, username, message) {
    if(scene == null || scene.chatLogMessages == null) {
        return;
    }

    scene.chatLogMessages.push({ username: username, text: `${getDisplayName(username)}: ${message}` });
    updateChatLog(scene);
}

export function clearChatLog(scene) {
    if(scene == null || scene.chatLogMessages == null) {
        return;
    }

    scene.chatLogMessages = [];
    updateChatLog(scene);
}

function updateChatLog(scene) {
    if(scene.chatLog == null || !scene.chatLog.active) {
        return;
    }

    const visibleLines = Math.floor((scene.chatLog.y / 2 - 30) / 20);
    const messages = scene.chatLogMessages;
    scene.chatLogPanel.visible = scene.chatLogOpen;

    for(const [index, line] of scene.chatLogLines.entries()) {
        const entry = messages[messages.length - 1 - index];
        line.text = entry?.text ?? "";
        line.username = entry?.username ?? null;
        line.visible = scene.chatLogOpen && index < visibleLines;
        line.highlight.visible = line.visible && entry != null;
        line.highlight.alpha = 0.001;
    }
}

function openChatLogPlayerCard(username) {
    if(username == null) {
        return;
    }

    const client = ClientPenguin.getClient();
    showPlayerCard(username, client != null && client.username === username);
}

export function dragChatLog(scene, y) {
    const top = 12;
    const bottom = 840;

    scene.chatLog.y = Math.min(Math.max(y, top), bottom);
    scene.chatLogDragged = true;
    scene.chatLogOpen = scene.chatLog.y > top;
    updateChatLog(scene);
}

export function releaseChatLog(scene) {
    const closedY = 12;
    const openY = 220;

    if(scene.chatLogDragged) {
        scene.chatLogDragged = false;
        setChatLogArrow(scene);
        return;
    }

    if(scene.chatLog.y > 80) {
        scene.chatLog.y = closedY;
        scene.chatLogOpen = false;
        setChatLogArrow(scene);
        updateChatLog(scene);
        return;
    }

    scene.chatLog.y = openY;
    scene.chatLogOpen = true;
    setChatLogArrow(scene);
    updateChatLog(scene);
}

function setChatLogArrow(scene) {
    if(scene.chatLog.y > 80) {
        scene.chatLogTab.setFrame("chatlog/tabopen");
        return;
    }

    scene.chatLogTab.setFrame("chatlog/tabclosed");
}

export function showNewMail(scene, count, bounce) {
    const { badge, text } = scene.mailBadge;
    const twoDigits = count > 9;
    badge.visible = count > 0;
    text.visible = count > 0;
    badge.setFrame(twoDigits ? "newmail/badge_2" : "newmail/badge_1");
    text.setText(count);
    text.x = twoDigits ? 201.5 : 207.5;

    if(bounce) {
        bounceIcons(scene, [...scene.mailIcons, badge, text]);
    }
}

export function refreshEpfPhoneIcon(phoneOpen = getSceneManager().isActive(SCENE_INTERFACE_EPF_PHONE)) {
    const icon = getSceneManager().get(SCENE_INTERFACE)?.interface_epfPhone;
    if(icon == null || !icon.active) {
        return;
    }

    icon.setFrame("epfphone/icon");
    icon.setPosition(50, 699);
    icon.visible = ClientPenguin.getClient().isEpfAgent() && !phoneOpen;
}
