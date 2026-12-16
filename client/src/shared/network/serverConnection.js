import { getServerAddress } from "./serverUrl.js";

export async function connectToServer(manager, server, connect) {
    const address = getServerAddress(server);
    if(manager.isConnected() && manager.address === address) {
        return;
    }

    manager.deactivate();
    await connect(address);
}
