export class NetworkManager {
    subscribedListeners = new Map();

    serverTopics = [];

    constructor(client, { address, clientTopic, packetRegistry, registerPackets, registerListeners, createPacket }) {
        this.client = client;
        this.address = address;
        this.clientTopic = clientTopic;
        this.packetRegistry = packetRegistry;
        this.registerPackets = registerPackets;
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

    joinServer(serverId) {
        this.serverTopics.forEach((topic) => this.unsubscribe(topic));
        this.serverTopics = [];
        this.serverId = serverId;
    }

    // only the players on our server get these packets
    subscribeToServer(packetName) {
        const topic = `${this.clientTopic}/${this.serverId}/${packetName}`;
        if(this.packetRegistry.getPacket(topic) == null) {
            this.packetRegistry.addPacket(topic, this.packetRegistry.getPacket(packetName));
        }

        this.subscribe(topic);
        this.serverTopics.push(topic);
    }

    unsubscribe(topic) {
        this.subscribedListeners.get(topic)?.unsubscribe();
        this.subscribedListeners.delete(topic);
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

        if(this.packetRegistry.getAllPackets().size === 0) {
            this.registerPackets();
        }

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
