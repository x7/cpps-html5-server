import { Client } from '@stomp/stompjs';
import { NetworkManager } from '../../shared/network/networkManager.js';
import { CLIENT_TOPIC } from './topics.js';
import packetRegistry from './packets/packetRegistry.js';
import { registerPackets, subscribeConnectionPackets } from './packets/registerPackets.js';
import { registerAllNetworkListeners } from './connection/connectionListeners.js';
import { createPacket } from './packets/packetUtil.js';
import eventEmitter from '../util/eventEmitter';
import { forgetMascots } from "../../shared/game/penguin/mascots.js";
import { getServerHost, getWebSocketUrl } from "../../shared/network/serverUrl";

let client = null;
let clientManager = null;

export function connect(token, username, address = getServerHost()) {
    forgetMascots();

    return new Promise((resolve, reject) => {
        client = new Client({
            brokerURL: getWebSocketUrl(address),
            reconnectDelay: 0,
            connectHeaders: { token }
        });

        clientManager = new NetworkManager(client, {
            address: address,
            clientTopic: CLIENT_TOPIC,
            packetRegistry: packetRegistry,
            registerPackets: registerPackets,
            registerListeners: registerAllNetworkListeners,
            createPacket: createPacket
        });
        clientManager.activate();

        eventEmitter.removeAllListeners("websocket_connected");
        eventEmitter.removeAllListeners("websocket_failed");

        eventEmitter.on("websocket_connected", () => {
            subscribeConnectionPackets(clientManager, username);
            resolve();
        });

        eventEmitter.on("websocket_failed", () => {
            reject(new Error("Failed to connect to the websocket"));
        });
    });
}

export function getManager() {
    if(clientManager == null) {
        console.log('The client manager hasnt been setup yet.');
    }

    return clientManager;
}
