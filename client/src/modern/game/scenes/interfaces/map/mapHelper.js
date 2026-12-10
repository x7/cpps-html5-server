import { addHint } from "../../hintHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import {
    SCENE_INTERFACE_IGLOO_MAP,
    SCENE_ROOM_BEACH,
    SCENE_ROOM_BEACON,
    SCENE_ROOM_BERRY_MALL,
    SCENE_ROOM_CLOTHES_SHOP,
    SCENE_ROOM_COFFEE_SHOP,
    SCENE_ROOM_COVE,
    SCENE_ROOM_DANCE_CLUB,
    SCENE_ROOM_DOCKS,
    SCENE_ROOM_DOJO_COURTYARD,
    SCENE_ROOM_FOREST,
    SCENE_ROOM_ICE_BERG,
    SCENE_ROOM_ICE_RINK,
    SCENE_ROOM_LIGHT_HOUSE,
    SCENE_ROOM_LOUNGE,
    SCENE_ROOM_MINE,
    SCENE_ROOM_MINE_SHACK,
    SCENE_ROOM_PET_SHOP,
    SCENE_ROOM_PIZZA_PARLOR,
    SCENE_ROOM_PLAZA,
    SCENE_ROOM_PUFFLE_HOTEL_LOBBY,
    SCENE_ROOM_PUFFLE_PARK,
    SCENE_ROOM_PUFFLE_WILD,
    SCENE_ROOM_SKATE_PARK,
    SCENE_ROOM_SKI_HILL,
    SCENE_ROOM_SKI_LODGE,
    SCENE_ROOM_SKI_VILLAGE,
    SCENE_ROOM_SNOW_FORTS,
    SCENE_ROOM_TOWN
} from "../../sceneNames";

const MAP_HINTS = {
    "room1": "w.map.town",
    "room2": "w.map.plaza",
    "room3": "w.map.dock",
    "room4": "w.map.forts",
    "room5": "w.map.beach",
    "room6": "w.map.ski_village",
    "room7": "w.map.ski_hill",
    "room8": "w.map.ice_rink",
    "room8_rink": "w.map.ice_rink_hockey",
    "room9": "w.map.dojo",
    "room10": "w.map.mine_shack",
    "room11": "w.map.forest",
    "room12": "w.map.cove",
    "room14": "w.map.igloos",
    "room15": "w.map.your_igloo",
    "room16": "w.map.puffle_park",
    "room17": "w.map.skate_park",
    "room18": "w.map.puffle_wild",
    "cat4_15": "w.map.your_igloo",
    "cat4_16": "w.map.puffle_park",
    "cat4_17": "w.map.skate_park",
    "cat4_18": "w.map.puffle_wild",
    "cat3_15": "w.map.hotel_lobby",
    "cat3_16": "w.map.puffle_wild",
    "cat1_1": "w.map.sled_racing",
    "cat1_2": "w.map.ice_fishing",
    "cat1_3": "w.map.jet_pack_adventure",
    "cat1_4": "w.map.hydro_hopper",
    "cat1_5": "w.map.bean_counters",
    "cat1_6": "w.map.arcade",
    "cat1_7": "w.map.dance_contest",
    "cat1_8": "w.map.dj3k",
    "cat1_9": "w.map.puffle_round_up",
    "cat1_10": "w.map.pizzatron_3000",
    "cat1_11": "w.map.puffle_launch",
    "cat1_12": "w.map.cart_surfer",
    "cat1_13": "w.map.puffle_rescue",
    "cat1_14": "w.map.catchin_waves",
    "cat1_15": "w.map.aqua_grabber",
    "cat1_16": "w.map.card_jitsu",
    "cat1_17": "w.map.pufflescape",
    "cat1_18": "w.map.smoothie_smash",
    "cat2_1": "w.map.penguin_style",
    "cat2_2": "w.map.costume_trunk",
    "cat2_3": "w.map.pet_furniture",
    "cat2_4": "w.map.tubing_upgrade",
    "cat2_5": "w.map.music_catalogue",
    "cat2_6": "w.map.dj3k_upgrade",
    "cat2_7": "w.map.fishing_upgrade",
    "cat2_8": "w.map.sled_upgrade",
    "cat2_9": "w.map.snow_and_sports",
    "cat2_10": "w.map.surf_upgrade",
    "cat2_11": "w.map.martial_arts",
    "cat3_1": "w.map.jet_pack_adventure",
    "cat3_2": "w.map.dj3k",
    "cat3_3": "w.map.arcade",
    "cat3_4": "w.map.dance_contest",
    "cat3_5": "w.map.igloo",
    "cat3_6": "w.map.puffle_launch",
    "cat3_7": "w.map.puffle_round_up",
    "cat3_8": "w.map.pufflescape",
    "cat3_9": "w.map.puffle_adoption",
    "cat3_10": "w.map.pet_furniture",
    "cat3_11": "w.map.puffle_rescue",
    "cat3_12": "w.map.cart_surfer",
    "cat3_13": "w.map.catchin_waves",
    "cat3_14": "w.map.aqua_grabber",
    "cat4_1": "w.map.town",
    "cat4_2": "w.map.plaza",
    "cat4_3": "w.map.dock",
    "cat4_4": "w.map.forts",
    "cat4_5": "w.map.beach",
    "cat4_6": "w.map.ski_village",
    "cat4_7": "w.map.ski_hill",
    "cat4_8": "w.map.ice_rink",
    "cat4_8_rink": "w.map.ice_rink_hockey",
    "cat4_9": "w.map.dojo",
    "cat4_10": "w.map.mine_shack",
    "cat4_11": "w.map.forest",
    "cat4_12": "w.map.cove",
    "cat4_14": "w.map.igloos"
};

const UNDER_DEVELOPMENT = ["cat3_5"];

const IGLOO_MAP = ["room14Hover", "cat4_14"];

const OWN_IGLOO = ["room15Hover", "cat4_15"];

const MAP_DESTINATIONS = {
    "cat1_1": SCENE_ROOM_SKI_HILL,
    "cat1_2": SCENE_ROOM_SKI_LODGE,
    "cat1_3": SCENE_ROOM_BEACON,
    "cat1_4": SCENE_ROOM_DOCKS,
    "cat1_5": SCENE_ROOM_COFFEE_SHOP,
    "cat1_6": SCENE_ROOM_LOUNGE,
    "cat1_7": SCENE_ROOM_DANCE_CLUB,
    "cat1_8": SCENE_ROOM_DANCE_CLUB,
    "cat1_9": SCENE_ROOM_PET_SHOP,
    "cat1_10": SCENE_ROOM_PIZZA_PARLOR,
    "cat1_11": SCENE_ROOM_PET_SHOP,
    "cat1_12": SCENE_ROOM_MINE,
    "cat1_13": SCENE_ROOM_MINE,
    "cat1_14": SCENE_ROOM_COVE,
    "cat1_15": SCENE_ROOM_ICE_BERG,
    "cat1_16": SCENE_ROOM_DOJO_COURTYARD,
    "cat1_17": SCENE_ROOM_PET_SHOP,
    "cat1_18": SCENE_ROOM_COFFEE_SHOP,
    "cat2_1": SCENE_ROOM_CLOTHES_SHOP,
    "cat2_2": SCENE_ROOM_BERRY_MALL,
    "cat2_3": SCENE_ROOM_PET_SHOP,
    "cat2_4": SCENE_ROOM_DOCKS,
    "cat2_5": SCENE_ROOM_LIGHT_HOUSE,
    "cat2_6": SCENE_ROOM_DANCE_CLUB,
    "cat2_7": SCENE_ROOM_SKI_LODGE,
    "cat2_8": SCENE_ROOM_SKI_HILL,
    "cat2_9": SCENE_ROOM_ICE_RINK,
    "cat2_10": SCENE_ROOM_COVE,
    "cat2_11": SCENE_ROOM_DOJO_COURTYARD,
    "cat3_1": SCENE_ROOM_BEACON,
    "cat3_2": SCENE_ROOM_DANCE_CLUB,
    "cat3_3": SCENE_ROOM_LOUNGE,
    "cat3_4": SCENE_ROOM_DANCE_CLUB,
    "cat3_6": SCENE_ROOM_PET_SHOP,
    "cat3_7": SCENE_ROOM_PET_SHOP,
    "cat3_8": SCENE_ROOM_PET_SHOP,
    "cat3_9": SCENE_ROOM_PET_SHOP,
    "cat3_10": SCENE_ROOM_PET_SHOP,
    "cat3_11": SCENE_ROOM_MINE,
    "cat3_12": SCENE_ROOM_MINE,
    "cat3_13": SCENE_ROOM_COVE,
    "cat3_14": SCENE_ROOM_ICE_BERG,
    "cat3_15": SCENE_ROOM_PUFFLE_HOTEL_LOBBY,
    "cat3_16": SCENE_ROOM_PUFFLE_WILD,
    "cat4_1": SCENE_ROOM_TOWN,
    "cat4_2": SCENE_ROOM_PLAZA,
    "cat4_3": SCENE_ROOM_DOCKS,
    "cat4_4": SCENE_ROOM_SNOW_FORTS,
    "cat4_5": SCENE_ROOM_BEACH,
    "cat4_6": SCENE_ROOM_SKI_VILLAGE,
    "cat4_7": SCENE_ROOM_SKI_HILL,
    "cat4_8": SCENE_ROOM_ICE_RINK,
    "cat4_8_rink": SCENE_ROOM_ICE_RINK,
    "cat4_9": SCENE_ROOM_DOJO_COURTYARD,
    "cat4_10": SCENE_ROOM_MINE_SHACK,
    "cat4_11": SCENE_ROOM_FOREST,
    "cat4_12": SCENE_ROOM_COVE,
    "cat4_16": SCENE_ROOM_PUFFLE_PARK,
    "cat4_17": SCENE_ROOM_SKATE_PARK,
    "cat4_18": SCENE_ROOM_PUFFLE_WILD
};

export function switchMenu(scene, newMenu) {
    // disables all open menus (if any)
    if(scene.currentMenu.length > 0) {
        for(const menu of scene.currentMenu) {
            menu.visible = false;
        }
    }

    if(scene.extraMenus.length > 0) {
        for(let i = 0; i < scene.extraMenus.length; i++) {
            const extraMenu = scene.extraMenus[i];

            for(const image of extraMenu) {
                image.visible = false;
            }
        }
    }

    for(const menu of newMenu) {
        menu.visible = true;
    }

    toggleRoomEvents(scene, false);
    scene.currentMenu = newMenu;
}

export function exitMenu(scene, menu) {
    if(scene.extraMenus.length > 0) {
        for(let i = 0; i < scene.extraMenus.length; i++) {
            const extraMenu = scene.extraMenus[i];

            for(const image of extraMenu) {
                image.visible = false;
            }
        }
    }

    for(const image of menu) {
        image.visible = false;
    }

    toggleRoomEvents(scene, true)
}

export function togglePetGames(scene) {
    if(scene.petGamesVisible) {
        for(const petGames of scene.petGames) {
            petGames.visible = false;
        }

        scene.petGamesVisible = false;

        const menuIndex = scene.extraMenus.findIndex(menu => menu === scene.petGames);
        scene.extraMenus.splice(menuIndex, 1);

        return;
    }

    for(const petGames of scene.petGames) {
        petGames.visible = true;
    }

    scene.petGamesVisible = true;
    scene.extraMenus.push(scene.petGames);
}

function toggleRoomEvents(scene, freeze) {
    if(scene.rooms.length === 0) {
        return;
    }

    for(const room of scene.rooms) {
        if(!freeze) {
            room.disableInteractive();
            continue;
        }

        room.setInteractive({ useHandCursor: true });
    }
}

export function addMapNavigation(scene) {
    for(const object of scene.children.list) {
        if(object.frame == null) {
            continue;
        }

        const action = getMapAction(scene, object.frame.name);
        if(action != null) {
            object.setInteractive({ useHandCursor: true });
            object.on("pointerup", action);
            continue;
        }

        const destination = getDestination(object.frame.name);
        if(destination == null) {
            continue;
        }

        object.setInteractive({ useHandCursor: true });
        object.on("pointerdown", () => {
            sendJoinRoomPacket(destination);
        });
    }
}

function getMapAction(scene, frame) {
    if(UNDER_DEVELOPMENT.includes(frame)) {
        return () => showFeatureNotAdded();
    }

    if(IGLOO_MAP.includes(frame)) {
        return () => scene.sceneManager.launch(SCENE_INTERFACE_IGLOO_MAP);
    }

    return null;
}

function getDestination(frame) {
    if(OWN_IGLOO.includes(frame)) {
        return getIglooRoom(ClientPenguin.getClient().getUsername());
    }

    return MAP_DESTINATIONS[frame];
}

export function addMapHints(scene) {
    const offsetY = 56;

    for(const object of scene.children.list) {
        if(object.input == null || object.frame == null) {
            continue;
        }

        const key = MAP_HINTS[object.frame.name.replace("Hover", "")];
        if(key == null) {
            continue;
        }

        addHint(scene, object, key, object.x, object.y + offsetY);
    }
}
