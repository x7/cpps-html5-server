import { SCENE_INTERFACE } from '../../sceneNames.js';
import { getOpenScene } from '../../sceneHelper.js';
import { getRoom } from '../../../../network/packets/packetUtil.js';
import { getRelationship } from '../buddy/buddyHelper.js';
import { openPlayerCard } from '../playercard/playerCardHelper.js';
import { getDisplayName } from '../../../../../shared/game/penguin/displayNames.js';

let messages = [];

export function addChatLogMessage(username, message) {
    messages.push({ username, message });
    refreshChatLog();
}

export function clearChatLog() {
    messages = [];
    refreshChatLog();
}

export function createChatLog(scene, log, panel, tab, arrow) {
    const lines = [];
    for(let i = 0; i < 19; i++) {
        lines.push(createLine(scene, log, i));
    }

    scene.chatLog = { log, panel, arrow, lines, open: false, startY: 0 };

    panel.visible = false;
    panel.setInteractive();
    scene.input.setDraggable(tab);

    tab.on("dragstart", () => {
        scene.chatLog.startY = log.y;
    });

    tab.on("drag", (pointer) => {
        const y = scene.chatLog.startY + pointer.y - pointer.downY;
        log.y = Math.min(Math.max(y, 0), 828);
        panel.visible = log.y > 0;
    });

    tab.on("dragend", (pointer) => {
        releaseChatLog(scene, Math.abs(pointer.y - pointer.downY) > 4);
    });
}

function createLine(scene, log, index) {
    const highlight = scene.add.image(378.8, -67 - index * 40, "chatlog", "chatlog/highlight");
    highlight.setOrigin(0, 0);
    highlight.alpha = 0.001;

    const width = 715;
    const text = scene.add.text(highlight.x + (highlight.width - width) / 2, highlight.y + highlight.height / 2, "", {
        fontFamily: "cpBurbankSmall",
        fontSize: "24px",
        color: "#000000",
        fixedWidth: width
    });
    text.setOrigin(0, 0.5);
    log.add([highlight, text]);

    const line = { highlight, text, username: null };

    highlight.on("pointerover", () => {
        highlight.alpha = 1;
    });

    highlight.on("pointerout", () => {
        highlight.alpha = 0.001;
    });

    highlight.on("pointerup", () => {
        openPlayerCard(line.username);
    });

    return line;
}

function releaseChatLog(scene, dragged) {
    const y = scene.chatLog.log.y;
    if(dragged) {
        setChatLog(scene, y, y > 0);
        return;
    }

    const open = y <= 68;
    setChatLog(scene, open ? 208 : 0, open);
}

function setChatLog(scene, y, open) {
    const chatLog = scene.chatLog;
    chatLog.open = open;
    chatLog.log.y = y;
    chatLog.panel.visible = open;
    chatLog.arrow.setFrame(open ? "interface/logArrowOpen" : "interface/logArrow");

    drawChatLog(scene);
}

function refreshChatLog() {
    const scene = getOpenScene(SCENE_INTERFACE);
    if(!scene?.chatLog?.open) {
        return;
    }

    drawChatLog(scene);
}

function drawChatLog(scene) {
    const { log, lines, open } = scene.chatLog;
    const shown = open ? Math.floor(((log.y + 12) / 2 - 30) / 20) : 0;

    for(let index = 0; index < lines.length; index++) {
        const message = index < shown ? messages[messages.length - 1 - index] : null;
        drawLine(lines[index], message);
    }
}

function drawLine(line, message) {
    line.username = message?.username ?? null;
    line.text.setText(message ? `${getDisplayName(message.username)}: ${message.message}` : "");
    line.highlight.alpha = 0.001;

    if(!message || !canOpenCard(message.username)) {
        line.highlight.disableInteractive();
        return;
    }

    line.highlight.setInteractive({ useHandCursor: true });
}

function canOpenCard(username) {
    return getRelationship(username) !== "None" || getRoom()?.players.get(username) != null;
}
