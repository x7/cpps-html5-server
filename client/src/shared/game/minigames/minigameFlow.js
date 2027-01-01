import { TABLE_GAMES, getCardGame, getMinigame } from "./minigames.js";
import { resetGameStamps } from "./gameStamps.js";
import { sendCheckpoint, startTracking, stopTracking } from "./gameTracker.js";

export function createMinigameFlow(deps) {
    let lastRoom = null;
    let ending = null;
    let onProgress = null;

    function start(scene) {
        lastRoom = deps.getCurrentRoom();
        deps.setCurrentRoom(null);
        resetGameStamps();
        deps.sendJoinGame(getMinigame(scene.sys.settings.key).room);
        startTracking(scene, deps.sendCheckpoint);
    }

    function end(scene, score, exitRoom = null, exitSpot = []) {
        if(ending != null) {
            return;
        }

        const back = exitRoom ?? lastRoom;
        lastRoom = null;
        ending = { scene: scene, onClose: (room) => returnToRoom(scene, room ?? back, room == null ? exitSpot : []) };
        scene.scene.pause();
        sendCheckpoint();
        stopTracking();
        deps.sendGameOver(Math.max(0, Math.floor(score || 0)));
    }

    function leave(scene, exitRoom = null) {
        const back = exitRoom ?? lastRoom;
        lastRoom = null;
        returnToRoom(scene, back);
    }

    function loadProgress(scene) {
        return new Promise((resolve) => {
            onProgress = resolve;
            deps.sendGetGameSave(getMinigame(scene.sys.settings.key).room);
        });
    }

    function receiveProgress(packet) {
        onProgress?.(packet.progress);
        onProgress = null;
    }

    function saveProgress(scene, progress) {
        sendCheckpoint();
        deps.sendSaveGame(getMinigame(scene.sys.settings.key).room, progress);
    }

    function returnToRoom(scene, room, spot = []) {
        scene.closeGame();
        goToRoom(room, spot);
    }

    function goToRoom(room, spot = []) {
        if(room != null) {
            deps.joinRoom(room, ...spot);
        }
    }

    function showAfterTable(packet) {
        const key = TABLE_GAMES.find((tableKey) => deps.isActive(tableKey));
        const show = () => deps.showEndScreen(packet, getMinigame(key ?? TABLE_GAMES[0]), goToRoom);
        if(key == null) {
            show();
            return;
        }

        deps.getScene(key).events.once("shutdown", show);
    }

    function receive(packet) {
        deps.setCoins(packet.coins);
        if(packet.table) {
            showAfterTable(packet);
            return;
        }

        const current = ending;
        ending = null;
        if(current == null) {
            return;
        }

        const minigame = getMinigame(current.scene.sys.settings.key);
        if(deps.endsInGame) {
            deps.showEndScreen(packet, minigame, current.onClose);
            return;
        }

        deps.afterRoomJoin(() => deps.showEndScreen(packet, minigame, goToRoom));
        current.onClose(null);
    }

    function receiveCardStamps(packet) {
        deps.afterRoomJoin(() => deps.showEndScreen(packet, getCardGame(packet.stampGroup), goToRoom));
    }

    return {
        start: start,
        end: end,
        leave: leave,
        receive: receive,
        receiveCardStamps: receiveCardStamps,
        loadProgress: loadProgress,
        receiveProgress: receiveProgress,
        saveProgress: saveProgress
    };
}
