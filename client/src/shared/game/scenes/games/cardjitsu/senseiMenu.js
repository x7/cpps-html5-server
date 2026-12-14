import { attachMovie, getChild, getLocaleText, gotoAndStop, removeMovieClip, setHeight, setText, setX, setXScale, setY, setYScale } from "./cardjitsuMovie.js";

export const MENU_CHOOSE_MODE = 0;
const MENU_INSTRUCTIONS_START = 106;
const MENU_WELCOME = 100;

const PLAY = "play";
const CLOSE = "close";

const MODES = [
    { text: "menu_title_competition", icon: "beltIcon" },
    { text: "menu_title_sensei", icon: "senseiIcon" },
    { text: "menu_title_instructions", icon: "instructionsIcon" }
];
const PLAY_NOW = (first) => [{ text: first }, { text: ["help_response_cantwait", "help_response_play"] }];

const MENUS = {
    0: { pose: "wait", speech: null, anim: null, options: MODES },
    1: { pose: "talk", speech: "menu_description_competition", anim: null, options: MODES },
    2: { pose: "talk", speech: "menu_description_sensei", anim: null, options: MODES },
    3: { pose: "talk", speech: "menu_description_instructions", anim: null, options: MODES },
    100: { pose: "talk", speech: "help_firsttime_welcome", options: null, anim: null },
    101: { pose: "point", speech: "help_firsttime_tobegin", anim: "theseCards", options: null },
    102: { pose: "wait", anim: "theseCardsFade", options: [{ text: "help_response_whatdoido" }], giveDeck: true },
    103: { pose: "point", anim: "compete", speech: "help_firsttime_improve", options: null },
    104: { pose: "talk", anim: null, speech: "help_firsttime_areyouready" },
    105: { pose: "wait", options: [{ text: "help_response_yes" }, { text: ["help_response_no", "help_response_play"] }] },
    106: { pose: "point", anim: "pickCard", speech: "help_firsttime_pickacard", options: null },
    107: { pose: "talk", anim: "water", speech: "help_firsttime_water" },
    108: { pose: "talk", anim: "snow", speech: "help_firsttime_snow" },
    109: { pose: "talk", anim: "fire", speech: "help_firsttime_fire" },
    110: { pose: "talk", anim: "tie", speech: "help_firsttime_tie" },
    111: { pose: "wait", anim: null, speech: null, options: PLAY_NOW("help_response_howtowin") },
    112: { pose: "talk", speech: "help_firsttime_howtowin", options: null },
    113: { pose: "point", anim: "winSame", speech: "help_firsttime_winsame" },
    114: { pose: "talk", anim: "winDifferent", speech: "help_firsttime_windifferent" },
    115: { pose: "point", anim: "inGameHelp", speech: "help_firsttime_ingamehelp" },
    116: { pose: "wait", anim: null, speech: null, options: PLAY_NOW("help_response_becomeninja") },
    117: { pose: "laugh", speech: "help_firsttime_joking", options: null },
    118: { pose: "talk", speech: "help_firsttime_gainexp" },
    119: { pose: "point", anim: "belts", speech: "help_firsttime_belts" },
    120: { pose: "talk", anim: "blackBelt", speech: "help_firsttime_fightme" },
    121: { pose: "talk", anim: "ninja", speech: "help_firsttime_ninja" },
    122: { pose: "wait", speech: null, anim: null, options: [{ text: "help_response_countmein" }, { text: "help_response_tellmeagain" }, { text: "help_response_havetogo" }] }
};

const NEXT = {
    100: 101, 101: 102, 103: 104, 104: 105,
    106: 107, 107: 108, 108: 109, 109: 110, 110: 111,
    112: 113, 113: 114, 114: 115, 115: 116,
    117: 118, 118: 119, 119: 120, 120: 121, 121: 122
};

const CHOICES = {
    102: { 1: 103 },
    105: { 1: 106, 2: PLAY },
    111: { 1: 112, 2: PLAY },
    116: { 1: 117, 2: PLAY },
    122: { 1: PLAY, 2: 101, 3: CLOSE }
};

const MODE_CHOICES = { 1: PLAY, 2: "sensei", 3: MENU_INSTRUCTIONS_START };

const OPTION_HEIGHT = 27;
const OPTION_PADDING = 42.6;
const OPTION_SPACER = 3.5;
const OPTION_COUNT = 4;
const BUBBLE_BASE = 80;
const BUBBLE_LINE = 24;
const BUBBLE_LINES = 5;

function isModeMenu(id) {
    return id >= 0 && id <= 3;
}

function optionText(option) {
    if(Array.isArray(option.text)) {
        return option.text.map((id) => getLocaleText(id)).join(" ");
    }

    return getLocaleText(option.text);
}

export class SenseiMenu {
    constructor(engine, movie, hasDeck) {
        this.engine = engine;
        this.movie = movie;
        this.current = null;
        this.sensei = getChild(movie, "sensei");
        this.speech = getChild(movie, "speech");
        this.options = getChild(movie, "options");
        this.howToPlay = getChild(movie, "howtoplay");
        this.setupOptions();

        this.hideSpeechBubble();
        this.hideMenuOptions();
        this.hideAnimation();
        gotoAndStop(this.sensei, "wait");
        this.loadMenu(hasDeck ? MENU_CHOOSE_MODE : MENU_WELCOME);
    }

    setupOptions() {
        for(let idx = 1; idx <= OPTION_COUNT; idx++) {
            const item = getChild(this.options, "item" + idx);
            item.onRollOver = () => {
                this.engine.handleMouseOver(idx);
                gotoAndStop(item, 2);
            };
            item.onRollOut = () => gotoAndStop(item, 1);
            item.onReleaseOutside = item.onRollOut;
            item.onRelease = () => this.engine.handleButtonClick(idx);
        }
    }

    loadMenu(id) {
        const menu = MENUS[id];
        this.current = id;
        if(menu.giveDeck) {
            this.engine.giveStarterDeck();
        }

        gotoAndStop(this.sensei, menu.pose);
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

    applyAnimation(anim) {
        if(anim === undefined) {
            return;
        }

        if(anim === null) {
            this.hideAnimation();
            return;
        }

        this.showAnimation(anim);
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

        this.loadMenu(button ?? MENU_CHOOSE_MODE);
    }

    handleClick(button) {
        if(isModeMenu(this.current)) {
            this.runChoice(MODE_CHOICES[button]);
            return;
        }

        if(NEXT[this.current] != null) {
            this.loadMenu(NEXT[this.current]);
            return;
        }

        this.runChoice(CHOICES[this.current]?.[button]);
    }

    runChoice(choice) {
        if(choice == null) {
            return;
        }

        if(choice === PLAY) {
            this.engine.joinMatch(isModeMenu(this.current) ? MENU_CHOOSE_MODE : this.current);
            return;
        }

        if(choice === CLOSE) {
            this.engine.closeGame();
            return;
        }

        if(choice === "sensei") {
            this.engine.joinSensei();
            return;
        }

        this.loadMenu(choice);
    }

    showSpeechBubble(text) {
        const message = getChild(this.speech, "message");
        setText(message, text);

        const lines = text.split("\n").length;
        const textHeight = lines * (message.field.size * 1.15 + message.field.leading);
        for(let line = 1; line <= BUBBLE_LINES; line++) {
            if(textHeight < line * BUBBLE_LINE + BUBBLE_LINE / 2) {
                setHeight(getChild(this.speech, "bubble"), BUBBLE_BASE + line * BUBBLE_LINE);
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
        setHeight(getChild(this.options, "background"), count * OPTION_HEIGHT + (count - 1) * OPTION_SPACER + OPTION_PADDING);
        for(let idx = 1; idx <= OPTION_COUNT; idx++) {
            getChild(this.options, "item" + idx).visible = false;
        }

        options.forEach((option, idx) => {
            const item = getChild(this.options, "item" + (idx + 1));
            setText(getChild(item, "label"), optionText(option));
            item.visible = true;
            this.setOptionIcon(item, option.icon);
        });
        this.options.visible = true;
    }

    setOptionIcon(item, iconName) {
        const label = getChild(item, "label");
        if(iconName == null) {
            removeMovieClip(getChild(item, "icon"));
            setX(label, 0);
            return;
        }

        const icon = attachMovie(item, iconName, "icon", 1);
        setY(icon, 3);
        setXScale(icon, 25);
        setYScale(icon, 25);
        setX(label, 28);
    }

    hideMenuOptions() {
        this.options.visible = false;
    }

    showAnimation(name) {
        this.howToPlay.visible = true;
        gotoAndStop(this.howToPlay, name);
    }

    hideAnimation() {
        this.howToPlay.visible = false;
    }
}
