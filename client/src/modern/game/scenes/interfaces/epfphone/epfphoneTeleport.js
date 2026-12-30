import Phaser from "phaser";
import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import * as rooms from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";

const TELEPORT_ROOMS = [
    ["Town", rooms.SCENE_ROOM_TOWN],
    ["Coffee Shop", rooms.SCENE_ROOM_COFFEE_SHOP],
    ["Dance Club", rooms.SCENE_ROOM_DANCE_CLUB],
    ["Dance Lounge", rooms.SCENE_ROOM_LOUNGE],
    ["Clothes Shop", rooms.SCENE_ROOM_CLOTHES_SHOP],
    ["Plaza", rooms.SCENE_ROOM_PLAZA],
    ["Pet Shop", rooms.SCENE_ROOM_PET_SHOP],
    ["Dojo", rooms.SCENE_ROOM_DOJO],
    ["Dojo Courtyard", rooms.SCENE_ROOM_DOJO_COURTYARD],
    ["Pizza Parlor", rooms.SCENE_ROOM_PIZZA_PARLOR],
    ["Ski Village", rooms.SCENE_ROOM_SKI_VILLAGE],
    ["Ski Lodge", rooms.SCENE_ROOM_SKI_LODGE],
    ["Lodge Attic", rooms.SCENE_ROOM_ATTIC],
    ["Mountain", rooms.SCENE_ROOM_SKI_HILL],
    ["Snow Forts", rooms.SCENE_ROOM_SNOW_FORTS],
    ["Ice Rink", rooms.SCENE_ROOM_ICE_RINK],
    ["Stadium", rooms.SCENE_ROOM_STADIUM],
    ["Boiler Room", rooms.SCENE_ROOM_BOILER_ROOM],
    ["Dock", rooms.SCENE_ROOM_DOCKS],
    ["Beach", rooms.SCENE_ROOM_BEACH],
    ["Lighthouse", rooms.SCENE_ROOM_LIGHT_HOUSE],
    ["Beacon", rooms.SCENE_ROOM_BEACON],
    ["Forest", rooms.SCENE_ROOM_FOREST],
    ["EPF Command Room", rooms.SCENE_ROOM_AGENT_LOBBY],
    ["Iceberg", rooms.SCENE_ROOM_ICE_BERG],
    ["Cove", rooms.SCENE_ROOM_COVE],
    ["Cave", rooms.SCENE_ROOM_CAVE],
    ["Mine", rooms.SCENE_ROOM_MINE],
    ["Mine Shack", rooms.SCENE_ROOM_MINE_SHACK],
    ["Hidden Lake", rooms.SCENE_ROOM_HIDDEN_LAKE],
    ["Mall", rooms.SCENE_ROOM_BERRY_MALL],
    ["Hotel Lobby", rooms.SCENE_ROOM_PUFFLE_HOTEL_LOBBY],
    ["Hotel Spa", rooms.SCENE_ROOM_PUFFLE_HOTEL_SPA],
    ["Hotel Rooftop", rooms.SCENE_ROOM_PUFFLE_HOTEL_ROOF],
    ["Puffle Park", rooms.SCENE_ROOM_PUFFLE_PARK],
    ["Gold Mine", rooms.SCENE_ROOM_CAVE_MINE]
];

const roomList = { x: 12.7, y: 102.8, width: 305.4, height: 458.6, rowHeight: 45.8 };
const scrollBar = { top: 121.8, bottom: 440.5, step: 12 };

export function createRoomList(scene) {
    const list = scene.epfphone_roomList;
    const hiddenRoom = scene.stadium ? rooms.SCENE_ROOM_ICE_RINK : rooms.SCENE_ROOM_STADIUM;
    const teleportRooms = TELEPORT_ROOMS.filter(([, room]) => room !== hiddenRoom && getSceneManager().get(room) != null);
    teleportRooms.sort((first, second) => first[0].toLowerCase().localeCompare(second[0].toLowerCase()));

    teleportRooms.forEach(([name, room], idx) => {
        addRoomRow(scene, list, name, room, idx);
    });

    scene.listScrollHeight = teleportRooms.length * roomList.rowHeight - roomList.height;

    const mask = scene.make.graphics({}, false);
    mask.fillStyle(0xffffff);
    mask.fillRect(roomList.x, roomList.y, roomList.width, roomList.height);
    list.enableFilters();
    list.filters.external.addMask(mask);
    scene.epfphone_listMask = mask;
}

function addRoomRow(scene, list, name, room, idx) {
    const top = roomList.y + idx * roomList.rowHeight;
    const highlight = scene.add.image(12, top + 2.2, "epfphonemenu", "phone/teleport/roomOver");
    highlight.setOrigin(0, 0);
    highlight.visible = false;

    const label = scene.add.text(roomList.x + 4.4, top + 4.4, name, {
        fontFamily: "cpRasterGothTwentyEightCnd",
        fontSize: "37px",
        color: "#7eecde"
    });

    const hit = scene.add.zone(roomList.x, top, roomList.width, roomList.rowHeight);
    hit.setOrigin(0, 0);
    hit.setInteractive({ useHandCursor: true });
    list.add([highlight, label, hit]);

    hit.on("pointerover", (pointer) => {
        highlight.visible = isInsideList(scene, pointer);
        highlight.setFrame("phone/teleport/roomOver");
    });

    hit.on("pointerout", () => {
        highlight.visible = false;
    });

    hit.on("pointerdown", (pointer) => {
        if(!isInsideList(scene, pointer)) {
            return;
        }

        highlight.setFrame("phone/teleport/roomDown");
        pressRoom(scene, name, room);
    });
}

function isInsideList(scene, pointer) {
    const point = scene.epfphone_phone.pointToContainer(pointer);

    return point.y >= roomList.y && point.y <= roomList.y + roomList.height;
}

export function syncListMasks(scene) {
    const phone = scene.epfphone_phone;
    const mask = scene.epfphone_listMask;
    if(mask == null) {
        return;
    }

    mask.setPosition(phone.x, phone.y);
    mask.setScale(phone.scaleX, phone.scaleY);
}

export function openTeleport(scene) {
    resetTeleport(scene);
    scene.epfphone_swirl.play("epfphone_swirl_play");
}

function resetTeleport(scene) {
    for(const part of scene.views["teleport"]) {
        part.visible = true;
    }

    for(const part of scene.views["countdown"]) {
        part.visible = false;
    }
}

function pressRoom(scene, name, room) {
    if(scene.teleporting) {
        return;
    }

    scene.teleporting = true;
    for(const part of scene.epfphone_listParts) {
        part.visible = false;
    }

    for(const part of scene.views["countdown"]) {
        part.visible = true;
    }

    scene.epfphone_destination.setText(name.toUpperCase());
    scene.teleportTimer = scene.time.delayedCall(1800, () => {
        teleportTo(scene, room);
    });
}

function teleportTo(scene, room) {
    if(ClientPenguin.getClient().getCurrentRoom() === room) {
        cancelTeleport(scene);
        return;
    }

    scene.teleporting = false;
    for(const part of [...scene.views["teleport"], ...scene.views["countdown"]]) {
        part.visible = false;
    }

    scene.epfphone_swirl.stop();
    onJoinRoomTrigger(room);
}

export function cancelTeleport(scene) {
    scene.teleporting = false;
    if(scene.teleportTimer) {
        scene.teleportTimer.remove();
        scene.teleportTimer = null;
    }

    if(scene.views["teleport"][0].visible) {
        resetTeleport(scene);
    }
}

export function startScrollDrag(scene, pointer) {
    scene.scrollDrag = { y: scene.epfphone_phone.pointToContainer(pointer).y, barY: scene.epfphone_scrollBar.y };
}

export function dragScrollBar(scene, pointer) {
    if(scene.scrollDrag == null) {
        return;
    }

    const pos = scene.epfphone_phone.pointToContainer(pointer);
    moveScrollBar(scene, scene.scrollDrag.barY + pos.y - scene.scrollDrag.y);
}

export function stopScrollDrag(scene) {
    scene.scrollDrag = null;
}

export function stepScrollBar(scene, direction) {
    moveScrollBar(scene, scene.epfphone_scrollBar.y + direction * scrollBar.step);
}

function moveScrollBar(scene, y) {
    const bar = scene.epfphone_scrollBar;
    bar.y = Phaser.Math.Clamp(y, scrollBar.top, scrollBar.bottom);
    if(scene.listScrollHeight <= 0) {
        return;
    }

    const pct = (bar.y - scrollBar.top) / (scrollBar.bottom - scrollBar.top);
    scene.epfphone_roomList.y = -scene.listScrollHeight * pct;
}
