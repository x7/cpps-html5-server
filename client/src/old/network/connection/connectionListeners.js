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

    // TODO: show the disconnected error when the server drops us
    client.onWebSocketClose = () => {};
}
