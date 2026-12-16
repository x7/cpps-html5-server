import { getBounds, getLocaleText } from "../movie/moviePlayer.js";
import { NINJA_RANK, getBelt } from "./cardjitsuHelper.js";

const MENUS = {
    congratulations: { pose: "talk", speech: "help_award_congratulations", next: "beltEarned" },
    beltEarned: { pose: "point", speech: "help_award_belt_earned", anim: "belt" },
    senseiBeaten: { pose: "talk", speech: "help_defeat_sensei_kowtows", next: "ninjaMask" },
    ninjaMask: { pose: "point", speech: "help_defeat_sensei_gift", anim: "mask", next: "hideout" },
    hideout: { pose: "point", speech: "help_defeat_sensei_final", anim: "hideout" }
};

export function getFirstAwardMenu(rank) {
    return rank === NINJA_RANK ? "senseiBeaten" : "congratulations";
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

        if(menu !== "beltEarned") {
            this.showSpeechBubble(getLocaleText(info.speech));
            return;
        }

        const belt = getBelt(this.rank);
        const colour = getLocaleText("belt_colour_" + belt.name);
        this.showSpeechBubble(getLocaleText(info.speech).replace("%0", colour));

        const animation = this.child("howtoplay");
        animation.onEnterFrame = () => {
            animation.child("fadeInAnim.belt.colour").setTint(belt.colour);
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
            lines += Math.max(1, Math.ceil(line.length / 38));
        }

        const height = 80 + Math.min(lines, 5) * 24;
        const [, top, , bottom] = box;
        bubble.scaleY *= height / (bottom - top);
    }

    showAnimation(name) {
        const animation = this.child("howtoplay");
        animation.visible = true;
        animation.gotoAndStop(name);
    }
}
