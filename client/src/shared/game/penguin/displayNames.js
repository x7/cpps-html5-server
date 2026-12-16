const displayNames = new Map();

export function rememberDisplayNames(data) {
    const stack = [data];
    while(stack.length > 0) {
        const value = stack.pop();
        if(value == null || typeof value !== "object") {
            continue;
        }

        rememberEntry(value);
        stack.push(...Object.values(value));
    }
}

function rememberEntry(entry) {
    if(typeof entry.username !== "string" || typeof entry.displayName !== "string") {
        return;
    }

    displayNames.set(entry.username.toLowerCase(), entry.displayName);
}

export function isSameUsername(firstUsername, secondUsername) {
    return firstUsername?.toLowerCase() === secondUsername?.toLowerCase();
}

export function getDisplayName(username) {
    if(username == null) {
        return username;
    }

    return displayNames.get(username.toLowerCase()) ?? username;
}
