// fires when an open connection drops on its own, not when we close it ourselves
export function addConnectionLostListener(client, onLost) {
    let opened = false;
    const onConnect = client.onConnect;
    client.onConnect = (frame) => {
        opened = true;
        onConnect(frame);
    };

    client.onWebSocketClose = () => {
        if(!opened || !client.active) {
            return;
        }

        opened = false;
        onLost();
    };
}
