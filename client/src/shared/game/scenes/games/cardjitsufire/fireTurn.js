import { playSound } from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";

const TABLET_COUNT = 6;
const FLIP_FRAME = 3;

const HIGHLIGHT_AMOUNT = 0.25;

export class FireTurn {
    constructor(game) {
        this.game = game;
        this.spinner = new FireSpinner(game, game.movie.child("spinner_mc"));
        this.player = null;
        this.spin = 0;
        this.targets = [];
        this.hasFlipped = false;
        this.hasTimedOut = false;
    }

    get canChoose() {
        return this.player === this.game.localPlayer && !this.hasTimedOut;
    }

    start({ seat, spin, targets, hand }) {
        const { game } = this;
        this.player = game.players[seat];
        this.spin = spin;
        this.targets = targets;
        this.hasFlipped = false;
        this.hasTimedOut = false;

        game.board.clear();
        game.stopTimers();
        game.hand.deal(hand);
        for(const player of game.getPlaying()) {
            const isActive = player === this.player;
            player.highlight(isActive);
            player.portrait.setEmotion(isActive ? "thinking" : "waiting");
        }

        game.showStatus(this.getStatusText());
        this.player.timer.start();
        this.spinner.rise(() => this.letChooseTablet());
    }

    stop() {
        this.hasTimedOut = true;
        this.spinner.disable();
    }

    getStatusText() {
        if(this.player === this.game.localPlayer) {
            return getLocaleText("text_start_turn_local");
        }

        return getLocaleText("text_start_turn_remote").replace("%0", this.player.name.toUpperCase());
    }

    letChooseTablet() {
        if(!this.canChoose) {
            return;
        }

        this.spinner.letChoose((tablet) => {
            this.flipTablets(tablet);
            this.game.scene.sendMove("tablet", tablet);
        });
    }

    flipTablets(tablet) {
        if(this.hasFlipped) {
            return;
        }

        this.hasFlipped = true;
        this.spinner.flip(tablet, this.spin);
        this.game.next(() => this.showMoves());
    }

    showMoves() {
        const { board, hand, scene } = this.game;
        const chooseSpace = (space) => {
            hand.show();
            scene.sendMove("space", space);
        };
        board.showMoves(this.targets, this.player.glow.active, this.canChoose ? chooseSpace : null);
    }

    move({ spaces, tablet }) {
        this.game.next(() => this.jump(spaces[this.player.seat]));
        this.flipTablets(tablet);
    }

    jump(space) {
        const oldSpace = this.player.space;
        this.player.space = space;
        this.spinner.sink();
        this.arrangePenguins(space, true);
        this.arrangePenguins(oldSpace, false);
        this.game.next(() => {
            this.game.board.clear();
            this.player.portrait.setEmotion("battling");
        });
    }

    arrangePenguins(space, isNewSpace) {
        const { animations, board } = this.game;
        const players = this.game.getPlayersOn(space);
        const isShared = players.length > 1;
        const stands = board.getStands(space);
        players.forEach(({ penguin }, index) => {
            animations.add(penguin);
            penguin.jumpTo(stands[players.length - 1][index], {
                facing: isShared ? stands[0][0] : null,
                reacts: isShared && isNewSpace,
                onLand: () => animations.delete(penguin)
            });
        });
    }

    chooseOpponent(seats) {
        if(!this.canChoose) {
            return;
        }

        this.game.showStatus(getLocaleText("text_battle_cardjitsu"));
        this.game.popup.chooseOpponent(this.game.getPlayers(seats), (opponent) => this.choose("opponent", opponent.seat));
    }

    chooseElement() {
        if(this.canChoose) {
            this.game.popup.chooseElement((element) => this.choose("element", element));
        }
    }

    choose(choice, value) {
        this.game.popup.close();
        this.player.timer.stop();
        this.game.scene.sendMove(choice, value);
    }
}

class FireSpinner {
    constructor(game, clip) {
        this.game = game;
        this.clip = clip;
        this.clip.visible = false;
    }

    forEachTablet(callback) {
        for(let tablet = 1; tablet <= TABLET_COUNT; tablet++) {
            callback(tablet);
        }
    }

    rise(onRisen) {
        this.clip.visible = true;
        this.clip.gotoAndPlay("rise");
        this.game.playThrough(this.clip, 39);
        this.game.next(() => {
            this.forEachTablet((tablet) => this.clip.child(`tab${tablet}`).gotoAndStop(FLIP_FRAME));
            onRisen();
        });
    }

    letChoose(onChoose) {
        this.clip.gotoAndPlay("select");
        this.forEachTablet((tablet) => {
            this.clip.child(`tablet${tablet}_btn`).onRelease = () => {
                this.disable();
                onChoose(tablet);
            };
        });
    }

    disable() {
        this.forEachTablet((tablet) => {
            const button = this.clip.child(`tablet${tablet}_btn`);
            if(button != null) {
                button.onRelease = null;
                button.visible = false;
            }
        });
    }

    flip(chosenTablet, spin) {
        this.clip.gotoAndStop("flip");
        playSound(this.game.scene, "spinnerFlare");
        this.forEachTablet((tablet) => {
            const turn = (tablet - chosenTablet + TABLET_COUNT) % TABLET_COUNT;
            const clip = this.clip.child(`tab${tablet}`);
            clip.vars.chosen = turn === 0;
            clip.vars.number = (spin - 1 + turn) % TABLET_COUNT + 1;
            clip.gotoAndPlay(FLIP_FRAME);
            this.game.playThrough(clip);
        });
    }

    sink() {
        this.clip.gotoAndPlay("sink");
    }
}

export class FireBoard {
    constructor(game, clip, spaces) {
        this.game = game;
        this.clip = clip;
        this.spaces = spaces;
    }

    getStands(space) {
        return this.spaces[space].stands;
    }

    getStone(space) {
        return this.clip.child(`space${space}.stone_mc`);
    }

    showMoves(targets, colour, onChoose) {
        for(const space of targets) {
            const stone = this.getStone(space);
            stone.gotoAndStop(onChoose == null ? "remote" : "local");
            stone.tint = getHighlight(colour);
            if(onChoose != null) {
                this.letChoose(space, onChoose);
            }
        }
    }

    letChoose(space, onChoose) {
        const { hand } = this.game;
        const button = this.clip.child(`space${space}`);
        button.onRollOver = () => hand.showPlayable(this.getBattleElement(space));
        button.onRollOut = () => hand.show();
        button.onRelease = () => {
            this.clear();
            this.getStone(space).gotoAndStop("remote");
            onChoose(space);
        };
    }

    getBattleElement(space) {
        return this.game.getPlayersOn(space).length > 0 ? null : this.spaces[space].element;
    }

    disable() {
        for(const button of this.clip.children) {
            button.onRollOver = null;
            button.onRollOut = null;
            button.onRelease = null;
        }
    }

    clear() {
        this.disable();
        this.spaces.forEach((info, space) => {
            const stone = this.getStone(space);
            stone.gotoAndStop("normal");
            stone.tint = null;
        });
    }
}

function getHighlight(colour) {
    const channels = [(colour >> 16) & 255, (colour >> 8) & 255, colour & 255];
    const kept = 1 - HIGHLIGHT_AMOUNT;

    return { mult: [kept, kept, kept], add: channels.map((channel) => channel * HIGHLIGHT_AMOUNT) };
}
