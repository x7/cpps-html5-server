import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { SCENE_GAME_PROMPT, SCENE_INTERFACE_FRIENDS, SCENE_INTERFACE_IGNORE_LIST, SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { dropRequest, queueNotification } from "./friendsBubble";
import { refreshList } from "../ignorelist/ignoreListHelper.js";
import { refreshBuddyButton } from "../playercard/playerCardButtons.js";
import { layoutPanel, showFindResult, togglePanel } from "./friendsPanel";
import { IGNORE_TEXT, isIgnored, setIgnored, setIgnoredList } from "../../../../../shared/game/friends/ignoreList.js";
import { getDisplayName, isSameUsername } from "../../../../../shared/game/penguin/displayNames.js";
import { sendFindPlayerPacket, sendIgnorePacket, sendFriendAcceptPacket, sendFriendBestPacket, sendFriendRejectPacket, sendFriendRemovePacket, sendFriendRequestPacket } from "../../../../network/packets/friends/friendPacket";

const PROMPTS = {
    request: "Would you like to add %name%\nto your Friends list?",
    sent: "Request Sent",
    remove: "Would you like to remove %name% from your Friends list?",
    removed: "Done"
};

const FIND_ERRORS = {
    missing: "Sorry, we can't find that player. Try entering another name.",
    self: "Oops! You can't add yourself to your own friend list.",
    friend: "%name% is already a friend. Try entering another name.",
    ignored: "%name% is on your ignore list. Try entering another name."
};

const friends = new Map();
const requests = new Map();
const players = new Map();
let loginRequestsShown = false;

export function remember(player) {
    players.set(player.username.toLowerCase(), player);
    return player;
}

function getFriendsScene() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_FRIENDS)) {
        return null;
    }

    return sceneManager.get(SCENE_INTERFACE_FRIENDS);
}

function refreshFriends() {
    const sceneManager = getSceneManager();
    ClientPenguin.getClient().setBuddyCount(friends.size);

    if(sceneManager.isActive(SCENE_INTERFACE_FRIENDS)) {
        layoutPanel(sceneManager.get(SCENE_INTERFACE_FRIENDS));
    }

    if(sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        refreshBuddyButton(sceneManager.get(SCENE_INTERFACE_PLAYER_CARD));
    }

    if(sceneManager.isActive(SCENE_INTERFACE_IGNORE_LIST)) {
        refreshList(sceneManager.get(SCENE_INTERFACE_IGNORE_LIST));
    }
}

function notify(type, player) {
    const scene = getFriendsScene();
    if(scene != null) {
        queueNotification(scene, { type: type, player: player });
    }
}

export function setFriendList(list, pending, ignored) {
    setIgnoredList(ignored);
    friends.clear();
    requests.clear();
    for(const friend of list) {
        friends.set(friend.id, remember(friend));
    }

    for(const player of pending) {
        requests.set(player.id, remember(player));
    }

    loginRequestsShown = false;
    refreshFriends();
    showLoginRequests(getFriendsScene());
}

export function showLoginRequests(scene) {
    if(scene == null || loginRequestsShown) {
        return;
    }

    loginRequestsShown = true;
    for(const player of requests.values()) {
        queueNotification(scene, { type: "request", player: player });
    }
}

export function addFriend(friend) {
    friends.set(friend.id, remember(friend));
    requests.delete(friend.id);
    refreshFriends();

    if(friend.accepted) {
        notify("accepted", friend);
    }
}

export function removeFriend(username) {
    const player = players.get(username.toLowerCase());
    if(player == null) {
        return;
    }

    friends.delete(player.id);
    refreshFriends();
}

export function addFriendRequest(player) {
    requests.set(player.id, remember(player));
    refreshFriends();
    notify("request", player);
}

export function setFriendStatus(friend) {
    const old = friends.get(friend.id);
    if(old == null) {
        return;
    }

    const updated = remember({ ...old, ...friend });
    friends.set(friend.id, updated);
    refreshFriends();

    if(updated.online && !old.online) {
        notify("online", updated);
    }
}

export function setFoundPlayer(packet) {
    const scene = getFriendsScene();
    if(scene == null) {
        return;
    }

    if(packet.playerId <= 0) {
        showFindResult(scene, null, FIND_ERRORS.missing);
        return;
    }

    if(isSameUsername(packet.username, ClientPenguin.getClient().username)) {
        showFindResult(scene, null, FIND_ERRORS.self);
        return;
    }

    if(friends.has(packet.playerId)) {
        showFindResult(scene, null, FIND_ERRORS.friend.replace("%name%", getDisplayName(packet.username)));
        return;
    }

    if(isIgnored(packet.username)) {
        showFindResult(scene, null, FIND_ERRORS.ignored.replace("%name%", getDisplayName(packet.username)));
        return;
    }

    showFindResult(scene, remember(packet), null);
}

export function getFriendList() {
    return [...friends.values()].sort(compareFriends);
}

function compareFriends(friend, otherFriend) {
    if(friend.online !== otherFriend.online) {
        return friend.online ? -1 : 1;
    }

    if(friend.best !== otherFriend.best) {
        return friend.best ? -1 : 1;
    }

    return friend.username.localeCompare(otherFriend.username, undefined, { sensitivity: "base" });
}

export function getRequestList() {
    return [...requests.values()];
}

export function hasRequest(id) {
    return requests.has(id);
}

export function toggleBestFriend(friend) {
    friend.best = !friend.best;
    sendFriendBestPacket(friend.username);
    refreshFriends();
}

export function answerRequest(player, accept) {
    if(!requests.delete(player.id)) {
        return;
    }

    const send = accept ? sendFriendAcceptPacket : sendFriendRejectPacket;
    send(player.username);
    refreshFriends();

    const scene = getFriendsScene();
    if(scene != null) {
        dropRequest(scene, player.id);
    }
}

export function findPlayer(name) {
    const username = name.trim();
    if(username === "") {
        return;
    }

    sendFindPlayerPacket(username);
}

export function toggleFriends() {
    const scene = getFriendsScene();
    if(scene != null) {
        togglePanel(scene);
    }
}

export function getKnownPenguin(username) {
    const player = players.get(username.toLowerCase());
    if(player == null) {
        return null;
    }

    return {
        getItems: () => player.items,
        getColor: () => player.color,
        isMember: () => player.member,
        getMembershipBadge: () => player.membershipBadge ?? 1
    };
}

export function isFriend(username) {
    const player = players.get(username.toLowerCase());
    return player != null && friends.has(player.id);
}

export function isFriendOnline(username) {
    const player = players.get(username.toLowerCase());

    return player != null && friends.get(player.id)?.online === true;
}

export function getBuddyButton(username) {
    if(isFriend(username)) {
        return { frame: "buddyRemove", hint: "remove_friend_hint" };
    }

    return { frame: "buddy", hint: "add_friend_hint" };
}

export function updateIgnored(player) {
    remember(player);
    setIgnored(player.username, player.ignored);
    refreshFriends();
}

export function clickIgnoreButton(username) {
    if(isIgnored(username)) {
        confirmFriendAction(IGNORE_TEXT.remove, username, (name) => sendIgnorePacket(name, false), IGNORE_TEXT.done);
        return;
    }

    confirmFriendAction(IGNORE_TEXT.add, username, (name) => sendIgnorePacket(name, true), IGNORE_TEXT.done);
}

export function getIgnoreHint(username) {
    return isIgnored(username) ? "remove_ignore_hint" : "ignore_hint";
}

export function clickBuddyButton(username) {
    if(isFriend(username)) {
        confirmFriendAction(PROMPTS.remove, username, sendFriendRemovePacket, PROMPTS.removed);
        return;
    }

    confirmFriendAction(PROMPTS.request, username, sendFriendRequestPacket, PROMPTS.sent);
}

function confirmFriendAction(prompt, username, action, done) {
    const sceneManager = getSceneManager();
    sceneManager.launch(SCENE_GAME_PROMPT, {
        message: prompt.replace("%name%", getDisplayName(username)),
        onConfirm: () => {
            action(username);
            sceneManager.launch(SCENE_GAME_PROMPT, { message: done, type: "ok" });
        }
    });
}
