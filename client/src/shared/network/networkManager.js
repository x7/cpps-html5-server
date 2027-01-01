export class NetworkManager {
    subscribedListeners = new Map();

    constructor(client, { address, packetRegistry, registerListeners, createPacket }) {
        this.client = client;
        this.address = address;
        this.packetRegistry = packetRegistry;
        this.registerListeners = registerListeners;
        this.createPacket = createPacket;
    }

    getClient() {
        return this.client;
    }

    subscribe(topic) {
        if(this.subscribedListeners.has(topic)) {
            console.log(`Client is already subscribed to ${topic}`);
            return;
        }

        const packetCallback = this.packetRegistry.getPacket(topic);
        if(!packetCallback) {
            console.log(`Packet ${topic} was not found cannot add packet listener`);
            return;
        }

        const subscription = this.client.subscribe(topic, packetCallback);
        this.subscribedListeners.set(topic, subscription);
        console.log(`Subscribed to ${topic}`);
    }

    subscribeUserQueue(username, queue, packetCallback) {
        const topic = `/user/${username}/queue/${queue}`;
        this.packetRegistry.addPacket(topic, packetCallback);
        this.subscribe(topic);
    }

    // TODO: topic constants for every packet so we stop typing them out
    send(topic, data) {
        if(!this.isConnected()) {
            console.log("Client isnt connected unable to send packet");
            return;
        }

        const packet = this.createPacket(topic, data);
        if(!packet) {
            console.log("Invalid packet data");
            return;
        }

        this.client.publish({ destination: topic, body: packet });
    }

    activate() {
        if(this.client.active) {
            console.log("The client is active or connecting");
            return;
        }

        this.registerListeners(this.client);
        this.client.activate();
    }

    deactivate() {
        if(!this.client.active) {
            console.log("This client is already disconnected");
            return;
        }

        this.client.deactivate();
    }

    isConnected() {
        return this.client.connected;
    }
}
