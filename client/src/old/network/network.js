import { Client } from '@stomp/stompjs';
import { NetworkManager } from '../../shared/network/networkManager.js';
import { getServerHost, getWebSocketUrl } from '../../shared/network/serverUrl.js';
import { CLIENT_TOPIC } from './topics.js';
import packetRegistry from './packets/packetRegistry.js';
import { registerPackets } from './packets/registerPackets.js';
import { registerAllNetworkListeners } from './connection/connectionListeners.js';
import { createPacket } from './packets/packetUtil.js';

export const OLD_USER = "old:";

let clientManager = null;

export function connect(token, address = getServerHost()) {
    return new Promise((resolve, reject) => {
        const client = new Client({
            brokerURL: getWebSocketUrl(address),
            reconnectDelay: 0,
            connectHeaders: { token }
        });

        clientManager = new NetworkManager(client, {
            address: address,
            clientTopic: CLIENT_TOPIC,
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
