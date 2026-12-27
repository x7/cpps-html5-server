import { isSameUsername } from "../penguin/displayNames.js";
import { getApiUrl } from "../../network/serverUrl.js";

const MAX_SAVED_PENGUINS = 6;
const SAVED_SLOTS = ["head", "face", "neck", "body", "hand", "feet"];
const FORGET_PATHS = { "old": "old/login/forget", "modern": "login/forget" };

let pendingLogin = null;

export function getSavedPenguins(game) {
    const saved = localStorage.getItem(getStorageKey(game));
    if(!saved) {
        return [];
    }

    return JSON.parse(saved);
}

export function getLoginRequest(scene, username, password, rememberPassword) {
    if(scene.savedToken) {
        return {
            path: "login/token",
            body: { "username": username, "token": scene.savedToken, "remember_password": rememberPassword }
        };
    }

    return {
        path: "login",
        body: { "username": username, "password": password, "remember_password": rememberPassword }
    };
}

export function rememberLogin(scene, game, username, data, remember) {
    const players = getSavedPenguins(game);
    const penguin = findPenguin(players, username);
    const token = data.saved_token ?? null;

    if(penguin?.token && penguin.token != token && penguin.token != scene.savedToken) {
        revokeToken(game, penguin.token);
    }

    if(!remember) {
        pendingLogin = null;
        revokeToken(game, token);
        storePenguins(game, removePenguin(players, username));
        return;
    }

    const mask = getMask(token, data, penguin);
    pendingLogin = { game, username, token, mask };

    if(penguin) {
        penguin.token = token;
        penguin.mask = mask;
        storePenguins(game, players);
    }
}

export function saveRoomPenguin(color, items) {
    if(pendingLogin == null) {
        return;
    }

    const { game, username, token, mask } = pendingLogin;
    const outfit = {};
    for(const slot of SAVED_SLOTS) {
        outfit[slot] = items?.[slot] ?? 0;
    }

    const players = removePenguin(getSavedPenguins(game), username);
    players.push({ username, color, items: outfit, token, mask, lastSave: Date.now() });
    storePenguins(game, players);
}

export function getSavedToken(game, username) {
    return findPenguin(getSavedPenguins(game), username)?.token ?? "";
}

export function forgetSavedPenguin(game, username) {
    const players = getSavedPenguins(game);
    revokeToken(game, findPenguin(players, username)?.token);

    const left = removePenguin(players, username);
    storePenguins(game, left);

    return left.length;
}

function getStorageKey(game) {
    return `cpps_${game}_saved_penguins`;
}

function getMask(token, data, penguin) {
    if(!token) {
        return null;
    }

    return data.saved_mask ?? penguin?.mask ?? null;
}

function findPenguin(players, username) {
    return players.find((player) => isSameUsername(player.username, username));
}

function removePenguin(players, username) {
    return players.filter((player) => !isSameUsername(player.username, username));
}

function storePenguins(game, players) {
    players.sort((a, b) => b.lastSave - a.lastSave);
    for(const player of players.slice(MAX_SAVED_PENGUINS)) {
        revokeToken(game, player.token);
    }

    const kept = players.slice(0, MAX_SAVED_PENGUINS);
    kept.sort((a, b) => a.username.toLowerCase().localeCompare(b.username.toLowerCase()));
    localStorage.setItem(getStorageKey(game), JSON.stringify(kept));
}

function revokeToken(game, token) {
    if(!token) {
        return;
    }

    fetch(getApiUrl(FORGET_PATHS[game]), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ "token": token }),
        keepalive: true
    }).catch(() => null);
}
