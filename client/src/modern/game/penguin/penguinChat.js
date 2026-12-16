import { getDisplayName } from "../../../shared/game/penguin/displayNames.js";
import { getSceneManager } from "../../main";
import { addChatLogMessage } from "../scenes/interfaces/interfaceHelper";
import { SCENE_INTERFACE_CHAT_LOG } from "../scenes/sceneNames";
import { getSpecialBody } from "./specialBodies";

const POINTER_Y = -96;
const POINTER_HEIGHT = 40;
const LINE_HEIGHT = 27.6;
const BUBBLE_TIME = 5000;

export function showChat(penguin, message, onPart) {
    showChatPart(penguin, message.split("|"), 0, onPart);
}

function showChatPart(penguin, parts, partIndex, onPart) {
    const text = parts[partIndex];
    onPart?.(text);
    addChatLogMessage(getSceneManager().get(SCENE_INTERFACE_CHAT_LOG), getDisplayName(penguin.getUsername()), text);
    showChatBubble(penguin, text);

    clearTimeout(penguin.chatTimer);
    penguin.chatTimer = setTimeout(() => {
        if(partIndex < parts.length - 1) {
            showChatPart(penguin, parts, partIndex + 1, onPart);
            return;
        }

        penguin.chatBubble.destroy();
    }, BUBBLE_TIME);
}

export function showBannedChat(penguin, message) {
    showChatBubble(penguin, message.split("|").join(" "), "_banned");
    hideBubbleLater(penguin);
}

export function showEmote(penguin, textureKey, frame) {
    penguin.chatBubble?.destroy();

    const background = createBubble(penguin.scene, 128, 68, "interface_bottom_chat_emote.png", 56, "interface_top_chat.png");
    const icon = penguin.scene.add.sprite(0, POINTER_Y - 23.6, textureKey, frame);
    addBubble(penguin, [background, icon]);
    hideBubbleLater(penguin);
}

function hideBubbleLater(penguin) {
    clearTimeout(penguin.chatTimer);
    penguin.chatTimer = setTimeout(() => {
        penguin.chatBubble.destroy();
    }, BUBBLE_TIME);
}

function showChatBubble(penguin, message, bubbleType = "") {
    penguin.chatBubble?.destroy();

    const text = penguin.scene.add.text(0, 0, message, {
        fontFamily: "cpBurbankSmall",
        fontSize: 23,
        color: "#000000",
        align: "center",
        wordWrap: { width: 242, useAdvancedWrap: true }
    });
    text.setOrigin(0.5, 0.5);

    const height = Math.round(LINE_HEIGHT * text.getWrappedText().length + 16);
    text.y = POINTER_Y - height / 2 + 9;

    const background = createBubble(penguin.scene, 270, height, `interface_bottom_chat${bubbleType}.png`, 116, `interface_top_chat${bubbleType}.png`);
    addBubble(penguin, [background, text]);
}

function addBubble(penguin, parts) {
    const bubbleY = getSpecialBody(penguin.getUsername())?.bubbleY ?? 0;
    penguin.chatBubble = penguin.scene.add.container(0, bubbleY, parts);
    penguin.bubbles.add(penguin.chatBubble);
}

function createBubble(scene, width, height, pointerFrame, pointerRight, boxFrame) {
    const box = scene.add.nineslice(0, 0, "interface", boxFrame, width, height, 33, 48, 18, 2);
    box.setOrigin(0, 0);

    const pointer = scene.add.nineslice(0, height, "interface", pointerFrame, width, POINTER_HEIGHT, 21, pointerRight, 0, 0);
    pointer.setOrigin(0, 0);

    const background = scene.add.renderTexture(0, POINTER_Y + POINTER_HEIGHT, width, height + POINTER_HEIGHT);
    background.setOrigin(0.5, 1);
    background.draw([box, pointer]);
    background.render();

    box.destroy();
    pointer.destroy();

    return background;
}
