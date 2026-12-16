import { getLocaleText } from "../movie/moviePlayer.js";
import { hoverMenu, joinMatch, joinSensei } from "./senseiHelper.js";
import { CLOSE, FIGHT_SENSEI, MENUS, MODES, PLAY } from "./senseiMenus.js";

export const MENU_CHOOSE_MODE = "chooseMode";
const MENU_WELCOME = "welcome";

const OPTION_HEIGHT = 27;
const OPTION_PADDING = 42.6;
const OPTION_SPACER = 3.5;
const OPTION_COUNT = 4;
const BUBBLE_BASE = 80;
const BUBBLE_LINE = 24;
const BUBBLE_LINES = 5;

function isModeMenu(name) {
    return MENUS[name].options === MODES;
}

function optionText(option) {
    if(Array.isArray(option.text)) {
        return option.text.map((id) => getLocaleText(id)).join(" ");
    }

    return getLocaleText(option.text);
}

export class SenseiMenu {
    constructor(scene, movie, hasDeck) {
        this.scene = scene;
        this.movie = movie;
        this.current = null;
        this.sensei = movie.child("sensei");
        this.speech = movie.child("speech");
        this.options = movie.child("options");
        this.howToPlay = movie.child("howtoplay");
        this.setupOptions();

        this.hideSpeechBubble();
        this.hideMenuOptions();
        this.hideAnimation();
        this.sensei.gotoAndStop("wait");
        this.loadMenu(hasDeck ? MENU_CHOOSE_MODE : MENU_WELCOME);
    }

    setupOptions() {
        for(let index = 1; index <= OPTION_COUNT; index++) {
            const item = this.options.child("item" + index);
            item.onRollOver = () => {
                hoverMenu(this.scene, index);
                item.gotoAndStop(2);
            };
            item.onRollOut = () => item.gotoAndStop(1);
            item.onReleaseOutside = item.onRollOut;
            item.onRelease = () => this.handleClick(index);
        }
    }

    loadMenu(name) {
        const menu = MENUS[name];
        this.current = name;
        if(menu.giveDeck) {
            this.scene.giveStarterDeck();
        }

        this.sensei.gotoAndStop(menu.pose);
        this.applySpeech(menu.speech);
        this.applyAnimation(menu.anim);
        this.applyOptions(menu.options);
    }

    applySpeech(speech) {
        if(speech === undefined) {
            return;
        }

        if(speech === null) {
            this.hideSpeechBubble();
            return;
        }

        this.showSpeechBubble(getLocaleText(speech));
    }

    applyAnimation(animation) {
        if(animation === undefined) {
            return;
        }

        if(animation === null) {
            this.hideAnimation();
            return;
        }

        this.showAnimation(animation);
    }

    applyOptions(options) {
        if(options === undefined) {
            return;
        }

        if(options === null) {
            this.hideMenuOptions();
            return;
        }

        this.showMenuOptions(options);
    }

    handleMouseOver(button) {
        if(!isModeMenu(this.current)) {
            return;
        }

        this.loadMenu(MODES[button - 1]?.hover ?? MENU_CHOOSE_MODE);
    }

    handleClick(button) {
        const menu = MENUS[this.current];
        if(menu.next != null) {
            this.loadMenu(menu.next);
            return;
        }

        this.runChoice(menu.options[button - 1]?.goTo);
    }

    runChoice(choice) {
        if(choice == null) {
            return;
        }

        if(choice === PLAY) {
            joinMatch(this.scene, isModeMenu(this.current) ? MENU_CHOOSE_MODE : this.current);
            return;
        }

        if(choice === CLOSE) {
            this.scene.closeGame();
            return;
        }

        if(choice === FIGHT_SENSEI) {
            joinSensei(this.scene, MENU_CHOOSE_MODE);
            return;
        }

        this.loadMenu(choice);
    }

    showSpeechBubble(text) {
        const message = this.speech.child("message");
        message.setText(text);

        const lines = text.split("\n").length;
        const textHeight = lines * (message.field.size * 1.15 + message.field.leading);
        for(let line = 1; line <= BUBBLE_LINES; line++) {
            if(textHeight < line * BUBBLE_LINE + BUBBLE_LINE / 2) {
                this.speech.child("bubble").height = BUBBLE_BASE + line * BUBBLE_LINE;
                break;
            }
        }

        this.speech.visible = true;
    }

    hideSpeechBubble() {
        this.speech.visible = false;
    }

    showMenuOptions(options) {
        const count = options.length;
        this.options.child("background").height = count * OPTION_HEIGHT + (count - 1) * OPTION_SPACER + OPTION_PADDING;
        for(let index = 1; index <= OPTION_COUNT; index++) {
            this.options.child("item" + index).visible = false;
        }

        options.forEach((option, index) => {
            const item = this.options.child("item" + (index + 1));
            item.child("label").setText(optionText(option));
            item.visible = true;
            this.setOptionIcon(item, option.icon);
        });
        this.options.visible = true;
    }

    setOptionIcon(item, iconName) {
        const label = item.child("label");
        if(iconName == null) {
            item.child("icon")?.remove();
            label.x = 0;
            return;
        }

        const icon = item.attach(iconName, "icon", 1);
        icon.y = 3;
        icon.scaleX = 0.25;
        icon.scaleY = 0.25;
        label.x = 28;
    }

    hideMenuOptions() {
        this.options.visible = false;
    }

    showAnimation(name) {
        this.howToPlay.visible = true;
        this.howToPlay.gotoAndStop(name);
    }

    hideAnimation() {
        this.howToPlay.visible = false;
    }
}
