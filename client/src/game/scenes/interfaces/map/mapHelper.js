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