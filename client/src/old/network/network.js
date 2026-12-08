import { Client } from '@stomp/stompjs';
import { NetworkManager } from '../../shared/network/networkManager.js';
import { getWebSocketUrl } from '../../shared/network/serverUrl.js';
import packetRegistry from './packets/packetRegistry.js';
import { registerPackets } from './packets/registerPackets.js';
import { registerAllNetworkListeners } from './connection/connectionListeners.js';
import { createPacket } from './packets/packetUtil.js';

export const OLD_USER = "old:";

let clientManager = null;

export function connect(username) {
    return new Promise((resolve, reject) => {
        const client = new Client({
            brokerURL: getWebSocketUrl(),
            reconnectDelay: 0,
            connectHeaders: { username: OLD_USER + username }
        });

        clientManager = new NetworkManager(client, {
            packetRegistry: packetRegistry,
            registerPackets: registerPackets,
            registerListeners: (stomp) => registerAllNetworkListeners(stomp, resolve, reject),
            createPacket: createPacket
        });
        clientManager.activate();
    });
}

export function getManager() {
    if(clientManager == null) {
        console.log('The client manager hasnt been setup yet.');
    }

    return clientManager;
}
