import { Penguin } from "./penguin";

/*
    This is the local penguin class
*/
export class ClientPenguin extends Penguin {
    constructor(username, connection) {
        super(username, connection);

        if(this.client != null) {
            return; // client already created
        }

        this.client = this;
        this.currentRoom = null;

        // JWT Token
        this.token = null;
        this.refreshToken = null;
        this.tokenExpire = null;
        this.coins = 0;

        this.age = 0;
        this.stamps = [];
        this.serverName = "";
        this.inventoryType = "all";
        // TODO: load these from the server
        this.buddyCount = 0;
        this.maxBuddies = 100;
        this.musicMuted = false;
        this.soundMuted = false;
        this.epfMedals = 0;
        this.epfCareerMedals = 0;
    }

    getPose(mouseX, mouseY) {
        const sideLookThresholdX = 50;
        const sideLookThresholdY = 50;

        if(mouseY > (this.getY() + sideLookThresholdY)) {
            if(mouseX > (this.getX() + sideLookThresholdX)) {
                return "bottom_right";
            }

            if(mouseX < (this.getX() - sideLookThresholdX)) {
                return "bottom_left";
            }

            return "down";
        }

        if(mouseY < (this.getY() - sideLookThresholdY)) {
            if(mouseX > (this.getX() + sideLookThresholdX)) {
                return "top_right";
            }

            if(mouseX < (this.getX() - sideLookThresholdX)) {
                return "top_left";
            }

            return "up";
        }

        if(mouseX < (this.getX() - sideLookThresholdX) && mouseY < (this.getY() + sideLookThresholdY) && mouseY > (this.getY() - sideLookThresholdY)) {
            return "left";
        }

        if(mouseX > (this.getX() + sideLookThresholdX) && mouseY < (this.getY() + sideLookThresholdY) && mouseY > (this.getY() - sideLookThresholdY)) {
            return "right";
        }

        return "unknown_pose";
    }

    onAnimationComplete() {
        const animation = this.getCurrentAnimation();
        if(animation == null || !animation.startsWith("penguin_throw_snowball")) {
            super.onAnimationComplete();
            return;
        }

        this.stopAnimation();

        const pointer = this.getPenguinContainer().scene.input.activePointer;
        const pose = this.getPose(pointer.worldX, pointer.worldY);
        if(pose == "unknown_pose") {
            this.setPose("down", false, true);
            return;
        }

        this.setPose(pose, false, true);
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

    getEpfCareerMedals() {
        return this.epfCareerMedals;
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

    setToken(token) {
        this.token = token;
    }

    getToken() {
        return this.token;
    }

    setRefreshToken(refreshToken) {
        this.refreshToken = refreshToken;
    }

    getRefreshToken() {
        return this.refreshToken;
    }

    setTokenExpireDate(expireDate) {
        this.tokenExpire = expireDate;
    }

    getTokenExpireDate() {
        return this.tokenExpire;
    }

    static getClient() {
        return this.client;
    }

    static createClient(username, connection) {
        if(this.client != null) {
            return;
        }

        this.client = new ClientPenguin(username, connection);
        return this.client;
    }
}