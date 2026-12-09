import Phaser from "phaser";
import { getFriendList, hasRequest } from "./friendsHelper";
import { placeButtons } from "./friendsPanel";
import { setAvatar } from "./friendAvatar";

const SHOW_TIME = 10000;
const MAX_WIDTH = 151;
const PLAIN_PENGUIN = { id: 0, color: 1, items: {} };

const MESSAGES = {
    online: (player, count) => count > 1 ? [`${count} Friends`, "are online!"] : [player.username, "is logged in!"],
    request: (player, count) => count > 1 ? ["", `You have ${count} friend requests!`] : [player.username, "wants to be your friend!"],
    accepted: (player, count) => count > 1 ? ["", `You have ${count} new friends!`] : ["", `You are now friends with ${player.username}`]
};

export function queueNotification(scene, notification) {
    const showing = scene.bubble.notification;
    if(showing?.type === notification.type && showing.players.some((p) => p.id === notification.player.id)) {
        return;
    }

    if(scene.notifications.some((n) => n.type === notification.type && n.player.id === notification.player.id)) {
        return;
    }

    scene.notifications.push(notification);
    if(showing == null && scene.bubbleWait == null) {
        scene.bubbleWait = scene.time.delayedCall(50, () => {
            scene.bubbleWait = null;
            showNext(scene);
        });
    }
}

function showNext(scene) {
    const queue = scene.notifications.filter((n) => n.type !== "request" || hasRequest(n.player.id));
    if(queue.length === 0) {
        scene.notifications = [];
        scene.bubble.notification = null;
        scene.bubble.visible = false;
        return;
    }

    const type = queue[0].type;
    scene.notifications = queue.filter((n) => n.type !== type);
    setBubble(scene, type, queue.filter((n) => n.type === type).map((n) => n.player));

    scene.bubble.visible = true;
    slideBubble(scene, true);
    scene.bubbleTimer = scene.time.delayedCall(SHOW_TIME, () => hideBubble(scene));
}

export function dropRequest(scene, id) {
    const current = scene.bubble.notification;
    if(current?.type !== "request" || !current.players.some((p) => p.id === id)) {
        return;
    }

    const left = current.players.filter((p) => p.id !== id && hasRequest(p.id));
    if(left.length === 0) {
        hideBubble(scene);
        return;
    }

    setBubble(scene, "request", left);
}

function setBubble(scene, type, players) {
    const player = players[0];
    const single = players.length === 1;
    const buttons = type === "request" && single;
    const [name, message] = MESSAGES[type](player, players.length);
    scene.bubble.notification = { type, player, players };

    scene.bubbleName.setText(name);
    scene.bubbleMessage.setFontSize(name === "" ? 12 : 11);
    scene.bubbleMessage.setWordWrapWidth(name === "" ? MAX_WIDTH : null);
    scene.bubbleMessage.setText(message);
    scene.bubbleMessage.y = name === "" ? Math.round(40 - scene.bubbleMessage.height / 2) : 31;
    scene.bubbleRoom.setText(single && type === "online" ? player.roomName ?? "Online" : "");
    scene.bubbleYes.visible = buttons;
    scene.bubbleNo.visible = buttons;
    setAvatar(scene, scene.bubbleAvatar, single ? player : PLAIN_PENGUIN, 60, false);

    let textWidth = Math.max(scene.bubbleName.width, scene.bubbleMessage.width);
    if(buttons) {
        textWidth = Math.max(textWidth, scene.bubbleYes.width + scene.bubbleNo.width + 5);
    }

    const width = Phaser.Math.Clamp(Math.ceil(textWidth), 60, MAX_WIDTH) + 110;
    scene.bubbleFrame.setSize(width, 80);
    scene.bubbleClose.x = width - 29;
    placeButtons(scene.bubbleYes, scene.bubbleNo, 70, 47);
}

export function hideBubble(scene) {
    scene.bubbleTimer?.remove();
    scene.bubbleTimer = null;
    slideBubble(scene, false, () => showNext(scene));
}

function slideBubble(scene, show, done) {
    const y = 775;
    scene.tweens.killTweensOf(scene.bubble);
    if(show) {
        scene.bubble.y = y + 30;
        scene.bubble.alpha = 0;
    }

    scene.tweens.add({
        targets: scene.bubble,
        y: show ? y : y + 30,
        alpha: show ? 1 : 0,
        duration: 200,
        onComplete: done
    });
}

export function setTextResolution(container, res) {
    for(const child of container.list) {
        if(child.type === "Container") {
            setTextResolution(child, res);
        }

        if(child.type === "Text") {
            child.setResolution(res);
        }
    }
}

export function showBestHint(scene) {
    const friends = getFriendList();
    if(scene.bestHintShown || friends.length < 10 || friends.some((f) => f.best)) {
        return;
    }

    scene.bestHintShown = true;
    scene.bestHint.visible = true;
    scene.time.delayedCall(SHOW_TIME, () => {
        scene.bestHint.visible = false;
    });
}
