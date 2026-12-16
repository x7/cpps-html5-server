import { BELT_COLOURS, BLACK } from "./cardjitsuBelts.js";
import { getLocaleText } from "../movie/moviePlayer.js";

const SENSEI_COLOR = 0x93a0a4;
const BODY_PARTS = ["backArm_mc", "frontArm_mc", "body_mc"];
const WIDGET_SLOTS = ["item0_mc", "item1_mc"];
const WIDGET_X = 400;
const WIDGET_Y = 125;

export function createSenseiScripts(scene) {
    return {
        frames: {
            "senseiTalks:119": (clip) => loopFrom(clip, "talking_loop_begins"),
            "senseiLoops:159": (clip) => loopFrom(clip, "loop_frame_begins"),
            "firstTimeTied:1": (clip) => clip.child("locale").setText(getLocaleText("menu_firsttime_tied")),
            "playerBelt:29": (clip) => colorPlayer(scene, clip, BELT_COLOURS[scene.rank]),
            "duel:29": (clip) => colorDuel(scene, clip),
            "menuBackground:1": (clip) => {
                clip.child("hitarea").useHandCursor = false;
            }
        },
        buttons: {
            menuBackground: {
                release: () => scene.menu?.handleClick(),
                rollOver: () => hoverMenu(scene)
            }
        }
    };
}

function loopFrom(clip, label) {
    clip.gotoAndStop(label);
    clip.play();
}

function colorPlayer(scene, clip, beltColor) {
    const player = clip.child("player");
    if(beltColor == null) {
        player.child("belt_mc").visible = false;
        player.child("beltline_mc").visible = false;
    }

    player.child("belt_mc").setTint(beltColor ?? 0);
    for(const part of BODY_PARTS) {
        player.child(part).setTint(scene.getPlayerColor());
    }
}

function colorDuel(scene, clip) {
    colorPlayer(scene, clip, BLACK);
    const sensei = clip.child("sensei");
    for(const part of BODY_PARTS) {
        sensei?.child(part)?.setTint(SENSEI_COLOR);
    }
}

export function hoverMenu(scene, button) {
    if(!scene.mouseDisabled) {
        scene.menu?.handleMouseOver(button);
    }
}

function pauseMenu(scene, menuId) {
    scene.pausedMenu = menuId;
    scene.mouseDisabled = true;
    scene.menu.hideSpeechBubble();
    scene.menu.hideMenuOptions();
    scene.menu.hideAnimation();
    scene.menu.sensei.gotoAndStop("wait");
}

function resumeMenu(scene) {
    scene.menu.loadMenu(scene.pausedMenu);
    scene.mouseDisabled = false;
}

export function joinMatch(scene, menuId) {
    pauseMenu(scene, menuId);
    scene.matching = true;
    scene.sendJoinMatch();
}

export function joinSensei(scene, menuId) {
    pauseMenu(scene, menuId);
    scene.sendJoinSensei();
}

export function leaveMatch(scene) {
    hideWidget(scene);
    if(!scene.matching) {
        return;
    }

    scene.matching = false;
    scene.sendLeaveMatch();
}

export function updateMatch(scene, packet) {
    if(packet.type === "join") {
        showWidget(scene);
        updateWidget(scene, -1, packet.name, null, getLocaleText("widget_wait"));
        return;
    }

    if(packet.type === "tick" && scene.widget != null) {
        tickWidget(scene, packet);
    }
}

export function hideWidget(scene) {
    scene.widget?.remove();
    scene.widget = null;
}

function showWidget(scene) {
    if(scene.widget == null) {
        scene.widget = scene.gameClip.attach("widget", "widget_mc", scene.gameClip.nextLayer);
        scene.widget.x = WIDGET_X;
        scene.widget.y = WIDGET_Y;
    }

    const widget = scene.widget;
    widget.child("close_btn").onRelease = () => {
        resumeMenu(scene);
        leaveMatch(scene);
    };

    const background = widget.child("background_mc");
    background.onPress = () => {};
    background.useHandCursor = false;

    widget.child("time_txt").setText("");
    widget.child("loading_mc").visible = false;
    widget.child("message_txt").setText("");
    for(const slot of WIDGET_SLOTS) {
        widget.child(slot + ".icon_mc").gotoAndStop("Wait");
    }
}

function tickWidget(scene, packet) {
    const waiting = packet.timer === -1;
    const first = waiting ? packet.first : null;
    const second = waiting ? packet.second : null;
    const alone = waiting && !second;
    if(alone) {
        clearSlots(scene.widget);
    }

    updateWidget(scene, packet.timer, first, second, alone ? getLocaleText("widget_wait") : "");
}

function clearSlots(widget) {
    for(const slot of WIDGET_SLOTS) {
        widget.child(slot + ".name_txt").setText("");
        widget.child(slot + ".icon_mc").gotoAndStop("Wait");
    }
}

function updateWidget(scene, timer, first, second, message) {
    const widget = scene.widget;
    const counting = timer >= 0;
    widget.child("time_txt").setText(counting ? String(timer) : "");
    widget.child("loading_mc").visible = counting;
    placeName(widget, first, "item0_mc", "item1_mc");
    placeName(widget, second, "item1_mc", "item0_mc");
    widget.child("message_txt").setText(message);
}

function placeName(widget, name, slot, otherSlot) {
    if(!name) {
        return;
    }

    const currentName = widget.child(slot + ".name_txt").text;
    const target = currentName === "" || currentName === name ? slot : otherSlot;
    widget.child(target + ".name_txt").setText(name);
    widget.child(target + ".icon_mc").gotoAndStop("Player");
}
