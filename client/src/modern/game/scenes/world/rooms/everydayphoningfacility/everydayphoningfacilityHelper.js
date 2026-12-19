import { hitTest } from "../../../../../../shared/game/scenes/world/rooms/roomHitTest.js";
import { ClientPenguin } from "../../../../penguin/clientPenguin";
import { SCENE_INTERFACE_EPF_RECRUIT, SCENE_ROOM_AGENT_LOBBY } from "../../../sceneNames";
import { isNewTriggerEntry } from "../../triggers/triggerHelper";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { walkToPoint } from "../../walkHelper";

const PHONE_OPEN_ANIMATION = "everydayphoningfacility_phone_screen_open_play";
const PHONE_CLOSE_ANIMATION = "everydayphoningfacility_phone_screen_close_play";
const PHONE_OPEN_START = 11;
const PHONE_OPEN_STOP = 45;
const PHONE_EXPAND = 24;
const PHONE_CLOSING = 121;
const PHONE_WALL_OFF = "DefineSprite_107/DefineSprite_107_0032";
const PHONE_WALL_ANIMATION = "everydayphoningfacility_phone_wall_animation_play";
const DOOR01_FIRST_TIME = "everydayphoningfacility_secret_door01_first_time_play";
const DOOR02_FIRST_TIME = "everydayphoningfacility_secret_door02_first_time_play";

export function setupPhoneScreen(scene, screen) {
    scene.phoneHovered = false;

    screen.on("animationcomplete", (animation) => {
        if(animation.key === PHONE_CLOSE_ANIMATION) {
            setPhoneFrame(screen, 1);
            return;
        }

        if(!scene.phoneHovered) {
            screen.play(PHONE_CLOSE_ANIMATION);
        }
    });
}

export function phoneRollOver(scene, screen) {
    if(scene.isEpfAgent) {
        return;
    }

    scene.phoneHovered = true;
    const frame = getPhoneFrame(screen);

    if(frame > 1 && frame <= PHONE_OPEN_STOP) {
        return;
    }

    if(frame > PHONE_OPEN_STOP && frame <= 120) {
        screen.stop();
        setPhoneFrame(screen, PHONE_OPEN_STOP);
        return;
    }

    if(frame > 120 && frame <= 131) {
        screen.play({ key: PHONE_OPEN_ANIMATION, startFrame: PHONE_EXPAND - PHONE_OPEN_START });
        return;
    }

    screen.play(PHONE_OPEN_ANIMATION);
}

export function phoneRollOut(scene, screen) {
    if(scene.isEpfAgent) {
        return;
    }

    scene.phoneHovered = false;

    if(!isOnBecomeAgentTrigger(scene) && getPhoneFrame(screen) >= PHONE_OPEN_STOP) {
        screen.play(PHONE_CLOSE_ANIMATION);
    }
}

function getPhoneFrame(screen) {
    return parseInt(screen.frame.name.slice(-4), 10);
}

function setPhoneFrame(screen, frame) {
    screen.setFrame(`phoneScreen/phoneScreen${String(frame).padStart(4, "0")}`);
}

export function setupAgentState(scene) {
    scene.isEpfAgent = ClientPenguin.getClient().isEpfAgent();
    scene.secretDoorFirstTime = false;
    scene.recruiting = false;
    if(!scene.isEpfAgent) {
        return;
    }

    scene.everydayphoningfacility_secretDoorBtn.input.cursor = "pointer";
    setPhoneOff(scene);
}

function setPhoneOff(scene) {
    const wall = scene.everydayphoningfacility_phoneWall;
    wall.stop();
    wall.setFrame(PHONE_WALL_OFF);

    for(const phone of scene.everydayphoningfacility_phoneRinging) {
        phone.stop();
        phone.visible = false;
    }

    scene.everydayphoningfacility_phoneOff.visible = true;
}

function setPhoneOn(scene) {
    scene.everydayphoningfacility_phoneWall.play(PHONE_WALL_ANIMATION);

    for(const phone of scene.everydayphoningfacility_phoneRinging) {
        phone.visible = true;
        phone.play(phone.anims.currentAnim.key);
    }

    scene.everydayphoningfacility_phoneOff.visible = false;
}

function isOnBecomeAgentTrigger(scene) {
    return hitTest(scene, scene.everydayphoningfacility_becomeAgent, scene.client.getX(), scene.client.getY());
}

export function onBecomeAgentTrigger(scene) {
    if(isNewTriggerEntry(scene, "becomeAgent")) {
        showRecruitmentDialog(scene);
    }
}

function showRecruitmentDialog(scene) {
    if(scene.isEpfAgent || scene.recruiting) {
        return;
    }

    scene.recruiting = true;
    const screen = scene.everydayphoningfacility_phoneScreen;
    screen.stop();
    setPhoneFrame(screen, PHONE_OPEN_STOP);
    scene.sceneManager.launch(SCENE_INTERFACE_EPF_RECRUIT, { onClose: () => onRecruitmentDialogClosed(scene) });
    setPhoneOff(scene);
}

function onRecruitmentDialogClosed(scene) {
    if(!scene.sys.isActive()) {
        return;
    }

    scene.recruiting = false;
    if(ClientPenguin.getClient().isEpfAgent()) {
        scene.isEpfAgent = true;
        playSecretDoorFirstTime(scene);
        scene.everydayphoningfacility_secretDoorBtn.input.cursor = "pointer";
    }

    if(!scene.isEpfAgent) {
        setPhoneOn(scene);
    }

    scene.everydayphoningfacility_phoneScreen.play({ key: PHONE_CLOSE_ANIMATION, startFrame: PHONE_CLOSING - PHONE_OPEN_STOP - 1 });
}

function playSecretDoorFirstTime(scene) {
    scene.secretDoorFirstTime = true;
    const parts = [...scene.everydayphoningfacility_secretDoor01Parts, ...scene.everydayphoningfacility_secretDoor02Parts];
    for(const part of parts) {
        part.visible = false;
    }

    scene.everydayphoningfacility_secretDoor01FirstTime.visible = true;
    scene.everydayphoningfacility_secretDoor02FirstTime.visible = true;
    scene.everydayphoningfacility_secretDoor01FirstTime.play(DOOR01_FIRST_TIME);
    scene.everydayphoningfacility_secretDoor02FirstTime.play(DOOR02_FIRST_TIME);
}

export function phoneRelease(scene, pointer) {
    if(scene.isEpfAgent) {
        walkToPoint(scene, pointer.worldX, pointer.worldY);
        return;
    }

    if(isOnBecomeAgentTrigger(scene)) {
        showRecruitmentDialog(scene);
        return;
    }

    walkToPoint(scene, 1080, 410);
}

export function secretDoorRelease(scene, pointer) {
    if(scene.isEpfAgent) {
        walkToPoint(scene, 760, 340);
        return;
    }

    walkToPoint(scene, pointer.worldX, pointer.worldY);
}

export function enterCommandRoom(scene) {
    if(scene.isEpfAgent) {
        onJoinRoomTrigger(SCENE_ROOM_AGENT_LOBBY, 1260, 380);
    }
}
