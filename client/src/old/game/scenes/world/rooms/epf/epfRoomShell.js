import { playSound, stopSound } from '../../../../../../shared/game/scenes/games/movie/movieGameHelper.js';
import { getDisplayName } from '../../../../../../shared/game/penguin/displayNames.js';
import { sendGetPhonePacket } from '../../../../../network/packets/world/epfPacket.js';
import { ClientPenguin } from '../../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../../penguin/penguin.js';
import epfRooms from '../../../../gamedata/world/epfRooms.json';
import { closeHint, showHint } from '../../../hintHelper.js';
import { SCENE_CLOSEUP_EPF_WELCOME, SCENE_CLOSEUP_FIELD_OPS, SCENE_INTERFACE_PSA_MISSIONS } from '../../../sceneNames.js';
import { showFeatureNotAdded } from '../../../error/errorHelper.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { listenInRoom } from './epfRoomHelper.js';
import { refreshEpfPhoneIcon } from '../../../interfaces/epfphone/epfphoneHelper.js';

export function createRoomShell(scene) {
    const engine = createEngine(scene);
    const shell = createShell(scene);
    const roomInterface = createInterface(scene);

    return {
        getCurrentEngine: () => engine,
        getCurrentShell: () => shell,
        getCurrentInterface: () => roomInterface,
        loopRoomSound: (name) => playSound(scene, name, { loop: true }),
        stopRoomSound: (name) => scene.sound.getAll(scene.assetKey + name).forEach(stopSound)
    };
}

function createEngine(scene) {
    const client = ClientPenguin.getClient();
    const playerClip = {
        get _x() {
            return client.getX() / 2;
        },
        get _y() {
            return client.getY() / 2;
        }
    };

    return {
        get player_x() {
            return playerClip._x;
        },
        get player_y() {
            return playerClip._y;
        },
        getPlayerMovieClip: () => playerClip,
        sendPlayerMove: (x, y) => scene.roomMouseMovement.movePlayer(x * 2, y * 2),
        sendJoinRoom: (room, x, y) => onJoinRoomTrigger(scene, epfRooms[room], x * 2, y * 2),
        sendJoinGame: (game) => onGameTrigger(scene, game)
    };
}

function createShell(scene) {
    const client = ClientPenguin.getClient();
    const epfService = createEpfService(scene);

    return {
        ROOM_INITIATED: "room-initiated",
        PLAYER_MOVE_DONE: "player-arrived",
        REMOVE_PLAYER: "player-removed",
        ROOM_DESTROYED: "shutdown",
        EN_ABBR: "EN",
        addListener: (name, listener) => listenInRoom(scene, name, listener),
        getLocalizedFrame: () => 1,
        getLanguageAbbreviation: () => "EN",
        getMyPlayerId: () => client.getUsername(),
        getMyPlayerNickname: () => getDisplayName(client.getUsername()),
        getMyPlayerHex: () => `0x${getColorTint(client.getColor()).toString(16).padStart(6, "0").toUpperCase()}`,
        getPlayerList: () => [client, ...scene.players.values()].map((player) => ({ player_id: player.getUsername() })),
        getPlayerObjectById: (username) => {
            const player = scene.players.get(username) ?? client;

            return { x: player.getX() / 2, y: player.getY() / 2 };
        },
        getEPFService: () => epfService,
        isEPFAgent: () => client.isEpfAgent(),
        sendEPFPhoneRequest: () => {
            client.setEpfAgent(true);
            sendGetPhonePacket();
            refreshEpfPhoneIcon();
        }
    };
}

function createEpfService(scene) {
    const listeners = [];
    const tellStatus = () => {
        const { status } = ClientPenguin.getClient().getFieldOp();
        listeners.forEach(([listener, owner]) => listener.call(owner, status));
    };
    listenInRoom(scene, "field-op-changed", tellStatus);
    listenInRoom(scene, "room-uncovered", tellStatus);

    return {
        fieldOpStatusReceived: { add: (listener, owner) => listeners.push([listener, owner]) },
        getFieldOpStatus: tellStatus,
        setAgentStatus: () => {}
    };
}

function createInterface(scene) {
    return {
        showHint: (clip, key) => showHint(scene, key, clip.x * 2, clip.y * 2),
        closeHint: () => closeHint(scene),
        showContent: (name) => showContent(scene, name)
    };
}

function showContent(scene, name) {
    if(name === "epfinitiated") {
        scene.events.once("sceneReady", () => scene.sceneManager.launch(SCENE_CLOSEUP_EPF_WELCOME));
        return;
    }

    if(name === "field_ops") {
        scene.sceneManager.launch(SCENE_CLOSEUP_FIELD_OPS);
        return;
    }

    if(name === "missions") {
        scene.sceneManager.launch(SCENE_INTERFACE_PSA_MISSIONS);
        return;
    }

    showFeatureNotAdded();
}
