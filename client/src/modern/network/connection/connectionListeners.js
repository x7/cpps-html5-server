import eventEmitter from "../../util/eventEmitter";
import { addConnectionLostListener } from "../../../shared/network/connectionLost.js";
import { displayError } from "../../game/scenes/error/errorHelper";
import { WEBSOCKET_DISONNECTED } from "../../game/scenes/error/errorTypes";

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

function onConnectionLost() {
    displayError({
        key: WEBSOCKET_DISONNECTED,
        button: "Learn More",
        callback: () => {
            window.location.reload();
        }
    });
}

function onWebsocketError() {
    eventEmitter.emit("websocket_failed");
}

export function registerAllNetworkListeners(client) {
    client.onConnect = onConnect;
    client.onDisconnect = onDisconnect;
    client.onStompError = onStompError;
    client.onWebSocketError = onWebsocketError;
    addConnectionLostListener(client, onConnectionLost);
}
