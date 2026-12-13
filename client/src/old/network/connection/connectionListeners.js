import { addConnectionLostListener } from '../../../shared/network/connectionLost.js';
import { displayError } from '../../game/scenes/error/errorHelper.js';
import { CONNECTION_LOST } from '../../game/scenes/error/errorTypes.js';

function onConnectionLost() {
    displayError({
        key: CONNECTION_LOST,
        button: "Learn More",
        callback: () => {
            window.location.reload();
        }
    });
}

export function registerAllNetworkListeners(client, onConnect, onFail) {
    client.onConnect = () => {
        console.log("Client is connected");
        onConnect();
    };

    client.onDisconnect = () => {
        console.log("Client is disconnected");
    };

    client.onStompError = onFail;
    client.onWebSocketError = onFail;

    addConnectionLostListener(client, onConnectionLost);
}
