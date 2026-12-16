export class PacketRegistry {
    constructor() {
        this.packets = new Map();
    }

    addPacket(name, callback) {
        if(this.packets.has(name)) {
            console.log(`Packet ${name} already exist cannot re-add it`);
            return;
        }

        this.packets.set(name, callback);
    }

    getPacket(name) {
        return this.packets.get(name);
    }

    getAllPackets() {
        return this.packets;
    }
}
