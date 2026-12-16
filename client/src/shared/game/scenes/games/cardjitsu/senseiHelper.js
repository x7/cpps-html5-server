import { getLocaleText } from "../movie/moviePlayer.js";
import { getBelt } from "./cardjitsuHelper.js";

const BODY_PARTS = ["backArm_mc", "frontArm_mc", "body_mc"];

export function createSenseiScripts(scene) {
    return {
        frames: {
            "senseiTalks:119": (clip) => loopFrom(clip, "talking_loop_begins"),
            "senseiLoops:159": (clip) => loopFrom(clip, "loop_frame_begins"),
            "firstTimeTied:1": (clip) => clip.child("locale").setText(getLocaleText("menu_firsttime_tied")),
            "playerBelt:29": (clip) => colorPlayer(scene, clip, getBelt(scene.rank)?.colour),
            "duel:29": (clip) => colorDuel(scene, clip),
            "menuBackground:1": (clip) => {
                clip.child("hitarea").useHandCursor = false;
            }
        },
        buttons: {
            menuBackground: {
                release: () => scene.menu?.handleClick(),
                rollOver: () => scene.menu?.handleMouseOver()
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
    colorPlayer(scene, clip, getBelt(9).colour);
    const sensei = clip.child("sensei");
    for(const part of BODY_PARTS) {
        sensei?.child(part)?.setTint(0x93a0a4);
    }
}

export function joinMatch(scene, menuId) {
    scene.menu.pause(menuId);
    scene.matching = true;
    scene.sendJoinMatch();
}

export function joinSensei(scene, menuId) {
    scene.menu.pause(menuId);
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

export function updateMatch(scene, { type, timer, players }) {
    if(type === "join") {
        scene.widget ??= scene.createWidget();
    }

    if(players != null) {
        scene.widget?.showPlayers(players);
        return;
    }

    scene.widget?.showTime(timer);
}

export function hideWidget(scene) {
    scene.widget?.remove();
    scene.widget = null;
}

export class SenseiWidget {
    constructor(scene) {
        this.clip = scene.gameClip.attach("widget", "widget_mc", scene.gameClip.nextLayer);
        this.clip.setPosition(400, 125);
        this.clip.child("close_btn").onRelease = () => {
            scene.menu.resume();
            leaveMatch(scene);
        };

        const background = this.clip.child("background_mc");
        background.onPress = () => {};
        background.useHandCursor = false;
    }

    showPlayers(players) {
        this.showMessage("", players.length === 1 ? getLocaleText("widget_wait") : "");
        for(const [index, slot] of ["item0_mc", "item1_mc"].entries()) {
            const player = players[index];
            this.clip.child(`${slot}.name_txt`).setText(player?.name ?? "");
            this.clip.child(`${slot}.icon_mc`).gotoAndStop(player == null ? "Wait" : "Player");
        }
    }

    showTime(seconds) {
        this.showMessage(String(seconds), "");
    }

    showMessage(time, message) {
        this.clip.child("time_txt").setText(time);
        this.clip.child("loading_mc").visible = time !== "";
        this.clip.child("message_txt").setText(message);
    }

    remove() {
        this.clip.remove();
    }
}
