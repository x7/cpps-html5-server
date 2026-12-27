export function addConnectionLostListener(client, onLost) {
    let opened = false;
    const onConnect = client.onConnect;
    client.onConnect = (frame) => {
        opened = true;
        onConnect(frame);
    };

    client.onWebSocketClose = (event) => {
        if(!opened || !client.active) {
            return;
        }

        opened = false;
        onLost(event.reason);
    };
}
