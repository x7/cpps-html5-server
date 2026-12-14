import { AwardMenu, getFirstAwardMenu } from "./cardjitsuAward.js";
import { BattleController, hasPowerAnim } from "./cardjitsuBattle.js";
import { Clock } from "./cardjitsuClock.js";
import { loadGroups, playSound } from "./cardjitsuHelper.js";
import { POS_DEALTS, POS_PICKS, SCALE_CARD_FLIP } from "./cardjitsuLayout.js";
import { createEmptyMovieClip, getChild, getLocaleText, getNextHighestDepth, gotoAndPlay, loadMovie, setDepth, setText } from "./cardjitsuMovie.js";
import { CardPlayer } from "./cardjitsuPlayer.js";
import { PowerController } from "./cardjitsuPower.js";
import { Sequence } from "./cardjitsuSequence.js";

const HAND_SIZE = 5;
const HELP_DELAY = 500;

export class GameEngine {
    constructor(scene, root) {
        this.scene = scene;
        this.root = root;
        this.state = null;
        this.sequence = new Sequence(scene);
        this.clock = new Clock(scene, this.child("mc_clock"), () => this.handleEvent("onTimeOut"));
        this.battle = new BattleController(scene, this.child("battle_mc"), () => this.handleEvent("onBattleDone"));
        this.power = new PowerController(this, this.sequence, this.child("pows_mc"));
        this.playerList = [];
        this.seatMap = [];
        this.myPlayer = null;
        this.opponent = null;
        this.round = 0;
        this.started = false;
        this.gameOver = false;
        this.helpOn = false;
        this.overData = null;
        this.awardData = null;
        this.award = null;
        this.leaveCalled = false;
        this.dealtTweens = 0;

        const help = this.child("mc_help");
        help.onRollOver = () => this.handleEvent("onHelp");
        help.onRollOut = () => this.handleEvent("offHelp");
        help.onReleaseOutside = help.onRollOut;
        help.onPress = () => {};
        this.child("btn_close").onRelease = () => this.quitGame();

        this.showLoading(true);
        this.changeState("stateInit");
    }

    child(path) {
        return getChild(this.root, path);
    }

    changeState(name) {
        if(this.state != null) {
            this[this.state]("leave");
        }

        this.state = name;
        this[name]("enter");
    }

    handleEvent(event, data) {
        this[this.state](event, data);
    }

    // network

    receive(packet) {
        const handlers = {
            join: () => this.onJoinGame(packet),
            start: () => this.onStartGame(),
            move: () => this.onGameMove(packet),
            over: () => this.handleEvent("onGameOver", packet),
            close: () => this.onCloseGame(packet),
            award: () => {
                this.awardData = { rank: packet.rank };
            }
        };

        handlers[packet.type]?.();
    }

    onJoinGame(packet) {
        if(this.myPlayer != null) {
            return;
        }

        for(const info of packet.players) {
            const player = new CardPlayer(info.seat, info.name, this.scene.getPlayerColor(info.color), info.rank);
            this.playerList.push(player);
            this.seatMap[info.seat] = player;
            if(info.seat === packet.seat) {
                this.myPlayer = player;
            }

            if(info.seat !== packet.seat) {
                this.opponent = player;
            }
        }

        this.updatePlayerNames();
    }

    onStartGame() {
        this.showLoading(false);
        this.changeState("stateServe");
        this.handleEvent("onStartGame");
    }

    onGameMove(packet) {
        const mine = packet.seat === this.myPlayer.seat;
        if(packet.instr === "deal" && !mine) {
            this.handleOpponentDeal(packet.data);
            return;
        }

        if(packet.instr === "pick" && !mine) {
            this.handleOpponentPick(packet.seat, packet.data[0]);
            return;
        }

        this.handleEvent("onGameMove", packet);
    }

    onCloseGame(packet) {
        this.gameOver = true;
        if(!this.leaveCalled) {
            this.scene.quitMessage = `${packet.name} has left the game.`;
        }

        this.leaveGame();
    }

    // states

    stateInit(event) {
        if(event === "enter") {
            this.scene.sendReady();
        }
    }

    stateServe(event, data) {
        if(event === "enter") {
            this.started = true;
            this.round++;
            if(this.round > 1) {
                this.scene.sendMove("deal", 1);
            }

            return;
        }

        if(event === "onStartGame") {
            this.ninjaAnimate("walk");
            return;
        }

        if(event === "onBattleDone") {
            this.ninjaAnimate("ambient");
            this.scene.sendMove("deal", HAND_SIZE);
            return;
        }

        if(event === "onGameMove" && data.instr === "deal") {
            this.receiveDeal(data.data);
            return;
        }

        if(event === "onCardTween") {
            this.dealtTweens++;
            if(this.dealtTweens >= this.dealtCount) {
                this.changeState("stateInput");
            }
        }
    }

    receiveDeal(list) {
        this.dealtTweens = 0;
        this.dealtCount = list.length;
        if(list.length === 0) {
            this.changeState("stateInput");
            return;
        }

        for(const data of list) {
            const card = this.myPlayer.receiveCard(this, data);
            card.createGraphic(this.child("cards_mc"), this.myPlayer.seat, true);
            card.on("picked", () => this.handleEvent("onCardPick", card));
            this.preloadBattle(card);
            this.sequence.addFunction(() => {
                card.on("tweened", () => {
                    card.on("tweened", null);
                    this.handleEvent("onCardTween", card);
                });
                card.tweenToDealtSlots(this.myPlayer.seat, this.myPlayer.dealtSlots, POS_DEALTS[this.myPlayer.seat]);
            });
        }
    }

    stateInput(event, data) {
        if(event === "enter") {
            this.myPlayer.lockDealts(false);
            const block = this.power.queryD();
            if(block != null && block.receiver === this.myPlayer.seat) {
                this.myPlayer.lockAtrCards({ 13: "s", 14: "f", 15: "w" }[block.pow]);
            }

            this.clock.start();
            return;
        }

        if(event === "onCardPick") {
            this.clock.end();
            this.myPlayer.pickCard(data.id);
            this.scene.sendMove("pick", data.id);
            return;
        }

        if(event === "onTimeOut") {
            this.autoPick();
            return;
        }

        if(event === "onGameMove" && data.instr === "pick") {
            this.myPlayer.pick.setState("front", SCALE_CARD_FLIP);
            this.myPlayer.pick.tweenTo(POS_PICKS[data.seat].x, POS_PICKS[data.seat].y, 0.5);
            this.changeState("stateJudge");
            return;
        }

        if(event === "onHelp" || event === "offHelp") {
            this.toggleHelp(event === "onHelp");
            return;
        }

        if(event === "onGameOver") {
            this.setOverData(data);
            return;
        }

        if(event === "leave") {
            gotoAndPlay(this.child("mc_help"), "zero");
            this.helpOn = false;
        }
    }

    autoPick() {
        const card = this.myPlayer.dealts.find((dealt) => !dealt.lock);
        if(card != null) {
            card.onPick();
            return;
        }

        this.scene.sendMove("death", this.opponent.seat);
        this.changeState("stateJudge");
    }

    toggleHelp(show) {
        if(this.helpOn !== !show) {
            return;
        }

        const help = this.child("mc_help");
        gotoAndPlay(help, show ? "down" : "up");
        if(show) {
            setText(getChild(help, "mc_menu.tf_help"), getLocaleText("help"));
        }

        this.helpOn = null;
        this.scene.time.delayedCall(HELP_DELAY, () => {
            this.helpOn = show;
        });
    }

    stateJudge(event, data) {
        if(event === "onGameMove") {
            this.judgeMove(data);
            return;
        }

        if(event === "onBattleDone") {
            this.ninjaAnimate("ambient");
            this.sequence.addFunction(() => this.changeState(this.overData != null ? "stateOver" : "stateServe"));
            return;
        }

        if(event === "onGameOver") {
            this.setOverData(data);
        }
    }

    judgeMove(data) {
        if(data.instr === "judge") {
            this.judge(data.seat, data.cards);
            return;
        }

        if(data.instr === "power") {
            const nextRound = data.pow <= 3 || (data.pow >= 13 && data.pow <= 15);
            this.power.addPow({ owner: data.owner, receiver: data.receiver, pow: data.pow, rems: data.rems, round: nextRound ? this.round + 1 : this.round });
            return;
        }

        if(data.instr === "power1") {
            this.power.updatePostA({ owner: data.owner, receiver: data.receiver, pow: data.pow, round: this.round });
        }
    }

    judge(winseat, cards) {
        this.opponent.pick.update(cards[this.opponent.seat]);
        const win = winseat === -1 ? null : this.seatMap[winseat].pick;
        if(win != null) {
            this.preloadBattle(win);
        }

        this.sequence.addDelay(1000);
        this.sequence.addFunction(() => this.opponent.pick.flip(0.25));
        this.sequence.addDelay(500);
        this.power.doPowPreJudge();

        const winner = winseat === -1 ? null : this.seatMap[winseat];
        for(const player of [this.myPlayer, this.opponent]) {
            this.sequence.addFunction(() => {
                if(player === winner) {
                    player.cardWin();
                    return;
                }

                player.cardLose();
            });
        }

        this.power.doPowPostJudge();
        if(winner != null) {
            this.sequence.addFunction(() => winner.arrangeWinCards());
        }

        this.sequence.addFunction(() => this.ninjaBattle(win, winseat));
    }

    setOverData(data) {
        this.gameOver = true;
        this.overData = { winseat: data.winseat, ids: data.ids };
        if(data.ids.length === 0) {
            this.sequence.addFunction(() => this.changeState("stateOver"));
        }
    }

    stateOver(event) {
        if(event !== "enter") {
            return;
        }

        this.clock.end();
        this.scene.stopMusic();
        playSound(this.scene, "end_sfx");
        const { winseat, ids } = this.overData;
        const winner = this.seatMap[winseat];
        if(ids.length !== 0) {
            this.sequence.addFunction(() => winner.showWinCards(winseat, ids));
            this.sequence.addDelay(1000);
        }

        if(ids.length === 0) {
            winner.pick?.terminate();
        }

        this.sequence.addFunction(() => this.ninjaAnimate("tie", null, true));
        this.sequence.addDelay(2500);

        let text = `${winner.nickname} ${getLocaleText("win")}`;
        if(ids.length === 0) {
            const loser = winner === this.myPlayer ? this.opponent : this.myPlayer;
            text = getLocaleText("sudden_death").replace("%0", loser.nickname) + ", \n" + text;
        }

        this.sequence.addFunction(() => this.scene.showMessage(text, () => this.leaveGame()));
    }

    stateAward(event) {
        if(event !== "enter") {
            return;
        }

        const holder = createEmptyMovieClip(this.root, "mc_award", getNextHighestDepth(this.root));
        loadMovie(holder, "award");
        this.award = new AwardMenu(this, getChild(holder, "menus"), this.awardData.rank);
        this.award.loadMenu(getFirstAwardMenu(this.awardData.rank));
    }

    onAwardMenuClick() {
        this.award?.handleClick();
    }

    // opponent

    handleOpponentDeal(list) {
        for(const data of list) {
            const card = this.opponent.receiveCard(this, data);
            card.createGraphic(this.child("cards_mc"), this.opponent.seat, false);
            this.sequence.addFunction(() => card.tweenToDealtSlots(this.opponent.seat, this.opponent.dealtSlots, POS_DEALTS[this.opponent.seat]));
        }
    }

    handleOpponentPick(seat, id) {
        const card = this.opponent.pickCard(id);
        if(card == null) {
            return;
        }

        card.setState("back", SCALE_CARD_FLIP);
        card.tweenTo(POS_PICKS[seat].x, POS_PICKS[seat].y, 0.5);
    }

    // battles

    preloadBattle(card) {
        if(hasPowerAnim(card.type)) {
            loadGroups(this.scene, ["pow_" + card.type], () => {});
        }
    }

    ninjaAnimate(name, seat, noTieSfx) {
        this.battle.animate(seat, name, noTieSfx);
        for(const player of [this.myPlayer, this.opponent]) {
            this.battle.setColor(player);
            this.battle.setBeltColor(player);
        }
    }

    ninjaBattle(win, seat) {
        if(win == null) {
            this.ninjaAnimate("tie");
            return;
        }

        if(win.pow === 0 || !hasPowerAnim(win.type)) {
            this.ninjaAnimate(win.atr, seat);
            return;
        }

        loadGroups(this.scene, ["pow_" + win.type], () => this.ninjaAnimate("pow_" + win.type, seat));
    }

    // misc

    bringCardToFront(mc) {
        setDepth(mc, getNextHighestDepth(mc.parent));
    }

    playMovie(mc, frame) {
        gotoAndPlay(mc, frame);
    }

    updatePlayerNames() {
        this.seatMap.forEach((player, seat) => {
            setText(this.child("tf_name" + seat), player.nickname.toUpperCase());
        });
    }

    showLoading(show) {
        this.child("loading_mc").visible = show;
    }

    quitGame() {
        if(!this.started || this.gameOver) {
            this.leaveGame();
            return;
        }

        this.scene.askQuit(() => this.leaveGame());
    }

    leaveGame() {
        this.clock.terminate();
        if(this.awardData != null && !this.leaveCalled) {
            this.leaveCalled = true;
            this.changeState("stateAward");
            return;
        }

        this.leaveCalled = true;
        this.sequence.cancel();
        this.scene.closeGame();
    }
}
