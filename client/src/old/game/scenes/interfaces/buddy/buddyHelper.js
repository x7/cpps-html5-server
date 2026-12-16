import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getSceneManager } from '../../../../main.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { getErrorText } from '../../error/errorHelper.js';
import { BUDDY_LIMIT } from '../../error/errorTypes.js';
import { getOpenScene } from '../../sceneHelper.js';
import { getOpenPlayerCard } from '../playercard/cardPlayer.js';
import { drawCardActions, openPlayerCard } from '../playercard/playerCardHelper.js';
import { getRoom } from '../../../../network/packets/packetUtil.js';
import { sendFriendAcceptPacket, sendFriendRemovePacket, sendFriendRequestPacket, sendGetFriendsPacket, sendIgnorePacket } from '../../../../network/packets/friends/friendPacket.js';
import { IGNORE_TEXT, getIgnoredNames, isIgnored } from '../../../../../shared/game/friends/ignoreList.js';
import { getDisplayName, isSameUsername } from '../../../../../shared/game/penguin/displayNames.js';
import { SCENE_INTERFACE, SCENE_INTERFACE_BUDDY } from '../../sceneNames.js';
import { getUsernames } from "../../world/rooms/roomSceneHelper.js";

const MAX_BUDDIES = 100;
const ROWS_PER_PAGE = 8;
const ONLINE_TIME = 10000;
const LONG_ONLINE_TEXT = 18;
const BOUNCE_TIME = 208;

const BUDDY_TEXT = {
    request: "Would you like to be buddies with %name%?",
    requestSent: "Your buddy request has been sent.",
    question: "%name% would like to be your buddy. Do you accept?",
    accepted: "%name% has accepted your buddy request.",
    remove: "Are you sure you want to remove %name% from your buddy list?",
    removed: "%name% has been removed from your buddy list.",
    online: "%name% is online"
};

const LIST_TITLES = { buddy: "Buddy List", online: "Online List", ignore: "Ignore List" };

const buddyRequests = [];

export function getRelationship(username) {
    const client = ClientPenguin.getClient();
    if(isSameUsername(username, client.getUsername())) {
        return "Player";
    }

    const buddy = client.getBuddy(username);
    if(!buddy) {
        return isIgnored(username) ? "Ignore" : "None";
    }

    if(buddy.online) {
        return "Online";
    }

    return "Offline";
}

export function askAddBuddy(username) {
    if(ClientPenguin.getClient().getBuddies().length >= MAX_BUDDIES) {
        showPrompt("warn", getErrorText(BUDDY_LIMIT));
        return;
    }

    showPrompt("question", getText("request", username), null, () => {
        showPrompt("ok", BUDDY_TEXT.requestSent);
        sendFriendRequestPacket(username);
    });
}

export function askRemoveBuddy(username) {
    showPrompt("question", getText("remove", username), null, () => {
        showPrompt("ok", getText("removed", username));
        sendFriendRemovePacket(username);
    });
}

export function askAddIgnore(username) {
    askIgnore(username, true);
}

export function askRemoveIgnore(username) {
    askIgnore(username, false);
}

function askIgnore(username, add) {
    const text = (add ? IGNORE_TEXT.add : IGNORE_TEXT.remove).replace("%name%", getDisplayName(username));
    showPrompt("question", text, null, () => {
        showPrompt("ok", IGNORE_TEXT.done);
        sendIgnorePacket(username, add);
    });
}

export function clickBuddyRow(scene, username) {
    if(scene.listType === "ignore") {
        askRemoveIgnore(username);
        return;
    }

    openPlayerCard(username);
}

export function addBuddyRequest(username) {
    queueRequest("request", username);
}

export function addBuddyAccepted(username) {
    queueRequest("accepted", username);
}

export function showBuddyRequest() {
    const request = buddyRequests.pop();
    updateRequestIcon();
    if(!request) {
        return;
    }

    if(request.action === "accepted") {
        showPrompt("ok", getText("accepted", request.username));
        return;
    }

    showPrompt("question", getText("question", request.username), null, () => {
        closePrompt();
        sendFriendAcceptPacket(request.username);
    });
}

export function refreshBuddyViews() {
    const buddyList = getOpenScene(SCENE_INTERFACE_BUDDY);
    const card = getOpenPlayerCard();
    if(buddyList != null) {
        drawBuddyList(buddyList);
    }

    if(card != null) {
        drawCardActions(card);
    }
}

export function showBuddyRequestIcon(scene) {
    const { icon, y } = scene.buddyRequest;
    const shown = buddyRequests.length > 0;

    icon.visible = shown;
    icon.input.enabled = shown;
    if(shown) {
        bounce(scene, icon, y - 100, y);
    }
}

export function showBuddyOnline(username) {
    const scene = getOpenScene(SCENE_INTERFACE);
    if(!scene) {
        return;
    }

    const message = getText("online", username);
    const popup = scene.buddyOnline;

    popup.short.visible = message.length <= LONG_ONLINE_TEXT;
    popup.long.visible = !popup.short.visible;
    popup.text.setText(message);
    popup.container.visible = true;
    bounce(scene, popup.container, 40, 0);

    scene.buddyOnlineTimer?.remove();
    scene.buddyOnlineTimer = scene.time.delayedCall(ONLINE_TIME, () => {
        popup.container.visible = false;
    });
}

export function openBuddyList(list) {
    const scene = getOpenScene(SCENE_INTERFACE_BUDDY);
    if(scene != null) {
        showBuddyList(scene, list);
        return;
    }

    getSceneManager().launch(SCENE_INTERFACE_BUDDY, { list });
}

export function showBuddyList(scene, list) {
    scene.listType = list;
    scene.listPage = 0;
    drawBuddyList(scene);

    if(list === "buddy") {
        sendGetFriendsPacket();
    }
}

export function changeBuddyPage(scene, step) {
    const page = scene.listPage + step;
    if(page < 0 || page * ROWS_PER_PAGE >= getListNames(scene.listType).length) {
        return;
    }

    scene.listPage = page;
    drawBuddyList(scene);
}

export function drawBuddyList(scene) {
    const names = getListNames(scene.listType);
    const start = scene.listPage * ROWS_PER_PAGE;
    const page = names.slice(start, start + ROWS_PER_PAGE);

    for(let index = 0; index < scene.rows.length; index++) {
        setBuddyRow(scene.rows[index], page[index]);
    }

    scene.title.setText(LIST_TITLES[scene.listType]);
    scene.total.setText(`${names.length}/${MAX_BUDDIES}`);
    scene.total.visible = scene.listType === "buddy";
    scene.pageButtons.back.input.enabled = scene.listPage > 0;
    scene.pageButtons.next.input.enabled = start + ROWS_PER_PAGE < names.length;
}

function getText(key, username) {
    return BUDDY_TEXT[key].replace("%name%", getDisplayName(username));
}

function queueRequest(action, username) {
    buddyRequests.push({ action, username });
    updateRequestIcon();
}

function updateRequestIcon() {
    const scene = getOpenScene(SCENE_INTERFACE);
    if(scene) {
        showBuddyRequestIcon(scene);
    }
}

function bounce(scene, target, from, to) {
    scene.tweens.add({ targets: target, y: { from, to }, duration: BOUNCE_TIME, ease: "Bounce.easeOut" });
}

function setBuddyRow(row, username) {
    const shown = username != null;

    row.username = username;
    row.button.input.enabled = shown;
    row.status.visible = shown;
    row.name.visible = shown;
    if(!shown) {
        row.button.setFrame("buddy/row");
        return;
    }

    row.name.setText(getDisplayName(username));
    row.status.setFrame(`buddy/status${getRelationship(username)}`);
}

function getListNames(list) {
    if(list === "online") {
        const room = getRoom();

        return room == null ? [] : getUsernames(room);
    }

    if(list === "ignore") {
        return getIgnoredNames();
    }

    if(list !== "buddy") {
        return [];
    }

    const buddies = [...ClientPenguin.getClient().getBuddies()];
    buddies.sort(sortBuddies);

    return buddies.map((buddy) => buddy.username);
}

function sortBuddies(buddy, otherBuddy) {
    if(buddy.online !== otherBuddy.online) {
        return buddy.online ? -1 : 1;
    }

    return buddy.username.localeCompare(otherBuddy.username);
}
