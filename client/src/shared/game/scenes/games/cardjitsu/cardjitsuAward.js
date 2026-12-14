import { getBounds, getChild, getLocaleText, getYScale, gotoAndStop, setRGB, setText, setYScale } from "./cardjitsuMovie.js";
import { BELT_COLOR } from "./cardjitsuBattle.js";

const MENU_BELT_AWARD = 300;
const MENU_BELT_EARNED = 301;
const MENU_FINAL_WELLDONE = 401;
const MENU_FINAL_OUTFIT = 402;
const MENU_FINAL_ROOM = 403;
const NINJA_RANK = 10;
const BELT_NAMES = [null, "white", "yellow", "orange", "green", "blue", "red", "purple", "brown", "black"];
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
        gotoAndStop(this.child("sensei"), "wait");
    }

    child(path) {
        return getChild(this.movie, path);
    }

    loadMenu(menu) {
        const info = MENUS[menu];
        this.menu = menu;
        gotoAndStop(this.child("sensei"), info.pose);
        if(info.anim != null) {
            this.showAnimation(info.anim);
        }

        if(menu !== MENU_BELT_EARNED) {
            this.showSpeechBubble(getLocaleText(info.speech));
            return;
        }

        const colour = getLocaleText("belt_colour_" + BELT_NAMES[this.rank]);
        this.showSpeechBubble(getLocaleText(info.speech).replace("%0", colour));

        // the belt clip comes and goes with the fade in, keep it tinted
        const anim = this.child("howtoplay");
        anim.onEnterFrame = () => {
            setRGB(getChild(anim, "fadeInAnim.belt.colour"), BELT_COLOR[this.rank]);
        };
        anim.onEnterFrame();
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
        setText(getChild(speech, "message"), text);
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
        const current = box[3] - box[1];
        setYScale(bubble, getYScale(bubble) * height / current);
    }

    showAnimation(name) {
        const anim = this.child("howtoplay");
        anim.visible = true;
        gotoAndStop(anim, name);
    }
}

