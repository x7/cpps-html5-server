import { FireHand } from "./fireCards.js";
import { FireFight } from "./fireFight.js";
import { FirePlayer } from "./firePlayer.js";
import { FireEnding, FirePopup } from "./firePopup.js";
import { FireBoard, FireTurn } from "./fireTurn.js";

const BUBBLE_CHANCE = 1 / 8;
const FIRE_POP_CHANCE = 1 / 240;

export class FireEngine {
    constructor(scene, movie) {
        this.scene = scene;
        this.movie = movie;
        this.players = [];
        this.leftSeats = [];
        this.localPlayer = null;
        this.earnedRank = null;
        this.isOver = false;

        this.steps = [];
        this.animations = new Set();

        this.board = new FireBoard(this, movie.child("board_mc"), scene.ui.board);
        this.hand = new FireHand(scene, movie.child("card_depth_holder"));
        this.popup = new FirePopup(this, movie.child("choose_popup"));
        this.turn = new FireTurn(this);
        this.fight = new FireFight(this);
        this.ending = new FireEnding(this);

        this.status = movie.child("status_mc");
        this.status.gotoAndStop(1);
        movie.child("version_txt").visible = false;
        movie.child("closeBtn").onRelease = () => scene.closeGame();
        this.popup.showLoading(() => this.ending.showEveryoneLeft());
    }

    receive(packet) {
        const { turn, fight, ending } = this;
        const instantHandlers = {
            award: () => {
                this.earnedRank = packet.rank;
            },
            timeout: () => this.stopChoosing(),
            left: () => this.onPlayerLeft(packet.seat),
            close: () => ending.showEveryoneLeft()
        };
        const handlers = {
            start: () => this.onStart(packet.players),
            turn: () => turn.start(packet),
            tablet: () => turn.flipTablets(packet.tablet),
            move: () => turn.move(packet),
            opponents: () => turn.chooseOpponent(packet.seats),
            elements: () => turn.chooseElement(),
            battle: () => fight.start(packet),
            picked: () => fight.showPicked(packet.seat),
            result: () => fight.showResult(packet),
            over: () => ending.showPlace(packet.places[this.scene.seat], this.earnedRank)
        };

        if(this.isOver) {
            return;
        }

        if(instantHandlers[packet.type] != null) {
            instantHandlers[packet.type]();
            return;
        }

        this.steps.push({ run: handlers[packet.type], waits: packet.type !== "picked" });
    }

    update() {
        for(const player of this.players) {
            player.penguin.update();
        }

        this.moveLava();
        while(this.steps.length > 0 && (this.animations.size === 0 || !this.steps[0].waits)) {
            this.steps.shift().run();
        }
    }

    next(run) {
        this.steps.unshift({ run, waits: true });
    }

    playThrough(clip, lastFrame = clip.totalFrames) {
        this.animations.add(clip);
        this.playOnce(clip, lastFrame, () => this.animations.delete(clip));
    }

    playOnce(clip, lastFrame, onEnd) {
        clip.onEnterFrame = () => {
            if(clip.frame >= lastFrame) {
                clip.onEnterFrame = null;
                clip.stop();
                onEnd?.();
            }
        };
    }

    moveLava() {
        if(this.isOver) {
            return;
        }

        if(Math.random() < BUBBLE_CHANCE) {
            playRandomClip(this.movie.child("bubbles"));
        }

        if(Math.random() < FIRE_POP_CHANCE) {
            playRandomClip(this.movie.child("firepops"));
        }
    }

    showStatus(text) {
        this.status.gotoAndPlay(1);

        const glow = this.status.child("holder.glow");
        const content = glow.child("content");
        content.glow = glow.glow;
        content.setText(text);
        this.playOnce(this.status, this.status.totalFrames);
    }

    getPlaying() {
        return this.players.filter((player) => !player.finished);
    }

    getPlayersOn(space) {
        return this.getPlaying().filter((player) => player.space === space);
    }

    getPlayers(seats) {
        const players = this.players.filter((player) => seats.includes(player.seat));

        return players.sort((first, second) => first.position - second.position);
    }

    onStart(players) {
        const { seat: localSeat } = this.scene;
        this.popup.close();
        this.players = players.map((info) => {
            const position = (info.seat - localSeat + players.length) % players.length;

            return new FirePlayer(this, info, position);
        });
        this.localPlayer = this.players[localSeat];
        for(const seat of this.leftSeats) {
            this.players[seat].quit();
        }
    }

    onPlayerLeft(seat) {
        const player = this.players[seat];
        if(player == null) {
            this.leftSeats.push(seat);
            return;
        }

        if(!player.finished) {
            player.quit();
        }
    }

    onTimeUp(player) {
        if(player === this.localPlayer) {
            this.stopChoosing();
        }
    }

    stopChoosing() {
        this.turn.stop();
        this.hand.lock();
        this.board.disable();
        this.popup.close();
    }

    stopTimers() {
        for(const player of this.players) {
            player.timer.stop();
        }
    }

    stop() {
        this.isOver = true;
        this.steps = [];
        this.animations.clear();
        this.stopChoosing();
        for(const player of this.players) {
            player.hide();
        }
    }
}

function playRandomClip(holder) {
    const clip = holder.children[Math.floor(Math.random() * holder.children.length)];
    clip.gotoAndPlay(2);
}
