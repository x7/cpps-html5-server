function getServerHost() {
    if(import.meta.env.DEV) {
        return "localhost:8080";
    }

    return window.location.host;
}

function isSecure() {
    return !import.meta.env.DEV && window.location.protocol === "https:";
}

export function getApiUrl(path) {
    const protocol = isSecure() ? "https" : "http";

    return `${protocol}://${getServerHost()}/api/${path}`;
}

export function getWebSocketUrl() {
    const protocol = isSecure() ? "wss" : "ws";

    return `${protocol}://${getServerHost()}/ws`;
}

// the token lets the server mark worlds where a buddy is online
export function loadServerList(scene, key, path, token) {
    scene.cache.json.remove(key);
    scene.load.json({
        key: key,
        url: getApiUrl(path),
        xhrSettings: { headers: { "Authorization": `Bearer ${token}` } }
    });
}
