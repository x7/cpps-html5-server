import { readCard } from "../cardjitsu/cardjitsuCard.js";
import { raiseText } from "../cardjitsu/suitDialogs.js";
import { playSound } from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { showBack, showFace } from "./fireCards.js";
import { mixColours } from "./fireHelper.js";

const ORANGE = 0xff9600;
const ELEMENT_NAMES = { f: "fire", w: "water", s: "snow" };

const RESULTS = {
    lost: { message: "text_battle_lost_energy", emotion: "ouch", energy: "-1" },
    tied: { message: "text_battle_tie", emotion: "waiting", energy: "+0" },
    won: { message: "text_battle_won_neutral", emotion: "happy", energy: "+0" },
    wonEnergy: { message: "text_battle_won_energy", emotion: "happy", energy: "+1" }
};

export class FireFight {
    constructor(game) {
        this.game = game;
        this.table = new FireTable(game);
    }

    start({ seats, element }) {
        const { game } = this;
        const fighters = game.getPlayers(seats);
        game.popup.close();
        game.stopTimers();
        this.table.start(fighters, element);
        for(const player of fighters) {
            player.timer.start();
            player.portrait.setEmotion("battling");
        }

        if(fighters.includes(game.localPlayer)) {
            this.letChooseCard(element);
        }
    }

    letChooseCard(element) {
        const { hand, popup } = this.game;
        const pickCard = (card) => this.pickCard(card);
        this.game.showStatus(getLocaleText(`text_battle_${ELEMENT_NAMES[element] ?? "cardjitsu"}`));
        hand.letChoose(element, pickCard);
        popup.chooseCard(hand.getPlayable(element), pickCard);
    }

    pickCard(card) {
        const { hand, localPlayer, popup, scene } = this.game;
        popup.close();
        localPlayer.timer.stop();
        hand.remove(card);
        this.table.showCard(localPlayer, card);
        scene.sendMove("card", card.id);
    }

    showPicked(seat) {
        const player = this.game.players[seat];
        player.timer.stop();
        if(player !== this.game.localPlayer) {
            this.table.showBack(player);
        }
    }

    showResult({ battle, element, seats, cards, energies, results, places }) {
        const { game } = this;
        game.stopChoosing();
        game.stopTimers();
        seats.forEach((seat, index) => {
            const player = game.players[seat];
            this.showFighterResult(player, readCard(cards[index]), energies[index], results[index]);
            this.table.showResult(player, results[index], battle, element);
        });
        game.next(() => this.finish(places));
    }

    showFighterResult(player, card, energy, result) {
        const { hand, localPlayer, scene } = this.game;
        const { message, emotion } = RESULTS[result];
        this.table.showCard(player, card);
        player.portrait.setEnergy(energy);
        player.portrait.setEmotion(emotion);
        if(result === "tied") {
            playSound(scene, "tie", { volume: 0.5 });
        }

        if(player === localPlayer) {
            hand.remove(card);
            this.game.showStatus(getLocaleText(message));
            this.game.playThrough(this.game.status);
        }
    }

    finish(places) {
        const { game } = this;
        this.table.clear();
        for(const player of game.getPlaying()) {
            const place = places[player.seat];
            if(place > 0) {
                player.finish(place);
            }
        }

        if(game.localPlayer.finished) {
            game.hand.hide();
            return;
        }

        game.scene.sendReady();
    }
}

class FireTable {
    constructor(game) {
        this.game = game;
        this.slots = new Map();
        this.isCardJitsu = false;
        this.frames = [...game.movie.child("battleFrame_depth_holder").children];
        this.cards = [...game.movie.child("battleCard_depth_holder").children];
        this.cards[0].child("flame_icon").x = -75;
        for(const clip of this.cards) {
            raiseText(clip.child("flame_icon.amount_txt"));
        }

        this.clear();
    }

    start(fighters, element) {
        this.clear();
        this.isCardJitsu = element === "";
        const opponents = fighters.filter((player) => !player.isLocal);
        this.placeOpponents(opponents.length);
        for(const player of fighters) {
            const slot = opponents.indexOf(player) + 1;
            const frame = this.frames[slot];
            this.slots.set(player, slot);
            frame.visible = true;
            frame.child("outline").setTint(mixColours(0xffffff, player.glow.active, 0.65));
            frame.child("symbol").gotoAndStop(this.getSymbol(player, element));
        }
    }

    placeOpponents(count) {
        const gap = count === 2 ? 140 : 130;
        const middleSlot = (count + 1) / 2;
        for(const [local, ...others] of [this.frames, this.cards]) {
            others.forEach((clip, index) => {
                clip.y = local.y + (index + 1 - middleSlot) * gap;
            });
        }
    }

    getSymbol(player, element) {
        if(this.isCardJitsu) {
            return "cardjitsu";
        }

        return player.isLocal && !this.game.hand.hasElement(element) ? `no-${element}` : element;
    }

    getCard(player) {
        return this.cards[this.slots.get(player)];
    }

    showBack(player) {
        showBack(this.getCard(player));
    }

    showCard(player, card) {
        showFace(this.game.scene, this.getCard(player), card);
    }

    showResult(player, result, battle, element) {
        const clip = this.getCard(player);
        const flame = clip.child("flame_icon");
        flame.visible = true;
        flame.child("amount_txt").setText(RESULTS[result].energy);
        flame.child("ring.fill").setTint(mixColours(ORANGE, player.glow.active, 0.65));

        const isWatching = !this.slots.has(this.game.localPlayer);
        const animationName = result === "tied" ? "blank_anim" : `${isWatching ? "bt" : battle}-${element}`;
        this.playAnimation(clip, animationName, result === "lost", this.isCardJitsu && player.isLocal);
    }

    playAnimation(clip, name, isLoser, isFlipped) {
        const holder = clip.child("battle_anim");
        holder.gotoAndStop(name);
        holder.visible = isLoser;

        const animation = holder.child("anim");
        animation.gotoAndPlay(1);
        this.game.playThrough(animation);
        if(!isLoser) {
            return;
        }

        if(isFlipped) {
            animation.scaleX *= -1;
            animation.x = clip.child("artwork.hitarea_mc").width - animation.x;
        }

        this.burnCard(clip, name);
    }

    burnCard(clip, name) {
        const mask = clip.child("battle_mask");
        mask.gotoAndStop(name);
        mask.child("mask").gotoAndPlay(1);
        clip.child("artwork").setMask(mask.child("mask"));
        clip.setLayer(clip.parent.nextLayer);
    }

    clear() {
        this.slots.clear();
        for(const clip of [...this.frames, ...this.cards]) {
            clip.visible = false;
        }

        for(const clip of this.cards) {
            clip.child("artwork").setMask(null);
            clip.child("artwork.hitarea_mc").visible = false;
            clip.child("flame_icon").visible = false;
            clip.child("battle_anim").gotoAndStop(1);
            clip.child("battle_mask").gotoAndStop(1);
        }
    }
}
