import { CardJitsuMovieScene } from "./cardjitsuMovieScene.js";
import { BELT_COLOR } from "./cardjitsuBattle.js";
import { attachMovie, getChild, getLocaleText, getNextHighestDepth, gotoAndStop, play, removeMovieClip, setRGB, setText, setX, setY } from "./cardjitsuMovie.js";
import { MENU_CHOOSE_MODE, SenseiMenu } from "./senseiMenu.js";

const BLACK_BELT = 0x444444;
const SENSEI_COLOR = 0x93a0a4;
const WIDGET_X = 400;
const WIDGET_Y = 125;

export class SenseiScene extends CardJitsuMovieScene {
    constructor(key) {
        super(key);
    }

    createContent() {
        this.menuPaused = null;
        this.mouseDisabled = false;
        this.widget = null;
        this.matching = false;
        this.menu = null;
        this.rank = 0;
        this.gameClip = null;

        const scripts = {
            frames: {
                "SE597:119": (clip) => this.loopFrom(clip, "talking_loop_begins"),
                "SE490:159": (clip) => this.loopFrom(clip, "loop_frame_begins"),
                "SE488:1": (clip) => setText(getChild(clip, "locale"), getLocaleText("menu_firsttime_tied")),
                "SE447:29": (clip) => this.colorPlayer(clip, this.getBeltColor()),
                "SE523:29": (clip) => this.colorDuel(clip),
                "SE68:1": (clip) => {
                    getChild(clip, "hitarea").useHandCursor = false;
                }
            },
            buttons: {
                SEb67: {
                    release: () => this.handleButtonClick(),
                    rollOver: () => this.handleMouseOver()
                }
            }
        };
        this.startMovie("sensei", ["sensei"], scripts, (movie) => {
            this.gameClip = getChild(movie.root, "gameMC");
            getChild(this.gameClip, "closeBtn").onRelease = () => this.closeGame();
            this.requestNinja();
        });

        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    loopFrom(clip, label) {
        gotoAndStop(clip, label);
        play(clip);
    }

    onNinjaData(packet) {
        this.rank = packet.rank;
        if(this.closed || this.gameClip == null || this.menu != null) {
            return;
        }

        this.menu = new SenseiMenu(this, getChild(this.gameClip, "menus"), packet.hasDeck);
    }

    getBeltColor() {
        return BELT_COLOR[this.rank] ?? null;
    }

    colorPlayer(clip, beltColor) {
        const player = getChild(clip, "player");
        const color = this.getPlayerColor();
        if(beltColor == null) {
            getChild(player, "belt_mc").visible = false;
            getChild(player, "beltline_mc").visible = false;
        }

        setRGB(getChild(player, "belt_mc"), beltColor ?? 0);
        for(const part of ["backArm_mc", "frontArm_mc", "body_mc"]) {
            setRGB(getChild(player, part), color);
        }
    }

    colorDuel(clip) {
        this.colorPlayer(clip, BLACK_BELT);
        const sensei = getChild(clip, "sensei");
        for(const part of ["backArm_mc", "frontArm_mc", "body_mc"]) {
            setRGB(getChild(sensei, part), SENSEI_COLOR);
        }
    }

    handleButtonClick(button) {
        this.menu?.handleClick(button);
    }

    handleMouseOver(button) {
        if(this.mouseDisabled) {
            return;
        }

        this.menu?.handleMouseOver(button);
    }

    pauseMenu(menu) {
        this.menuPaused = menu;
        this.mouseDisabled = true;
        this.menu.hideSpeechBubble();
        this.menu.hideMenuOptions();
        this.menu.hideAnimation();
        gotoAndStop(this.menu.sensei, "wait");
    }

    resumeMenu() {
        this.menu.loadMenu(this.menuPaused ?? MENU_CHOOSE_MODE);
        this.menuPaused = null;
        this.mouseDisabled = false;
    }

    joinMatch(menu) {
        this.pauseMenu(menu);
        this.matching = true;
        this.sendJoinMatch();
    }

    joinSensei() {
        this.pauseMenu();
        this.sendJoinSensei();
    }

    leaveMatch() {
        this.showWidget(false);
        if(!this.matching) {
            return;
        }

        this.matching = false;
        this.sendLeaveMatch();
    }

    showWidget(show) {
        if(!show) {
            removeMovieClip(this.widget);
            this.widget = null;
            return;
        }

        if(this.widget == null) {
            this.widget = attachMovie(this.gameClip, "widget", "widget_mc", getNextHighestDepth(this.gameClip));
            setX(this.widget, WIDGET_X);
            setY(this.widget, WIDGET_Y);
        }

        this.initWidget();
    }

    initWidget() {
        const widget = this.widget;
        getChild(widget, "close_btn").onRelease = () => this.closeWidget();

        const background = getChild(widget, "background_mc");
        background.onPress = () => {};
        background.useHandCursor = false;

        setText(getChild(widget, "time_txt"), "");
        getChild(widget, "loading_mc").visible = false;
        setText(getChild(widget, "message_txt"), "");
        for(const name of ["item0_mc", "item1_mc"]) {
            gotoAndStop(getChild(widget, name + ".icon_mc"), "Wait");
        }
    }

    closeWidget() {
        this.resumeMenu();
        this.leaveMatch();
    }

    updateWidget(timer, first, second, message) {
        const counting = timer >= 0;
        setText(getChild(this.widget, "time_txt"), counting ? String(timer) : "");
        getChild(this.widget, "loading_mc").visible = counting;
        this.placeName(first, "item0_mc", "item1_mc");
        this.placeName(second, "item1_mc", "item0_mc");
        setText(getChild(this.widget, "message_txt"), message ?? "");
    }

    placeName(name, slot, other) {
        if(!name) {
            return;
        }

        const current = getChild(this.widget, slot + ".name_txt").text;
        const target = current === "" || current === name ? slot : other;
        setText(getChild(this.widget, target + ".name_txt"), name);
        gotoAndStop(getChild(this.widget, target + ".icon_mc"), "Player");
    }

    receiveMatch(packet) {
        if(this.closed || this.menu == null) {
            return;
        }

        if(packet.type === "join") {
            this.showWidget(true);
            this.updateWidget(-1, packet.name, null, getLocaleText("widget_wait"));
            return;
        }

        if(packet.type === "tick") {
            this.tickWidget(packet);
            return;
        }

        if(packet.type === "start") {
            this.matching = false;
            this.showWidget(false);
            this.closeMovie();
        }
    }

    tickWidget(packet) {
        if(this.widget == null) {
            return;
        }

        const waiting = packet.timer === -1;
        const first = waiting ? packet.first : null;
        const second = waiting ? packet.second : null;
        const alone = waiting && !second;
        if(alone) {
            this.clearSlots();
        }

        this.updateWidget(packet.timer, first, second, alone ? getLocaleText("widget_wait") : null);
    }

    clearSlots() {
        for(const name of ["item0_mc", "item1_mc"]) {
            setText(getChild(this.widget, name + ".name_txt"), "");
            gotoAndStop(getChild(this.widget, name + ".icon_mc"), "Wait");
        }
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        this.leaveMatch();
        this.closeMovie();
        this.rejoinRoom();
    }
}
