export const IGNORE_TEXT = {
    add: "Would you like to add %name% to your ignore list?",
    remove: "Would you like to remove %name% from your ignore list?",
    done: "Done"
};

const ignored = new Map();

// players are the server's { username, displayName, ... } entries
export function setIgnoredList(players) {
    ignored.clear();
    for(const player of players ?? []) {
        ignored.set(player.username.toLowerCase(), player.username);
    }
}

export function setIgnored(username, value) {
    const key = username.toLowerCase();
    if(value) {
        ignored.set(key, username);
        return;
    }

    ignored.delete(key);
}

export function isIgnored(username) {
    return username != null && ignored.has(username.toLowerCase());
}

export function getIgnoredNames() {
    return [...ignored.values()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}
