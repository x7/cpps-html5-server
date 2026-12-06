import { Client } from '@stomp/stompjs';
import { NetworkManager } from './networkManager';
import eventEmitter from '../util/eventEmitter';
import { getWebSocketUrl } from "../../shared/network/serverUrl";

let client = null;
let clientManager = null;

export function connect(username) {
    return new Promise((resolve, reject) => {
        client = new Client({
            brokerURL: getWebSocketUrl(),
            reconnectDelay: 0,
            connectHeaders: { username }
        });

        clientManager = new NetworkManager(client);
        clientManager.activate();

        eventEmitter.removeAllListeners("websocket_connected");
        eventEmitter.removeAllListeners("websocket_failed");

        eventEmitter.on("websocket_connected", () => {
            resolve();
        });

        eventEmitter.on("websocket_failed", () => {
            reject();
        });
    });
}

export function getManager() {
    if(clientManager == null) {
        console.log('The client manager hasnt been setup yet.');
    }

    return clientManager;
}
