export function getServerHost() {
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

export function getServerAddress(server) {
    if(server.address !== "") {
        return server.address;
    }

    if(server.port === 0) {
        return getServerHost();
    }

    return `${window.location.hostname}:${server.port}`;
}

export function getWebSocketUrl(address) {
    const protocol = isSecure() ? "wss" : "ws";

    return `${protocol}://${address}/ws`;
}

export function loadServerList(scene, key, path, token) {
    scene.cache.json.remove(key);
    scene.load.json({
        key: key,
        url: getApiUrl(path),
        xhrSettings: { headers: { "Authorization": `Bearer ${token}` } }
    });
}
