import { registerAllNetworkListeners } from "./connection/connectionListeners";
import packetRegistry from "./packets/packetRegistry";
import { createPacket } from "./packets/packetUtil";
import { registerPackets } from "./packets/registerPackets";

export class NetworkManager {
    subscribedListeners = new Map();

    constructor(client) {
        this.client = client;
    }

    getClient() {
        return this.client;
    }

    // topic has to exist on the server
    subscribe(topic) {
        if(this.subscribedListeners.has(topic)) {
            console.log(`Client is already subscribed to ${topic}`);
            return;
        }

        const packetCallback = packetRegistry.getPacket(topic);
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
        packetRegistry.addPacket(topic, packetCallback);
        this.subscribe(topic);
    }

    unsubscribe(topic) {
        const subscription = this.subscribedListeners.get(topic);
        if(subscription == null) {
            console.log(`Client is not subscribed to ${topic}`);
            return;
        }

        subscription.unsubscribe();
        this.subscribedListeners.delete(topic);
        console.log(`Unsubscribed from ${topic}`);
    }

    // TODO: topic constants for every packet so we stop typing them out
    send(topic, data) {
        if(!this.isConnected()) {
            console.log("Client isnt connected unable to send packet");
            return;
        }

        const packet = createPacket(topic, data);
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

        registerAllNetworkListeners(this.client);

        if(packetRegistry.getAllPackets().size === 0) {
            registerPackets();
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
