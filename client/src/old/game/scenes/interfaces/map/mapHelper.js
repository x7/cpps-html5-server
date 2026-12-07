import { onJoinRoomTrigger } from '../../world/triggers/joinRoomTrigger.js';
import { closeMenu } from '../interfaceHelper.js';
import { SCENE_INTERFACE_MAP } from '../../sceneNames.js';

export function addMapButtonEvents(button, onClick) {
    const up = button.frame.name;
    const over = up.replace(/Up$/, "Over");

    button.on("pointerover", () => {
        button.setFrame(over);
    });

    button.on("pointerout", () => {
        button.setFrame(up);
    });

    button.on("pointerup", onClick);
}

export function joinRoomFromMap(scene, room) {
    const current = scene.sceneManager.getCurrentScene();
    closeMenu(scene, SCENE_INTERFACE_MAP);

    if(current.scene.key === room) {
        return;
    }

    onJoinRoomTrigger(current, room);
}
