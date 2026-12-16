import { getSceneManager } from "../../main";
import { getManager } from "../../network/network";
import { CLIENT_MOVE_TOPIC } from "../../network/topics";
import { getRoomScene } from "../../../shared/game/igloo/iglooHelper";

export class Room {
    constructor(roomName) {
        this.roomName = roomName;
        this.players = [];
        this.spawned = false;
        this.waiting = new Map();
    }

    isSpawned() {
        return this.spawned;
    }

    addWaiting(playerData) {
        this.waiting.set(playerData.username, playerData);
    }

    takeWaiting() {
        const waitingPlayers = [...this.waiting.values()];
        this.spawned = true;
        this.waiting.clear();

        return waitingPlayers;
    }

    getWaiting(username) {
        return this.waiting.get(username);
    }

    addClient(client) {
        this.players.push(client);
        getManager().subscribeToServer(CLIENT_MOVE_TOPIC);
    }

    addPlayer(player, x, y) {
        const scene = getSceneManager().get(getRoomScene(this.roomName));
        this.players.push(player);
        player.createPenguin(scene, x, y);
        player.setVisible(!scene.editing);
    }

    removeByUsername(username) {
        this.waiting.delete(username);

        const player = this.getPlayerByUsername(username);
        if(player == null) {
            return;
        }

        this.players = this.players.filter((other) => other !== player);
        player.deletePenguin();
    }

    setPlayersVisible(visible) {
        for(const player of this.players) {
            player.setVisible(visible);
        }
    }

    getPlayerByUsername(username) {
        return this.players.find((player) => player.username === username);
    }

    getRoomName() {
        return this.roomName;
    }
}
