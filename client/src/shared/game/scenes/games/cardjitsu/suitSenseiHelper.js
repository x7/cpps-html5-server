import { MENU_CHOOSE_MODE } from "./senseiMenu.js";

export function createModeMenus(modes) {
    const chooseMode = { pose: "wait", speech: null, anim: null, options: modes, idleNext: "idlePrompt" };
    const menus = {
        chooseMode,
        receiveDeck: { ...chooseMode, giveDeck: true },
        idlePrompt: { pose: "talk", speech: "help_return_idleClickPrompt", next: MENU_CHOOSE_MODE }
    };
    for(const { hover } of modes) {
        menus[hover] = { pose: "talk", speech: `menu_description_${hover}`, anim: null, options: modes };
    }

    return menus;
}

export function greet(speech, modes) {
    const options = modes.map(({ text, icon, goTo }) => ({ text, icon, goTo }));

    return { pose: "talk", speech, anim: null, options, next: MENU_CHOOSE_MODE };
}

export function explain(speech, anim, next) {
    return { pose: "talk", speech, anim, options: null, next };
}

export function ask(speech, yesMenu) {
    return {
        pose: "talk",
        speech,
        anim: null,
        options: [
            { text: "help_response_yes", goTo: yesMenu },
            { text: "help_response_no", goTo: "noResponse" }
        ]
    };
}

export function createSuitSenseiFrames() {
    return {
        "waitingPlayer:71": (player) => {
            if(Math.random() < 0.7) {
                player.gotoAndPlay(1);
            }
        },
        "senseiMenus:1": (menus) => {
            for(const name of ["speech", "options", "widget"]) {
                menus.child(name).setColorTransform([1, 1, 1, 1, 0, 0, 0, 0]);
            }

            const widget = menus.child("widget");
            widget.stop();
            widget.visible = false;
        },
        "menuBackground:1": (background) => {
            background.child("hitarea").useHandCursor = false;
        }
    };
}

export function setupQuestions(menu, questions) {
    const { movie, sensei } = menu;
    for(const [button, question] of Object.entries(questions)) {
        movie.child(button).onRelease = () => askQuestion(menu, question);
    }

    const suit = movie.child("gi_btn");
    suit.onRollOver = () => suit.gotoAndStop(2);
    suit.onRollOut = () => suit.gotoAndStop(1);

    const amulet = movie.child("amulet_btn");
    amulet.onRollOver = () => sensei.child("sensei.amulet")?.gotoAndStop(2);
    amulet.onRollOut = () => sensei.child("sensei.amulet")?.gotoAndStop(1);
}

function askQuestion(menu, question) {
    if(menu.paused) {
        return;
    }

    if(menu.isModeMenu() || menu.current === "welcome") {
        menu.loadMenu(question);
        return;
    }

    menu.handleClick();
}

export class SuitSenseiWidget {
    constructor(scene) {
        this.scene = scene;
        this.clip = scene.gameClip.child("menus.widget");
        this.clip.child("blocker").useHandCursor = false;
        this.clip.visible = true;
    }

    showPlayers(players) {
        this.clip.gotoAndStop(players.length);
        players.forEach(({ name, color }, index) => {
            this.clip.child(`name${index + 1}_mc.name_txt`).setText(name);
            this.clip.child(`player${index + 1}_mc.bodyColor_mc`).setTint(this.scene.getPlayerColor(color));
        });
        this.showTime("");
    }

    showTime(seconds) {
        this.clip.child("timer.timer_txt").setText(String(seconds));
    }

    remove() {
        this.clip.visible = false;
    }
}
