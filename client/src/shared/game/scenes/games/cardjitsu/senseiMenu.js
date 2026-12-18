import Phaser from "phaser";
import { getLineCount, getLocaleText } from "../movie/moviePlayer.js";
import { joinMatch, joinSensei } from "./senseiHelper.js";
import { CLOSE, FIGHT_SENSEI, PLAY } from "./senseiMenus.js";

const OPTION_COUNT = 4;

export const MENU_CHOOSE_MODE = "chooseMode";

function optionText(option) {
    if(Array.isArray(option.text)) {
        return option.text.map((id) => getLocaleText(id)).join(" ");
    }

    return getLocaleText(option.text);
}

export class SenseiMenu {
    constructor(scene, movie, { menus, firstMenu, optionPadding }) {
        this.scene = scene;
        this.movie = movie;
        this.menus = menus;
        this.optionPadding = optionPadding;
        this.paused = false;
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
        this.loadMenu(firstMenu);
    }

    isModeMenu() {
        return this.menus[this.current].options?.some((option) => option.hover != null);
    }

    setupOptions() {
        for(let index = 1; index <= OPTION_COUNT; index++) {
            const item = this.options.child("item" + index);
            item.onRollOver = () => {
                this.handleMouseOver(index);
                item.gotoAndStop(2);
            };
            item.onRollOut = () => item.gotoAndStop(1);
            item.onReleaseOutside = item.onRollOut;
            item.onRelease = () => this.handleClick(index);
        }
    }

    loadMenu(name) {
        const menu = this.menus[name];
        this.current = name;
        this.idleTimer?.remove();
        if(menu.giveDeck) {
            this.scene.giveStarterDeck();
        }

        this.sensei.gotoAndStop(menu.pose);
        this.applySpeech(menu.speech);
        this.applyAnimation(menu.anim);
        this.applyTexts(menu.texts ?? {});
        this.applyOptions(menu.options);
        if(menu.idleNext != null) {
            this.idleTimer = this.scene.time.delayedCall(Phaser.Math.Between(4000, 7000), () => this.loadMenu(menu.idleNext));
        }
    }

    pause(menuId) {
        this.idleTimer?.remove();
        this.paused = true;
        this.pausedMenu = menuId;
        this.hideSpeechBubble();
        this.hideMenuOptions();
        this.hideAnimation();
        this.sensei.gotoAndStop("wait");
    }

    resume() {
        this.loadMenu(this.pausedMenu);
        this.paused = false;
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

    applyTexts(texts) {
        for(const [name, textId] of Object.entries(texts)) {
            this.howToPlay.child(name).setText(getLocaleText(textId));
        }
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
        if(this.paused || !this.isModeMenu()) {
            return;
        }

        const { options } = this.menus[this.current];
        this.loadMenu(options[button - 1]?.hover ?? MENU_CHOOSE_MODE);
    }

    handleClick(button) {
        if(this.paused) {
            return;
        }

        const { options, next } = this.menus[this.current];
        this.runChoice(options?.[button - 1]?.goTo ?? next);
    }

    runChoice(choice) {
        if(choice == null) {
            return;
        }

        if(choice === PLAY) {
            joinMatch(this.scene, this.isModeMenu() ? MENU_CHOOSE_MODE : this.menus[this.current].next ?? this.current);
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

        const lines = getLineCount(message);
        const textHeight = lines * (message.field.size * 1.15 + message.field.leading);
        const shownLines = Math.max(1, Math.floor(textHeight / 24 + 0.5));
        if(shownLines <= 5) {
            this.speech.child("bubble").height = 80 + shownLines * 24;
        }

        this.speech.visible = true;
    }

    hideSpeechBubble() {
        this.speech.visible = false;
    }

    showMenuOptions(options) {
        const count = options.length;
        this.options.child("background").height = count * 27 + (count - 1) * 3.5 + this.optionPadding;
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
