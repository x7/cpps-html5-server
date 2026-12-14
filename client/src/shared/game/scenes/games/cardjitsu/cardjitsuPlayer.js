import { Card } from "./cardjitsuCard.js";
import { POS_WINS, POS_WINS_OVER, WIN_SPACER, DEPTH_WINS } from "./cardjitsuLayout.js";
import { setDepth } from "./cardjitsuMovie.js";

export class CardPlayer {
    constructor(seat, nickname, color, rank) {
        this.seat = seat;
        this.nickname = nickname;
        this.color = color;
        this.rank = rank;
        this.wins = [];
        this.losses = [];
        this.dealts = [];
        this.pick = null;
        this.dealtSlots = new Array(5).fill(null);
    }

    receiveCard(game, data) {
        const card = new Card(game, data);
        this.dealts.push(card);

        return card;
    }

    findCard(id, pile) {
        return pile.find((card) => card.id === Number(id));
    }

    pickCard(id) {
        const idx = this.dealts.findIndex((card) => card.id === Number(id));
        if(idx < 0) {
            return null;
        }

        this.pick = this.dealts[idx];
        this.dealts.splice(idx, 1);
        for(let i = 0; i < this.dealtSlots.length; i++) {
            if(this.dealtSlots[i]?.id === this.pick.id) {
                this.dealtSlots[i] = null;
            }
        }

        this.lockDealts(true);

        return this.pick;
    }

    cardWin() {
        if(this.pick == null) {
            return;
        }

        this.wins.push(this.pick);
        this.pick = null;
    }

    cardLose() {
        if(this.pick == null) {
            return;
        }

        this.losses.push(this.pick);
        this.pick.destroy();
        this.pick = null;
    }

    showWinCards(winseat, ids) {
        ids.forEach((id, idx) => {
            const card = this.findCard(id, this.wins);
            card?.tweenTo(POS_WINS_OVER[winseat][idx].x, POS_WINS_OVER[winseat][idx].y, 0.5);
        });
    }

    discardWinCard(id) {
        const idx = this.wins.findIndex((card) => card.id === Number(id));
        if(idx < 0) {
            return;
        }

        const card = this.wins[idx];
        this.losses.push(card);
        card.destroy();
        this.wins.splice(idx, 1);
    }

    lockAtrCards(atr) {
        for(const card of this.dealts) {
            if(card.atr === atr) {
                card.disable();
            }
        }
    }

    lockDealts(lock) {
        for(const card of this.dealts) {
            card.lock = lock;
        }
    }

    arrangeWinCards() {
        const counts = { f: 0, w: 0, s: 0 };
        this.wins.forEach((card, idx) => {
            counts[card.atr]++;
            card.setState("thumbnail");

            const pos = POS_WINS[this.seat][card.atr];
            card.tweenTo(pos.x, pos.y + WIN_SPACER * counts[card.atr], 0.5);
            setDepth(card.mc, DEPTH_WINS[this.seat] - idx);
        });
    }
}
