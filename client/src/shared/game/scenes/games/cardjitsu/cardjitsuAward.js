import { getBounds, getLocaleText } from "../movie/moviePlayer.js";
import { BELT_COLOURS, BELT_NAMES, NINJA_RANK } from "./cardjitsuBelts.js";

const MENU_BELT_AWARD = 300;
const MENU_BELT_EARNED = 301;
const MENU_FINAL_WELLDONE = 401;
const MENU_FINAL_OUTFIT = 402;
const MENU_FINAL_ROOM = 403;
const BUBBLE_BASE = 80;
const LINE_HEIGHT = 24;
const MAX_LINES = 5;
const CHARS_PER_LINE = 38;

const MENUS = {
    [MENU_BELT_AWARD]: { pose: "talk", speech: "help_award_congratulations", anim: null, next: MENU_BELT_EARNED },
    [MENU_BELT_EARNED]: { pose: "point", speech: "help_award_belt_earned", anim: "belt", next: null },
    [MENU_FINAL_WELLDONE]: { pose: "talk", speech: "help_defeat_sensei_kowtows", anim: null, next: MENU_FINAL_OUTFIT },
    [MENU_FINAL_OUTFIT]: { pose: "point", speech: "help_defeat_sensei_gift", anim: "mask", next: MENU_FINAL_ROOM },
    [MENU_FINAL_ROOM]: { pose: "point", speech: "help_defeat_sensei_final", anim: "hideout", next: null }
};

export function getFirstAwardMenu(rank) {
    return rank === NINJA_RANK ? MENU_FINAL_WELLDONE : MENU_BELT_AWARD;
}

export class AwardMenu {
    constructor(engine, movie, rank) {
        this.engine = engine;
        this.movie = movie;
        this.rank = rank;
        this.menu = null;
        this.child("speech").visible = false;
        this.child("options").visible = false;
        this.child("howtoplay").visible = false;
        this.child("sensei").gotoAndStop("wait");
    }

    child(path) {
        return this.movie.child(path);
    }

    loadMenu(menu) {
        const info = MENUS[menu];
        this.menu = menu;
        this.child("sensei").gotoAndStop(info.pose);
        if(info.anim != null) {
            this.showAnimation(info.anim);
        }

        if(menu !== MENU_BELT_EARNED) {
            this.showSpeechBubble(getLocaleText(info.speech));
            return;
        }

        const colour = getLocaleText("belt_colour_" + BELT_NAMES[this.rank]);
        this.showSpeechBubble(getLocaleText(info.speech).replace("%0", colour));

        const animation = this.child("howtoplay");
        animation.onEnterFrame = () => {
            animation.child("fadeInAnim.belt.colour").setTint(BELT_COLOURS[this.rank]);
        };
        animation.onEnterFrame();
    }

    handleClick() {
        const next = MENUS[this.menu].next;
        if(next == null) {
            this.engine.leaveGame();
            return;
        }

        this.loadMenu(next);
    }

    showSpeechBubble(text) {
        const speech = this.child("speech");
        speech.child("message").setText(text);
        this.resizeBubble(text);
        speech.visible = true;
    }

    resizeBubble(text) {
        const bubble = this.child("speech.bubble");
        const box = getBounds(bubble);
        if(box == null) {
            return;
        }

        let lines = 0;
        for(const line of text.split("\n")) {
            lines += Math.max(1, Math.ceil(line.length / CHARS_PER_LINE));
        }

        const height = BUBBLE_BASE + Math.min(lines, MAX_LINES) * LINE_HEIGHT;
        const [, top, , bottom] = box;
        bubble.scaleY *= height / (bottom - top);
    }

    showAnimation(name) {
        const animation = this.child("howtoplay");
        animation.visible = true;
        animation.gotoAndStop(name);
    }
}

