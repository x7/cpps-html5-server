import { Penguin } from "./penguin.js";
import { setMemberCheck } from "../../../shared/game/membership/membership.js";
import { sendPlayAnimationPacket, sendSitPacket } from "../../network/packets/penguin/playAnimationPacket.js";

export class ClientPenguin extends Penguin {
    static client = null;

    constructor(username) {
        super(username);
        this.coins = 0;
        this.age = 0;
        this.moderator = false;
        this.serverName = "";
        this.safeChat = false;
        this.musicMuted = false;
        this.id = null;
        this.session = null;
        this.currentRoom = null;
        this.inventory = [];
        this.careItems = {};
        this.stamps = [];
        this.buddies = [];
        this.epfAgent = false;
        this.epfMedals = 0;
        this.epfCareerMedals = 0;
        this.fieldOp = null;
        this.onFieldOpSpot = false;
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

    isModerator() {
        return this.moderator === true;
    }

    setModerator(moderator) {
        this.moderator = moderator;
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getToken() {
        return this.session?.getAccessToken() ?? null;
    }

    getSession() {
        return this.session;
    }

    setSession(session) {
        this.session = session;
    }

    getInventory() {
        return this.inventory;
    }

    setInventory(inventory) {
        this.inventory = inventory;
    }

    ownsItem(itemId) {
        return this.inventory.some((item) => Number(item.id) === itemId);
    }

    getCareItems() {
        return this.careItems;
    }

    setCareItems(items) {
        this.careItems = items ?? {};
    }

    getCareItemCount(rootId) {
        return this.careItems[rootId] ?? 0;
    }

    useCareItem(rootId) {
        this.careItems[rootId] = this.getCareItemCount(rootId) - 1;
    }

    getStamps() {
        return this.stamps;
    }

    setStamps(stamps) {
        this.stamps = stamps;
    }

    addStamp(stampId) {
        if(this.stamps.includes(stampId)) {
            return false;
        }

        this.stamps.push(stampId);

        return true;
    }

    isEpfAgent() {
        return this.epfAgent;
    }

    setEpfAgent(agent) {
        this.epfAgent = agent;
    }

    getEpfMedals() {
        return this.epfMedals;
    }

    getEpfCareerMedals() {
        return this.epfCareerMedals;
    }

    setEpfMedals(medals, careerMedals) {
        this.epfMedals = medals ?? 0;
        this.epfCareerMedals = careerMedals ?? 0;
    }

    getFieldOp() {
        return this.fieldOp;
    }

    setFieldOp(fieldOp) {
        this.fieldOp = fieldOp;
    }

    isOnFieldOpSpot() {
        return this.onFieldOpSpot;
    }

    setOnFieldOpSpot(onSpot) {
        this.onFieldOpSpot = onSpot;
    }

    getBuddies() {
        return this.buddies;
    }

    setBuddies(buddies) {
        this.buddies = buddies;
    }

    getBuddy(username) {
        const name = username.toLowerCase();

        return this.buddies.find((buddy) => buddy.username.toLowerCase() === name);
    }

    isBuddy(username) {
        return this.getBuddy(username) != null;
    }

    addBuddy(buddy) {
        this.removeBuddy(buddy.username);
        this.buddies.push(buddy);
    }

    removeBuddy(username) {
        const name = username.toLowerCase();
        this.buddies = this.buddies.filter((buddy) => buddy.username.toLowerCase() !== name);
    }

    setBuddyOnline(username, online) {
        const buddy = this.getBuddy(username);
        if(buddy) {
            buddy.online = online;
        }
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

    isSafeChat() {
        return this.safeChat;
    }

    setSafeChat(safeChat) {
        this.safeChat = safeChat;
    }

    static getClient() {
        return ClientPenguin.client;
    }

    static createClient(username) {
        ClientPenguin.client = new ClientPenguin(username);

        return ClientPenguin.client;
    }
}

setMemberCheck(() => ClientPenguin.getClient()?.isMember() ?? true);
