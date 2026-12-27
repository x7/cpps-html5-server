import { hitTestPoint } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { playMusic, playSound, stopMusic } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { addButton, removeButton, STAGE_WIDTH, tween, wait } from "./snowHelper.js";

const ELEMENTS = ["snow", "water", "fire"];
const NAME_FIELDS = { snow: "playerNameSnow", water: "playerNameWater", fire: "playerNameFire" };
const LOADING_TIME = 5000;

const LOADING_TIPS = [
    ["Each turn, choose a move and an action -\nattack, revive, or Power Card attack."],
    ["Power Cards impact 9 tiles."],
    ["Create a Combo when 2 or more ninjas\nplay a Power Card in the same turn."],
    ["Every move, action, and hit charges your\npower meter. Unlock a Power Card when\nthe meter is full."],
    ["Ninja down? Use a turn to revive your\nteammate."],
    ["Snow Ninja - Keep your distance from\nenemies and use your impressive range."],
    ["Snow Ninja - Heal ninjas with Power\nCards to keep the team strong."],
    ["Ward off nearby enemies before reviving\na ninja to keep them safe."],
    ["Stop enemies from attacking the Snow\nNinja by blocking their path."],
    ["Tank thwacks 3 tiles in a strike. Don't\nstand shoulder-to-shoulder in front of him.", "icon_tank"],
    ["Scrap swings at ninjas standing next to his\ntarget. Don't huddle together around him.", "icon_scrap"],
    ["Sly hits harder from a distance. Get in\nclose to take less damage.", "icon_sly"],
    ["Get the most out of your Power Cards.\nTry to strike all enemies in range on a\nsingle attack."],
    ["Power Cards are dealt randomly. Keep\ncharging your power meter to play all the\ncards you own."],
    ["Snow Power Cards can revive a fallen\nninja. Watch out for nearby enemies, who\nmay attack again!"],
    ["Ninjas can hold 4 mighty Power Cards at\na time. You must play a card to collect the\nnext."],
    ["Members can buy more Power Cards from\nthe Martial Artworks catalog in the Dojo", "icon_member"],
    ["Members can play a bonus Revive Power\nCard to heal to full health after a knock out", "icon_member"]
];

const TUSK_TIPS = [
    ["Avoid Tusk's attack! He blasts icicles\ndown 2 rows at a time, across the board."],
    ["Fire Ninja - Stun Tusk between row\nattacks to delay icicle storms and blast\nbacks."],
    ["Sensei will back you up with a Power\nCard attack every 3 turns."],
    ["Sensei's Snow Power Card comes 3 turns\nafter his Water attack. Stay near the middle\nto be healed."],
    ["Stack up behind other ninjas for Tusk's\nblast attack. The ninja in front won't fly\nback as far and can attack Tusk faster."]
];

export class SnowSelect {
    constructor(scene, holder) {
        this.scene = scene;
        this.element = null;
        this.info = null;
        this.view = holder.createEmpty("select", 0);
        this.penguins = this.view.attach("player_select_penguins", "penguins", 0);
        this.penguins.child("background").gotoAndStop("snow");
        this.stats = this.view.attach("player_select_stats", "stats", 1);
        this.stats.child("background").gotoAndStop("snow");
        this.stats.visible = false;

        this.title = this.view.attach("chooseTitle", "title", 2);

        addCloseButton(this.view.attach("player_select_main", "main", 3).child("closeButtonClip"), scene);
        for(const element of ELEMENTS) {
            this.addPenguin(element);
        }

        this.addStatButtons();
        playMusic(scene, "menu_music");
        playSound(scene, "choose_element");
    }

    addPenguin(element) {
        const penguin = this.penguins.child(element);
        penguin.gotoAndStop("up");
        this.scene.movie.scripts.buttons[penguin.key] = { enabled: isOverArt };
        addButton(this.scene, penguin, () => this.openStats(element), "element_select");
    }

    addStatButtons() {
        addButton(this.scene, this.stats.child("right"), () => this.scroll(1, "CW"), "player_scroll");
        addButton(this.scene, this.stats.child("left"), () => this.scroll(-1, "CCW"), "player_scroll");
        addButton(this.scene, this.stats.child("select"), () => this.join(), "player_select");
        for(const element of ELEMENTS) {
            this.getStats(element).child("tipMode").onRelease = () => {
                playSound(this.scene, "select_tile");
                this.scene.tipMode = !this.scene.tipMode;
                this.showTipMode();
            };
        }
    }

    getStats(element) {
        return this.stats.child(`${element}Stats.stats`);
    }

    showInfo(info) {
        this.info = info;
        for(const element of ELEMENTS) {
            this.getStats(element).child("cards").setText(String(info[element]));
        }

        this.scene.tipMode = info.rank === 0;
        this.showTipMode();
    }

    showTipMode() {
        for(const element of ELEMENTS) {
            const stats = this.getStats(element);
            stats.child("tipMode").gotoAndStop(this.scene.tipMode ? "up" : "down");
            stats.child("tipmode_description_txt").setText(this.scene.tipMode ? "On" : "Off");
        }
    }

    openStats(element) {
        if(this.info == null) {
            return;
        }

        this.element = element;
        this.penguins.visible = false;
        this.title.remove();
        this.stats.visible = true;
        this.stats.gotoAndStop(element);
        this.stats.child(`${element}Stats`).gotoAndPlay("show");
    }

    scroll(step, direction) {
        const oldElement = this.element;
        this.element = ELEMENTS[(ELEMENTS.indexOf(oldElement) + step + ELEMENTS.length) % ELEMENTS.length];
        this.stats.gotoAndPlay(oldElement + direction);
        this.stats.child(`${oldElement}Stats`).gotoAndPlay("hide");
        this.stats.child(`${this.element}Stats`).gotoAndPlay("show");
    }

    join() {
        this.stats.visible = false;
        this.penguins.visible = true;
        for(const element of ELEMENTS) {
            removeButton(this.penguins.child(element));
            this.showNinja(element, null);
        }

        this.showNinja(this.element, this.scene.getPlayerName());
        this.scene.joinMatch(this.element);
    }

    showNinja(element, name) {
        this.penguins.child(element).gotoAndStop(name == null ? "loading" : "taken");
        this.penguins.child(NAME_FIELDS[element]).setText(name ?? "");
    }

    showPlayers(ninjas) {
        const others = ELEMENTS.filter((element) => element !== this.element);
        for(const element of others) {
            this.showNinja(element, ninjas.find(({ id }) => id === element)?.name);
        }
    }

    async showMatch(ninjas) {
        this.showPlayers(ninjas);

        const title = this.view.attach("prepareTitle", "prepare", 4);
        title.gotoAndPlay("show");
        playSound(this.scene, "player_select_team");
        playSound(this.scene, "prepare_to_battle");
        await wait(this.scene, 3000);
        stopMusic(this.scene);
    }

    remove() {
        this.view.remove();
    }
}

export function addCloseButton(button, scene) {
    button.setPosition(STAGE_WIDTH - 40, 20);
    button.onRelease = () => scene.closeGame();
    button.onRollOver = () => button.gotoAndStop(2);
    button.onRollOut = () => button.gotoAndStop(1);
    button.onPress = () => button.gotoAndStop(3);
}

function isOverArt(clip) {
    return hitTestPoint(clip, clip.movie.mouse.x, clip.movie.mouse.y);
}

export class SnowLoading {
    constructor(scene, holder, isTusk) {
        this.scene = scene;
        this.view = holder.attach("loadingScreen", "loading", holder.nextLayer);
        this.view.gotoAndStop(isTusk ? 2 : 1);
        this.progress = this.view.child("loading.progressMeter");
        this.waiting = this.view.child("loading.waiting");
        this.waiting.gotoAndStop(1);
        this.showTip(isTusk ? TUSK_TIPS : LOADING_TIPS);
        if(!isTusk) {
            this.showIcon();
        }
    }

    showTip(tips) {
        const [text, shownIcon] = tips[Math.floor(Math.random() * tips.length)];
        this.shownIcon = shownIcon;
        this.view.child("tips").setText(text);
    }

    showIcon() {
        for(const icon of ["icon_tank", "icon_sly", "icon_scrap", "icon_member"]) {
            this.view.child(icon).visible = icon === this.shownIcon;
        }
    }

    async play(loaded) {
        const bar = this.progress.child("bar");
        bar.scaleX = 0.001;
        await tween(this.scene, bar, LOADING_TIME, { scaleX: 1 });
        await loaded;
        this.progress.visible = false;
        this.waiting.play();
        await wait(this.scene, 1000);
    }

    remove() {
        this.view.remove();
    }
}
