import { loadGroups, playMusic, playSound, stopMusic } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { SnowBoard } from "./snowBoard.js";
import { SnowNinja } from "./snowFighters.js";
import { MOVIE_X, TUSK_MAP, wait } from "./snowHelper.js";
import { SnowHud } from "./snowHud.js";
import { SnowPayout } from "./snowPayout.js";
import { addCloseButton, SnowLoading, SnowSelect } from "./snowSelect.js";
import { SnowSteps } from "./snowSteps.js";
import { SnowTimer } from "./snowTimer.js";
import { SnowTips } from "./snowTips.js";
import { SnowSensei, SnowTusk } from "./snowTusk.js";

const BATTLE_ART = ["loading", "battle", "fire", "water", "snow", "effects", "hud", "cards", "payout"];
const SNOWMAN_ART = ["sly", "scrap", "tank", "mountain"];
const TUSK_ART = ["tusk", "tuskhud", "sensei", "tuskwindows"];

export class SnowGame {
    constructor(scene, root) {
        this.scene = scene;
        this.windows = root;
        this.windows.x = MOVIE_X;
        this.fighters = new Map();
        this.queue = [];
        this.isPlaying = false;
        this.isAnimating = false;
        this.element = null;
        this.board = null;
        this.hud = null;
        this.payout = null;
        this.steps = new SnowSteps(this);
        this.select = new SnowSelect(scene, root);
    }

    async receive(packet) {
        if(packet.type === "info") {
            this.info = packet;
            this.select?.showInfo(packet);
            return;
        }

        if(packet.type === "waiting") {
            this.select?.showPlayers(packet.ninjas);
            return;
        }

        this.queue.push(packet);
        this.hurryUp();
        if(this.isPlaying) {
            return;
        }

        this.isPlaying = true;
        while(this.queue.length > 0 && !this.scene.closed) {
            await this.handle(this.queue.shift());
        }

        this.isPlaying = false;
        this.setSpeed(1);
    }

    hurryUp() {
        const isBehind = this.isAnimating && this.queue.some(({ type }) => type === "turn" || type === "play");
        this.setSpeed(isBehind ? 50 : 1);
    }

    setSpeed(speed) {
        this.scene.time.timeScale = speed;
        this.scene.tweens.timeScale = speed;
        this.scene.anims.globalTimeScale = speed;
    }

    async handle(packet) {
        const handlers = {
            match: () => this.startMatch(packet),
            play: () => this.playTurn(packet),
            update: () => this.steps.play(packet.steps),
            turn: () => this.startTurn(),
            tick: () => this.tick(packet),
            options: () => this.showOptions(packet),
            choice: () => this.showChoice(packet.choice)
        };
        await handlers[packet.type]?.();
    }

    // match

    async startMatch({ map, ninjas }) {
        this.element = this.select.element;
        await this.select.showMatch(ninjas);
        this.select.remove();
        this.select = null;

        const isTusk = map === TUSK_MAP;
        const loading = new SnowLoading(this.scene, this.windows, isTusk);
        const loaded = new Promise((resolve) => {
            loadGroups(this.scene, [...BATTLE_ART, ...(isTusk ? TUSK_ART : SNOWMAN_ART), map], resolve);
        });
        await loading.play(loaded);
        playMusic(this.scene, isTusk ? "tusk_music" : "game_music");
        this.board = new SnowBoard(this.scene, map);
        for(const ninja of ninjas) {
            this.fighters.set(ninja.id, new SnowNinja(this.scene, ninja));
        }

        if(isTusk) {
            this.fighters.set("tusk", new SnowTusk(this.scene));
            this.fighters.set("sensei", new SnowSensei(this.scene));
        }

        this.scene.sendReady();
        this.loading = loading;
    }

    async playTurn({ steps }) {
        this.isAnimating = true;
        if(this.loading != null) {
            this.loading.remove();
            this.loading = null;
            addCloseButton(this.windows.attach("btn_close", "close", this.windows.nextLayer), this.scene);
            await wait(this.scene, 1000);
        }

        await this.steps.play(steps);
        this.isAnimating = false;
        if(this.payout == null) {
            this.scene.sendReady();
        }
    }

    showHud() {
        if(this.hud != null) {
            return;
        }

        const { scene, windows, element } = this;
        this.tips = new SnowTips(scene, windows, element);
        this.timer = new SnowTimer(scene, windows, element, () => scene.sendMove("confirm"));
        this.hud = new SnowHud(scene, windows, {
            element: element,
            isMember: this.info.member,
            onCard: (cardId) => scene.sendMove("card", { value: cardId }),
            onRevive: () => scene.sendMove("revive"),
            onReviveInfo: () => this.tips.showReviveInfo()
        });
        this.tips.show("move");
    }

    hideHud() {
        this.board.clearChoices();
        this.hud?.remove();
        this.timer?.remove();
        this.tips?.remove();
        this.windows.child("close")?.remove();
    }

    showPayout(step) {
        stopMusic(this.scene);
        this.payout = new SnowPayout(this.scene, this.windows, step);
    }

    // choosing

    startTurn() {
        const isStanding = !this.fighters.get(this.element).isDown;
        this.isReady = false;
        this.choice = null;
        this.timer.start(isStanding);
        this.hud.setEnabled(true, isStanding);
        if(isStanding && this.hud.hasCards()) {
            this.tips.show("card");
        }
    }

    tick({ seconds }) {
        this.timer.tick(seconds);
        if(seconds === 3 && !this.isReady && !this.fighters.get(this.element).isDown) {
            this.tips.show("confirm");
        }
    }

    showOptions(options) {
        this.board.showOptions(options);
        this.hud.select(options);
        for(const { kind } of options.targets) {
            this.tips.show(kind);
        }
    }

    showChoice(choice) {
        const fighter = this.fighters.get(choice.id);
        if(fighter == null) {
            return;
        }

        this.board.showChoice(fighter, choice);
        if(choice.id === this.element) {
            this.onOwnChoice(choice);
        }
    }

    onOwnChoice(choice) {
        const { ghost, card } = this.choice ?? {};
        const isPlaced = (tile, oldTile) => tile != null && String(tile) !== String(oldTile ?? "");
        if(isPlaced(choice.ghost, ghost) || isPlaced(choice.card, card)) {
            playSound(this.scene, "select_tile");
        }

        if(choice.card != null) {
            this.tips.hide("card");
        }

        this.choice = choice;
        this.isReady = choice.ready;
        if(choice.ready) {
            this.tips.hide("confirm");
            this.hud.setEnabled(false);
        }
    }

    endTurn() {
        this.timer.stop();
        this.board.clearChoices();
        this.hud.setEnabled(false);
    }

    // mouse

    press(pointer) {
        if(this.payout != null || this.hud == null || this.hud.press(pointer)) {
            return;
        }

        const action = this.board.findAction(pointer);
        if(action == null) {
            return;
        }

        this.hideTips(action);
        this.scene.sendMove(action.choice, { x: action.x, y: action.y });
    }

    hideTips({ choice, kind }) {
        if(choice === "target") {
            this.tips.hide("attack", "heal");
            return;
        }

        if(kind === "move") {
            this.tips.hide("move");
        }
    }

    isOverAction(pointer) {
        if(this.payout != null || this.hud == null) {
            return false;
        }

        return this.hud.isOver(pointer) || this.board.findAction(pointer) != null;
    }

    moveMouse() {
        this.payout?.moveMouse();
    }

    releaseMouse() {
        this.payout?.releaseMouse();
    }
}
