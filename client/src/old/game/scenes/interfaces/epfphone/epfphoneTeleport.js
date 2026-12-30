import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import * as rooms from '../../sceneNames.js';
import { onJoinRoomTrigger } from '../../world/triggers/joinRoomTrigger.js';
import { setViewVisible } from './epfphoneHelper.js';
import { addScrollList, resetScroll, setScrollHeight } from './epfphoneScroll.js';

const TELEPORT_ROOMS = [
    ["Town", rooms.SCENE_ROOM_TOWN],
    ["Coffee Shop", rooms.SCENE_ROOM_COFFEE_SHOP],
    ["Book Room", rooms.SCENE_ROOM_BOOK_ROOM],
    ["Night Club", rooms.SCENE_ROOM_DANCE_CLUB],
    ["Lounge", rooms.SCENE_ROOM_LOUNGE],
    ["Gift Shop", rooms.SCENE_ROOM_GIFT_SHOP],
    ["Plaza", rooms.SCENE_ROOM_PLAZA],
    ["Pet Shop", rooms.SCENE_ROOM_PET_SHOP],
    ["Dojo", rooms.SCENE_ROOM_DOJO],
    ["Dojo Courtyard", rooms.SCENE_ROOM_DOJO_COURTYARD],
    ["Pizza Parlor", rooms.SCENE_ROOM_PIZZA_PARLOR],
    ["Stage", rooms.SCENE_ROOM_STAGE],
    ["Ski Village", rooms.SCENE_ROOM_SKI_VILLAGE],
    ["Ski Lodge", rooms.SCENE_ROOM_SKI_LODGE],
    ["Lodge Attic", rooms.SCENE_ROOM_ATTIC],
    ["Ski Hill", rooms.SCENE_ROOM_SKI_HILL],
    ["Snow Forts", rooms.SCENE_ROOM_SNOW_FORTS],
    ["Ice Rink", rooms.SCENE_ROOM_ICE_RINK],
    ["Stadium", rooms.SCENE_ROOM_STADIUM],
    ["Boiler Room", rooms.SCENE_ROOM_BOILER_ROOM],
    ["Dock", rooms.SCENE_ROOM_DOCKS],
    ["Beach", rooms.SCENE_ROOM_BEACH],
    ["Lighthouse", rooms.SCENE_ROOM_LIGHT_HOUSE],
    ["Beacon", rooms.SCENE_ROOM_BEACON],
    ["Forest", rooms.SCENE_ROOM_FOREST],
    ["EPF Command Room", rooms.SCENE_ROOM_EPF_COMMAND_ROOM],
    ["Iceberg", rooms.SCENE_ROOM_ICE_BERG],
    ["Cove", rooms.SCENE_ROOM_COVE],
    ["Underground Pool", rooms.SCENE_ROOM_CAVE],
    ["Mine", rooms.SCENE_ROOM_MINE],
    ["Mine Shack", rooms.SCENE_ROOM_MINE_SHACK],
    ["Hidden Lake", rooms.SCENE_ROOM_HIDDEN_LAKE]
];

const roomList = { x: 12.7, y: 102.8, width: 307, height: 357, rowHeight: 48.5 };

export function createRoomList(scene) {
    const list = scene.epfphone_roomList;
    const hiddenRoom = scene.stadium ? rooms.SCENE_ROOM_ICE_RINK : rooms.SCENE_ROOM_STADIUM;
    const named = TELEPORT_ROOMS.filter(([, room]) => room !== hiddenRoom && scene.sceneManager.get(room) != null).map(([name, room]) => ({ name, room }));
    named.sort((first, second) => first.name.localeCompare(second.name));

    named.forEach((entry, idx) => {
        addRoomRow(scene, list, entry, roomList.y + idx * roomList.rowHeight);
    });

    scene.teleportScroll = addScrollList(scene, {
        content: list,
        area: roomList,
        bar: scene.epfphone_teleportBar,
        up: scene.epfphone_teleportUp,
        down: scene.epfphone_teleportDown,
        track: scene.epfphone_teleportTrack,
        step: 12.6
    });
    setScrollHeight(scene.teleportScroll, named.length * roomList.rowHeight);
}

function addRoomRow(scene, list, entry, top) {
    const label = scene.add.text(roomList.x + 4.4, top + 4.4, entry.name, {
        fontFamily: "cpRasterGothTwentyEightCnd",
        fontSize: "39px",
        color: "#00d8f7"
    });

    const highlight = scene.add.image(12, top - 0.8, "epfphone", "phone/teleport/roomOver");
    highlight.setOrigin(0, 0);
    highlight.visible = false;

    const hit = scene.add.zone(roomList.x, top, roomList.width, roomList.rowHeight);
    hit.setOrigin(0, 0);
    hit.setInteractive({ useHandCursor: true });
    list.add([label, highlight, hit]);

    hit.on("pointerover", (pointer) => {
        highlight.setFrame("phone/teleport/roomOver");
        highlight.visible = isInsideList(scene, pointer);
    });

    hit.on("pointerout", () => {
        highlight.visible = false;
    });

    hit.on("pointerdown", (pointer) => {
        if(!isInsideList(scene, pointer)) {
            return;
        }

        highlight.setFrame("phone/teleport/roomDown");
        pressRoom(scene, entry);
    });
}

function isInsideList(scene, pointer) {
    const pos = scene.epfphone_phone.pointToContainer(pointer);

    return pos.y >= roomList.y && pos.y <= roomList.y + roomList.height;
}

export function openTeleport(scene) {
    resetScroll(scene.teleportScroll);
    resetTeleport(scene);
    scene.epfphone_swirl.play("epfphone_swirl_play");
}

export function closeTeleport(scene) {
    cancelTeleport(scene);
    scene.epfphone_swirl.stop();
    scene.epfphone_swirl.setFrame("phone/teleport/swirl/1");
}

function resetTeleport(scene) {
    setViewVisible(scene, "teleportList", true);
    setViewVisible(scene, "countdown", false);
    scene.teleportScroll.bar.visible = scene.teleportScroll.scrollHeight > 0;
}

function pressRoom(scene, entry) {
    if(scene.teleporting) {
        return;
    }

    scene.teleporting = true;
    setViewVisible(scene, "teleportList", false);
    setViewVisible(scene, "countdown", true);

    scene.epfphone_destination.setText(entry.name.toUpperCase());
    scene.teleportTimer = scene.time.delayedCall(1800, () => {
        teleportTo(scene, entry.room);
    });
}

function teleportTo(scene, room) {
    scene.teleportTimer = null;
    if(ClientPenguin.getClient().getCurrentRoom() === room) {
        cancelTeleport(scene);
        return;
    }

    scene.teleporting = false;
    closeTeleport(scene);
    setViewVisible(scene, "teleport", false);
    onJoinRoomTrigger(scene, room);
}

export function cancelTeleport(scene) {
    scene.teleporting = false;
    if(scene.teleportTimer) {
        scene.teleportTimer.remove();
        scene.teleportTimer = null;
    }

    resetTeleport(scene);
}
