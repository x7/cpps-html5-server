import { ClientPenguin } from "../penguin/clientPenguin";
import { getSceneManager } from "../../main";
import { SCENE_ROOM_BACKYARD, SCENE_ROOM_IGLOO } from "../../../shared/game/igloo/iglooHelper";
import { SCENE_INTERFACE_FIRST_DIG } from "../scenes/sceneNames";
import { sendPufflePacket } from "../../network/packets/puffle/pufflePacket";
import { getCareIconFrame, getMyWalkingPuffle, getRoomPlayer, TREASURE_CLOTHING, TREASURE_COINS, TREASURE_FOOD, TREASURE_FURNITURE } from "./puffleHelper";
import { showTreasureNotice } from "../scenes/interfaces/puffle/treasureNoticeHelper";

const TRICKS = { 1: "nuzzle", 2: "speak", 3: "jumpForward", 4: "standOnHead", 5: "roll", 6: "jumpSpin" };
const TRICK_EMOTE_OFFSET = 33;
const TRICK_POSE = "bottom_right";

const ICONS = {
    [TREASURE_FURNITURE]: { prefix: "furniture_icons_large_", path: "assets/furniture/icons_large" },
    [TREASURE_CLOTHING]: { prefix: "icons_", path: "assets/clothing/icons" }
};
const CARE_ICONS = { key: "careicons", path: "assets/puffles/careicons", scale: 0.5, origin: 0, shift: [-2, 2] };

const HUNT_DELAY = 60000;
const SEARCH_EMOTE_CHANCE = 25;
const treasureHunt = { lastDig: Date.now(), listeners: [] };

export function getTrickName(trickId) {
    return TRICKS[trickId];
}

export function handlePuffleTrick(packet) {
    const penguin = getRoomPlayer(packet.owner);
    const trick = TRICKS[packet.trick];
    if(penguin == null || trick == null || !penguin.walkingPuffle.isShown()) {
        return;
    }

    penguin.setPose(TRICK_POSE, false, true);
    penguin.showEmoteFrame("interface", `interface_emoji_happy_face00${TRICK_EMOTE_OFFSET + packet.trick}.png`);

    const local = penguin.isLocalPlayer();
    if(local) {
        penguin.movementLocked = true;
    }

    penguin.walkingPuffle.playTrick(trick, () => {
        if(local) {
            penguin.movementLocked = false;
        }
    });
}

export function handlePuffleDig(packet) {
    const penguin = getRoomPlayer(packet.owner);
    if(!packet.found || penguin == null) {
        return;
    }

    const local = penguin.isLocalPlayer();
    if(local && packet.treasure === TREASURE_COINS) {
        notifyDig(false);
    }

    const finish = () => {
        if(!local) {
            return;
        }

        notifyDig(true);
        if(packet.first) {
            getSceneManager().launch(SCENE_INTERFACE_FIRST_DIG);
        }
    };

    const notice = () => {
        if(local) {
            showTreasureNotice(packet);
        }
    };

    if(!penguin.walkingPuffle.isShown()) {
        notice();
        finish();
        return;
    }

    const dig = {
        treasure: getTreasureClip(packet),
        icon: getTreasureIcon(packet),
        coins: packet.treasure === TREASURE_COINS ? packet.quantity : null,
        onNearlyDone: notice
    };
    penguin.walkingPuffle.playDig(dig, finish);
}

function getTreasureClip(packet) {
    if(packet.treasure === TREASURE_COINS) {
        return "coins";
    }

    if(packet.treasure === TREASURE_FURNITURE || (packet.treasure === TREASURE_CLOTHING && packet.member)) {
        return "treasure";
    }

    return "box";
}

function getTreasureIcon(packet) {
    if(packet.treasure === TREASURE_FOOD) {
        return {
            ...CARE_ICONS,
            url: `${CARE_ICONS.path}/careicons.json`,
            frame: getCareIconFrame(packet.asset)
        };
    }

    const icon = ICONS[packet.treasure];
    if(icon == null) {
        return null;
    }

    return {
        key: `${icon.prefix}${packet.item}`,
        url: `${icon.path}/${packet.item}.json`,
        path: icon.path,
        frame: `icons/${packet.item}`,
        scale: 1,
        origin: 0.5,
        shift: [0, 0]
    };
}

export function onDigStateChange(listener) {
    treasureHunt.listeners.push(listener);
}

export function offDigStateChange(listener) {
    treasureHunt.listeners = treasureHunt.listeners.filter((other) => other !== listener);
}

function notifyDig(enabled) {
    for(const listener of treasureHunt.listeners) {
        listener(enabled);
    }
}

export function onPlayerMoveDone(penguin) {
    if(!canHunt(penguin)) {
        return;
    }

    if(Date.now() >= treasureHunt.lastDig + HUNT_DELAY) {
        treasureHunt.lastDig = Date.now();
        sendPufflePacket("dig", { command: false });
        return;
    }

    // TODO: skip when the puffle stands in water once rooms have environment hit areas
    if(Math.ceil(Math.random() * 100) <= SEARCH_EMOTE_CHANCE) {
        penguin.walkingPuffle.showEmote("digSearch");
    }
}

function canHunt(penguin) {
    const sceneManager = getSceneManager();
    if(!penguin.isLocalPlayer() || getMyWalkingPuffle() == null || !penguin.walkingPuffle.isShown()) {
        return false;
    }

    return !sceneManager.isActive(SCENE_ROOM_IGLOO) && !sceneManager.isActive(SCENE_ROOM_BACKYARD);
}

export function getMyPenguin() {
    return getRoomPlayer(ClientPenguin.getClient().getUsername());
}
