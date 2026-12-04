import eventEmitter from "../../util/eventEmitter";

function onConnect() {
    console.log("Client is connected");
    eventEmitter.emit("websocket_connected");
}

function onDisconnect() {
    console.log("Client is disconnected");
}

function onStompError() {
    eventEmitter.emit("websocket_failed");
}

function onWebsocketClose() {
    // TODO: show the disconnected error when the server drops us
}

function onWebsocketError() {
    // TODO: handle websocket errors
}

export function registerAllNetworkListeners(client) {
    client.onConnect = onConnect;
    client.onDisconnect = onDisconnect;
    client.onStompError = onStompError;
    client.onWebSocketClose = onWebsocketClose;
    client.onWebSocketError = onWebsocketError;
}
