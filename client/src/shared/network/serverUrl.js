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
