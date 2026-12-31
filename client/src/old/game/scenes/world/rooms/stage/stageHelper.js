import { sendStageSwitchPacket } from "../../../../../network/packets/world/stageSwitchPacket.js";
import { earnStamp } from "../../../../../../shared/game/minigames/gameStamps.js";

const STAGE_CREW_STAMP = 9;
const SWITCH_COUNT = 8;

export function playStageClip(clip, keys) {
    if(clip.anims.isPlaying) {
        return;
    }

    const key = keys[clip.frame.name];
    if(key != null) {
        clip.play(key);
    }
}

export function toggleStageFish(fish) {
    const swimming = fish.some((item) => item.swim.visible);
    for(const item of fish) {
        item.swim.visible = !swimming;
        item.still.visible = swimming;
        if(!swimming) {
            item.swim.play("stageFishSwimPlay");
        }
    }
}

export function playStagePuffle(clip, idle) {
    if(clip.visible) {
        return;
    }

    showStagePuffle(clip, idle, false);
    clip.play("stagePuffleJumpPlay");
    clip.once("animationcomplete", () => {
        showStagePuffle(clip, idle, true);
    });
}

function showStagePuffle(clip, idle, shown) {
    clip.visible = !shown;
    for(const part of idle) {
        part.visible = shown;
    }
}

export function pressStageSwitch(pressedSwitches, number) {
    if(pressedSwitches.has(number)) {
        return;
    }

    pressedSwitches.add(number);
    sendStageSwitchPacket(number);
    if(pressedSwitches.size === SWITCH_COUNT) {
        earnStamp(STAGE_CREW_STAMP);
    }
}
