import { Penguin } from "./penguin.js";
import { sendPlayAnimationPacket, sendSitPacket } from "../../network/packets/penguin/playAnimationPacket.js";

export class ClientPenguin extends Penguin {
    static client = null;

    constructor(username) {
        super(username);
        this.coins = 0;
        this.age = 0;
        this.serverName = "";
        this.musicMuted = false;
        this.id = null;
        this.token = null;
        this.currentRoom = null;
        this.inventory = [];
    }

    isLocalPlayer() {
        return true;
    }

    playAction(name) {
        super.playAction(name);
        sendPlayAnimationPacket(name);
    }

    sitDown(pose) {
        super.sitDown(pose);
        sendSitPacket(pose);
    }

    onActionComplete() {
        if(!this.isThrowing()) {
            super.onActionComplete();
            return;
        }

        const pointer = this.getPenguinContainer().scene.input.activePointer;
        this.setPose(this.getPoseToPointer(pointer));
    }

    getCoins() {
        return this.coins;
    }

    setCoins(coins) {
        this.coins = coins;
    }

    getAge() {
        return this.age;
    }

    setAge(age) {
        this.age = age;
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getToken() {
        return this.token;
    }

    setToken(token) {
        this.token = token;
    }

    getInventory() {
        return this.inventory;
    }

    setInventory(inventory) {
        this.inventory = inventory;
    }

    getCurrentRoom() {
        return this.currentRoom;
    }

    setCurrentRoom(room) {
        this.currentRoom = room;
    }

    getServerName() {
        return this.serverName;
    }

    setServerName(name) {
        this.serverName = name;
    }

    static getClient() {
        return ClientPenguin.client;
    }

    static createClient(username) {
        ClientPenguin.client = new ClientPenguin(username);

        return ClientPenguin.client;
    }
}
