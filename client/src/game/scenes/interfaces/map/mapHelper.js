import { addHint } from "../../hintHelper";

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
