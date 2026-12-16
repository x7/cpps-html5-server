import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { closeHint, showHint } from "../../hintHelper";
import { sendGetIglooListPacket } from "../../../../network/packets/world/iglooPacket";
import { createIglooList, placeLikes, showIglooList, showRowIcons } from "./iglooMapList.js";
import { SCENE_INTERFACE_IGLOO_MAP, SCENE_MAP } from "../../sceneNames";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";

const TABS = [
    { label: "Popular", list: "open", compare: compareLikes },
    { label: "Friends", list: "friends", compare: compareFriends },
    { label: "Everyone", list: "open", compare: compareNames }
];

const SPOT_HINT_HEIGHT = 56;

export function setupIglooMap(scene) {
    scene.iglooMapItems = null;
    scene.iglooMapSpots = [];
    scene.iglooMapTab = 0;
    scene.iglooListSpinner.stop();
    scene.iglooListSpinner.visible = false;

    scene.iglooMyName.setText(getDisplayName(ClientPenguin.getClient().getUsername()));
    scene.iglooMyLikes.setText("");
    scene.iglooMyPopulation.visible = false;
    for(const icon of scene.iglooMyStatusIcons) {
        icon.visible = false;
    }

    showRowIcons(scene.iglooMyIcons, ["star"]);
    placeLikes(scene.iglooMyLikesLabel, scene.iglooMyLikes);

    scene.iglooTabLabels.forEach((label, index) => {
        label.setText(TABS[index].label);
    });

    scene.iglooSpots.forEach((spot, index) => {
        setupSpot(scene, spot, index);
    });

    createIglooList(scene, (username) => joinIgloo(scene, username));
    showSelectedTab(scene);
    sendGetIglooListPacket();
}

export function showIglooMapList(scene, packet) {
    const username = ClientPenguin.getClient().getUsername();

    scene.iglooMyLikes.setText(String(packet.likes));
    scene.iglooMapItems = {
        open: packet.igloos.filter((igloo) => igloo.username !== username),
        friends: packet.friends
    };

    scene.iglooMapSpots = scene.iglooMapItems.open.slice(0, scene.iglooSpots.length);
    scene.iglooSpots.forEach((spot, index) => {
        spot.visible = index < scene.iglooMapSpots.length;
    });

    scene.iglooProgress.stop();
    scene.iglooProgress.visible = false;
    showIglooTab(scene);
}

export function selectIglooMapTab(scene, tab) {
    scene.iglooMapTab = tab;
    showSelectedTab(scene);
    if(scene.iglooMapItems == null) {
        return;
    }

    showIglooTab(scene);
}

export function joinIglooSpot(scene, index) {
    const item = scene.iglooMapSpots[index];
    if(item == null) {
        return;
    }

    joinIgloo(scene, item.username);
}

export function joinMyIgloo(scene) {
    const client = ClientPenguin.getClient();
    if(client.getCurrentRoom() === getIglooRoom(client.getUsername())) {
        closeIglooMap(scene, true);
        return;
    }

    joinIgloo(scene, client.getUsername());
}

export function closeIglooMap(scene, closeMap = false) {
    scene.sceneManager.stop(SCENE_INTERFACE_IGLOO_MAP);
    if(!closeMap) {
        return;
    }

    scene.sceneManager.stop(SCENE_MAP);
}

function joinIgloo(scene, username) {
    closeIglooMap(scene, true);
    onJoinRoomTrigger(getIglooRoom(username));
}

function setupSpot(scene, spot, index) {
    spot.visible = false;
    spot.on("pointerover", () => {
        const center = spot.getCenter();
        showHint(scene, scene.iglooMapSpots[index]?.displayName ?? "", center.x, center.y - SPOT_HINT_HEIGHT);
    });

    spot.on("pointerout", () => {
        closeHint(scene);
    });
}

function showSelectedTab(scene) {
    const tab = scene.iglooTabs[scene.iglooMapTab];
    scene.iglooSelectedTab.x = tab.x - scene.iglooTabs[0].x;
    scene.iglooSelectedTabLabel.setText(TABS[scene.iglooMapTab].label);
}

function showIglooTab(scene) {
    const tab = TABS[scene.iglooMapTab];
    const igloos = [...scene.iglooMapItems[tab.list]];
    showIglooList(scene, igloos.sort(tab.compare));
}

function compareLikes(first, second) {
    return second.likes - first.likes;
}

function compareFriends(first, second) {
    if(first.best !== second.best) {
        return first.best ? -1 : 1;
    }

    return compareNames(first, second);
}

function compareNames(first, second) {
    return first.displayName.localeCompare(second.displayName, undefined, { sensitivity: "base" });
}
