import { getIglooRoom } from "../../../shared/game/igloo/iglooHelper.js";
import { getSceneManager } from "../../main";
import { sendGetInventoryPacket } from "../../network/packets/penguin/inventoryPacket";
import { sendIntroQuestsPacket } from "../../network/packets/quests/introQuestsPacket.js";
import { isJoiningRoom, sendJoinRoomPacket } from "../../network/packets/world/joinRoomPacket";
import eventEmitter from "../../util/eventEmitter";
import introData from "../gamedata/interfaces/introQuests.json";
import { ClientPenguin } from "../penguin/clientPenguin";
import { openEditor } from "../scenes/interfaces/igloo/iglooEditorHelper";
import { playLegendAnimation } from "../scenes/interfaces/questlog/questEnding.js";
import { playFoundEffect, showDoorArrow } from "../scenes/interfaces/questlog/questHud.js";
import {
    SCENE_CATALOG_ADOPT,
    SCENE_CATALOG_GIFT_SHOP,
    SCENE_IGLOO_EDITOR,
    SCENE_INTERFACE,
    SCENE_INTERFACE_INTRO_GUIDE,
    SCENE_INTERFACE_QUEST_LOG,
    SCENE_ROOM_CLOTHES_SHOP,
    SCENE_ROOM_PET_SHOP,
    SCENE_ROOM_PLAZA,
    SCENE_ROOM_TOWN
} from "../scenes/sceneNames";

const AVAILABLE = 1;
const COMPLETE = 2;
const CLAIMED = 3;

const CLOTHES_QUEST = 1;
const PUFFLE_QUEST = 2;
const IGLOO_QUEST = 3;

const JOIN_X = 760;
const JOIN_Y = 420;

const QUEST_ROOMS = {
    [CLOTHES_QUEST]: { inside: () => SCENE_ROOM_CLOTHES_SHOP, outside: SCENE_ROOM_TOWN, door: { x: 1112, y: 310 } },
    [PUFFLE_QUEST]: { inside: () => SCENE_ROOM_PET_SHOP, outside: SCENE_ROOM_PLAZA, door: { x: 412, y: 368 } },
    [IGLOO_QUEST]: { inside: () => getIglooRoom(ClientPenguin.getClient().getUsername()) }
};

const TIP_ACTIONS = {
    [CLOTHES_QUEST]: () => getSceneManager().launch(SCENE_CATALOG_GIFT_SHOP),
    [PUFFLE_QUEST]: () => getSceneManager().launch(SCENE_CATALOG_ADOPT),
    [IGLOO_QUEST]: () => openEditor(getSceneManager().get(SCENE_IGLOO_EDITOR))
};

let completedIntro = true;
let quests = {};
let foundQuest = 0;
let outsideQuest = 0;
let hiddenReward = 0;

export function setIntroQuests(packet) {
    completedIntro = packet.completedIntro;
    quests = packet.quests;
    if(packet.justCompleted > 0) {
        foundQuest = packet.justCompleted;
        hiddenReward = foundQuest;
        outsideQuest = 0;
        continueIntro();
        return;
    }

    eventEmitter.emit("intro-quests");
    continueIntro();
}

export function getOpenQuests() {
    return Object.keys(quests).map(Number).filter((quest) => quests[quest] !== CLAIMED);
}

export function isQuestComplete(quest) {
    return quests[quest] === COMPLETE;
}

export function countRewards() {
    return getOpenQuests().filter((quest) => isQuestComplete(quest) && quest !== hiddenReward).length;
}

export function isIntroActive() {
    return !completedIntro || getOpenQuests().length > 0;
}

export function getQuestData(quest) {
    return introData.quests[quest];
}

export function startIntroQuests() {
    completedIntro = true;
    quests = { [CLOTHES_QUEST]: AVAILABLE, [PUFFLE_QUEST]: AVAILABLE, [IGLOO_QUEST]: AVAILABLE };
    sendIntroQuestsPacket("start");
}

export function claimQuest(quest) {
    quests[quest] = CLAIMED;
    sendIntroQuestsPacket("claim", quest);
}

export function showGuide(steps, onDone) {
    const sceneManager = getSceneManager();
    sceneManager.launch(SCENE_INTERFACE_INTRO_GUIDE, { steps, onDone });
    sceneManager.sendToTop(SCENE_INTERFACE_INTRO_GUIDE);
}

export function openQuestLog(options = {}) {
    const sceneManager = getSceneManager();
    sceneManager.launch(SCENE_INTERFACE_QUEST_LOG, options);
    sceneManager.sendToTop(SCENE_INTERFACE_QUEST_LOG);
}

export function addQuestLogToMap(map) {
    map.events.once("shutdown", () => {
        getSceneManager().stop(SCENE_INTERFACE_QUEST_LOG);
    });

    if(completedIntro && getOpenQuests().length > 0) {
        openQuestLog({ isOpen: true });
    }
}

// runs once the room and its interface are up
export function continueIntro() {
    if(isJoiningRoom() || !getSceneManager().isActive(SCENE_INTERFACE)) {
        return;
    }

    if(!completedIntro) {
        showGuide(introData.welcome);
        return;
    }

    const room = ClientPenguin.getClient().getCurrentRoom();
    if(foundQuest > 0 && room === QUEST_ROOMS[foundQuest].inside()) {
        showFoundQuest(foundQuest);
        foundQuest = 0;
        return;
    }

    if(outsideQuest > 0 && room === QUEST_ROOMS[outsideQuest].outside) {
        showDoorArrow(QUEST_ROOMS[outsideQuest].door);
        showGuide(getQuestData(outsideQuest).outside);
        outsideQuest = 0;
    }
}

function showFoundQuest(quest) {
    const { found, tip } = getQuestData(quest);
    const showTip = () => showGuide(tip, TIP_ACTIONS[quest]);

    showGuide(found, () => playFoundEffect(showReward, showTip));
}

function showReward() {
    hiddenReward = 0;
    eventEmitter.emit("intro-quests");
}

export function goToQuest(quest) {
    const { inside, outside } = QUEST_ROOMS[quest];
    const room = outside ?? inside();
    const alreadyThere = ClientPenguin.getClient().getCurrentRoom() === room;
    outsideQuest = outside == null ? 0 : quest;

    sendJoinRoomPacket(room, JOIN_X, JOIN_Y);
    if(alreadyThere) {
        continueIntro();
    }
}

export function onRewardCollected(questLog) {
    sendGetInventoryPacket();
    if(getOpenQuests().length > 0) {
        showGuide(introData.moreQuests);
        return;
    }

    questLog.closePanel();
    showGuide(introData.allFound, () => {
        playLegendAnimation(questLog, () => showGuide(introData.goodbye));
    });
}
