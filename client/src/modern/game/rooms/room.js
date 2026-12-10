import { getSceneManager } from "../../main";
import { getManager } from "../../network/network";
import { CLIENT_ADD_PLAYER, CLIENT_MOVE_TOPIC } from "../../network/topics";
import { getRoomScene } from "../../../shared/game/igloo/iglooHelper";

export class Room {
    constructor(room) {
        this.room = room;
        this.scene = null;
        this.sceneManager = getSceneManager();
        this.players = [];
        this.spawned = false;
        this.waiting = new Map();
    }

    isSpawned() {
        return this.spawned;
    }

    addWaiting(data) {
        this.waiting.set(data.username, data);
    }

    takeWaiting() {
        const ret = [...this.waiting.values()];
        this.spawned = true;
        this.waiting.clear();

        return ret;
    }

    getWaiting(username) {
        return this.waiting.get(username);
    }

    removeByUsername(username) {
        this.waiting.delete(username);

        const player = this.getPlayerByUsername(username);
        if(player != null) {
            this.removePlayer(player);
        }
    }

    addPlayer(player, x, y, client, scene) {
        if(this.players.includes(player) || this.getPlayerByUsername(player.username) != null) {
            console.log("This player already exist in this room");
            return;
        }

        console.log(`adding player too ${scene}`)

        this.players.push(player);

        const manager = getManager();
        if(client) {
            manager.subscribe(CLIENT_MOVE_TOPIC);
            manager.subscribe(CLIENT_ADD_PLAYER);
            manager.subscribe(CLIENT_MOVE_TOPIC);
            return;
        }

        const a = this.sceneManager.get(getRoomScene(scene));
        player.createPenguin(a, x, y);
        player.setVisible(!a.editing);
        console.log(`created player ${player}`)
        player.setX(x);
        player.setY(y);
    }

    setPlayersVisible(visible) {
        for(const player of this.players) {
            player.setVisible(visible);
        }
    }

    removePlayer(player) {
        if(!this.players.includes(player)) {
            console.log(`doesnt include`)
            console.log(player)
            console.log(this.players)
            return;
        }

        const playerIndex = this.players.indexOf(player);
        this.players.splice(playerIndex, 1);
        player.deletePenguin();
    }

    getPlayerByUsername(username) {
        const filter = this.players.filter(player => player.username === username);
        if(filter.length === 0) {
            return;
        }

        return filter[0];
    }

    getRoomName() {
        return this.room;
    }
}