import { Penguin } from "./penguin";
import { setMemberCheck } from "../../../shared/game/membership/membership.js";

const LOOK_DISTANCE = 50;

export class ClientPenguin extends Penguin {
    static client = null;

    constructor(username) {
        super(username);
        this.id = 1;
        this.session = null;
        this.currentRoom = null;
        this.movementLocked = false;
        this.coins = 0;
        this.epfMedals = 0;
        this.epfCareerMedals = 0;
        this.epfAgent = false;
        this.elitePuffleWhistle = false;
        this.age = 0;
        this.moderator = false;
        this.usernameVerified = true;
        this.stamps = [];
        this.inventory = [];
        this.serverName = "";
        this.safeChat = false;
        this.inventoryType = "all";
        // TODO: load these from the server
        this.buddyCount = 0;
        this.maxBuddies = 100;
        this.musicMuted = false;
        this.soundMuted = false;
    }

    getId() {
        return this.id;
    }

    getPose(x, y) {
        const vertical = getSide(y - this.getY(), "top", "bottom");
        const horizontal = getSide(x - this.getX(), "left", "right");
        if(vertical != null && horizontal != null) {
            return `${vertical}_${horizontal}`;
        }

        const straightPoses = { top: "up", bottom: "down" };

        return straightPoses[vertical] ?? horizontal ?? "unknown_pose";
    }

    onAnimationComplete() {
        if(!this.animation?.startsWith("penguin_throw_snowball")) {
            super.onAnimationComplete();
            return;
        }

        this.stopAnimation();

        const pointer = this.getPenguinContainer().scene.input.activePointer;
        const pose = this.getPose(pointer.worldX, pointer.worldY);
        this.setPose(pose === "unknown_pose" ? "down" : pose, false, true);
    }

    isLocalPlayer() {
        return true;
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

    isUsernameVerified() {
        return this.usernameVerified;
    }

    setUsernameVerified(usernameVerified) {
        this.usernameVerified = usernameVerified;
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

    getEpfMedals() {
        return this.epfMedals;
    }

    setEpfMedals(medals, careerMedals) {
        this.epfMedals = medals;
        this.epfCareerMedals = careerMedals;
    }

    getEpfCareerMedals() {
        return this.epfCareerMedals;
    }

    isEpfAgent() {
        return this.epfAgent;
    }

    setEpfAgent(agent) {
        this.epfAgent = agent;
    }

    hasElitePuffleWhistle() {
        return this.elitePuffleWhistle;
    }

    setElitePuffleWhistle(owned) {
        this.elitePuffleWhistle = owned;
    }

    getServerName() {
        return this.serverName;
    }

    setServerName(serverName) {
        this.serverName = serverName;
    }

    getBuddyCount() {
        return this.buddyCount;
    }

    setBuddyCount(buddyCount) {
        this.buddyCount = buddyCount;
    }

    getMaxBuddies() {
        return this.maxBuddies;
    }

    getCurrentRoom() {
        return this.currentRoom;
    }

    setCurrentRoom(newRoom) {
        this.currentRoom = newRoom;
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

    getToken() {
        return this.session?.getAccessToken() ?? null;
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
        if(ClientPenguin.client != null) {
            return;
        }

        ClientPenguin.client = new ClientPenguin(username);

        return ClientPenguin.client;
    }
}

setMemberCheck(() => ClientPenguin.getClient()?.isMember() ?? true);

function getSide(distance, before, after) {
    if(Math.abs(distance) <= LOOK_DISTANCE) {
        return null;
    }

    return distance < 0 ? before : after;
}
