import { Penguin } from "./penguin.js";

export class ClientPenguin extends Penguin {
    static client = null;

    isLocalPlayer() {
        return true;
    }

    static getClient() {
        return ClientPenguin.client;
    }

    static createClient(username) {
        ClientPenguin.client = new ClientPenguin(username);

        return ClientPenguin.client;
    }
}
