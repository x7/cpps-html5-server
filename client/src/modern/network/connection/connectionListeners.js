import eventEmitter from "../../util/eventEmitter";
import { addConnectionLostListener } from "../../../shared/network/connectionLost.js";
import { displayError } from "../../game/scenes/error/errorHelper";
import { WEBSOCKET_DISONNECTED, GAME_CHEAT, MULTI_CONNECTIONS } from "../../game/scenes/error/errorTypes";
import { showDisconnected } from "../packets/world/serverShutdownPacket";

const KICK_REASONS = [MULTI_CONNECTIONS, GAME_CHEAT];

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

function onConnectionLost(reason) {
    if(KICK_REASONS.includes(reason)) {
        showDisconnected(reason);
        return;
    }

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
