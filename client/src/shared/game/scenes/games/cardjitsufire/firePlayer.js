import { raiseText, setPlaceText } from "../cardjitsu/suitDialogs.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { mixColours } from "./fireHelper.js";
import { FirePenguin } from "./firePenguin.js";

const WAITING_EMOTIONS = ["blink", "look_left", "look_right", "waiting"];
const TURN_SECONDS = 20;

const GLOWS = [
    { active: 0xffff00, waiting: 0xff9600 },
    { active: 0x00ff00, waiting: 0x007f00 },
    { active: 0xff00ff, waiting: 0x7f007f },
    { active: 0x00ffff, waiting: 0x007f7f }
];

export class FirePlayer {
    constructor(game, info, position) {
        this.seat = info.seat;
        this.sensei = info.sensei;
        this.name = info.sensei ? getLocaleText("sensei_label") : info.name;
        this.colour = info.sensei ? 0x93a0a4 : game.scene.getPlayerColor(info.color);
        this.energy = info.energy;
        this.space = info.space;
        this.position = position;
        this.glow = GLOWS[position];
        this.finished = false;

        const penguinName = info.sensei ? "penguinSensei" : `penguin${info.seat}`;
        const [[stand]] = game.board.getStands(info.space);
        this.portrait = new FirePortrait(game.movie.child(`avatar${position}`), this);
        this.penguin = new FirePenguin(game.movie.child(`penguin_holder.${penguinName}`), this, stand);
        this.timer = new FireTimer(game, this);
    }

    get isLocal() {
        return this.position === 0;
    }

    highlight(isActive) {
        this.penguin.highlight(isActive);
        this.portrait.highlight(isActive);
    }

    leaveBoard() {
        this.finished = true;
        this.penguin.hide();
        this.timer.stop();
        this.portrait.disable();
    }

    finish(place) {
        this.portrait.showPlace(place);
        if(place > 1) {
            this.leaveBoard();
        }

        this.finished = true;
    }

    quit() {
        this.portrait.showQuit();
        this.leaveBoard();
    }

    hide() {
        this.penguin.hide();
        this.timer.stop();
        this.portrait.clip.visible = false;
    }
}

class FirePortrait {
    constructor(clip, player) {
        this.clip = clip;
        this.player = player;
        this.disabled = false;
        this.energy = player.energy;

        this.showOnScreen();
        clip.child("nickname").setText(player.name);
        raiseText(clip.child("nickname"));
        raiseText(clip.child("energy"));
        this.createPenguin();
        this.showEnergy();
        this.highlight(false);
        this.setEmotion("waiting");
    }

    showOnScreen() {
        if(this.player.isLocal) {
            this.clip.setPosition(5, 15);
            return;
        }

        this.clip.x = 710;
        this.clip.child("highlight_frame").visible = false;
    }

    createPenguin() {
        const facesRight = this.player.isLocal;
        const emotions = this.clip.child("anchor").createEmpty("emotion", 1);
        emotions.load("avatar");
        emotions.x = facesRight ? -17.5 : -127.5;
        emotions.child("facing_right").visible = facesRight;
        emotions.child("facing_left").visible = !facesRight;

        this.penguin = emotions.child(facesRight ? "facing_right.art" : "facing_left.art");
        this.penguin.child("sensei").visible = this.player.sensei;
        this.penguin.child("mask").visible = !this.player.sensei;
        for(const part of ["body", "arm_front", "arm_back"]) {
            this.penguin.child(part).setTint(this.player.colour);
        }
    }

    setEmotion(emotion) {
        if(this.disabled) {
            return;
        }

        const pose = emotion === "waiting" ? WAITING_EMOTIONS[Math.floor(Math.random() * WAITING_EMOTIONS.length)] : emotion;
        for(const part of this.penguin.children) {
            part.gotoAndPlay(pose);
        }
    }

    setEnergy(energy) {
        if(this.disabled) {
            return;
        }

        const change = energy - this.energy;
        this.energy = energy;
        this.showEnergy();
        if(change !== 0) {
            this.clip.child("energy_sfx").gotoAndPlay(change < 0 ? "smoke" : "flare");
        }

        if(energy <= 0) {
            this.clip.child("flame").gotoAndPlay("extinguish");
        }
    }

    showEnergy() {
        const { isLocal } = this.player;
        const flame = this.clip.child("flame");
        this.clip.child("energy").setText(String(this.energy));
        flame.width = 10 + this.energy * (isLocal ? 2.4 : 1.4);
        flame.height = 30 + this.energy * (isLocal ? 8 : 6);
    }

    highlight(isActive) {
        const { active, waiting } = this.player.glow;
        const colour = isActive ? active : waiting;
        this.clip.child("bkg").gotoAndStop(isActive ? "active" : "normal");
        this.clip.child("highlight_ring.fill").setTint(colour);
        for(const side of ["frame_top", "frame_side", "frame_bottom"]) {
            this.clip.child(`${side}.fill`).setTint(mixColours(0x636363, colour, isActive ? 0.7 : 0.55));
        }
    }

    showPlace(place) {
        const ribbon = this.clip.child("finish_position");
        ribbon.gotoAndStop("finished");
        ribbon.child("level").setText(String(place));
        setPlaceText(ribbon.child("superscript"), place);
    }

    showQuit() {
        const ribbon = this.clip.child("finish_position");
        ribbon.gotoAndStop("quit");
        ribbon.child("level").setText(getLocaleText("text_quit"));
    }

    disable() {
        this.setEmotion("sad");
        this.setEnergy(0);
        this.disabled = true;
        this.clip.tint = { mult: [0.5, 0.5, 0.5], add: [0, 0, 0] };
    }
}

class FireTimer {
    constructor(game, player) {
        this.game = game;
        this.player = player;
        this.event = null;

        const { movie } = game;
        this.clip = movie.attach("timer_lib", `timer${player.position}`, movie.nextLayer);
        this.clip.visible = false;
        this.placeBeside(player.portrait.clip);

        const hand = this.clip.child("hands_mc");
        this.wedge = this.clip.attach("timerWedge", "wedge", 1);
        this.wedge.setPosition(hand.x, hand.y);
        hand.setMask(this.wedge);
    }

    placeBeside(portrait) {
        const { isLocal } = this.player;
        const size = isLocal ? 80 : 64;
        this.clip.x = isLocal ? 121 : 601;
        this.clip.y = isLocal ? portrait.y : portrait.y - 30;
        this.clip.width = size;
        this.clip.height = size;
    }

    start() {
        this.stop();
        this.secondsLeft = TURN_SECONDS;
        this.clip.visible = true;
        this.clip.child("hands_mc").visible = true;
        this.clip.child("frame").gotoAndStop("normal");
        this.showSeconds();
        this.event = this.game.scene.time.addEvent({ delay: 1000, repeat: TURN_SECONDS - 1, callback: () => this.tick() });
    }

    tick() {
        this.secondsLeft--;
        this.showSeconds();
        if(this.secondsLeft === 5) {
            this.clip.child("frame").gotoAndPlay("warning");
        }

        if(this.secondsLeft === 0) {
            this.clip.child("frame").gotoAndStop("normal");
            this.clip.child("hands_mc").visible = false;
            this.game.onTimeUp(this.player);
        }
    }

    showSeconds() {
        this.clip.child("timer_txt").setText(String(this.secondsLeft));
        this.wedge.gotoAndStop(this.secondsLeft);
    }

    stop() {
        this.event?.remove();
        this.event = null;
        this.clip.visible = false;
    }
}
