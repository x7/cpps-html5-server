import { Card } from "./cardjitsuCard.js";
import { getWinningCardSpot, getWinPileDepth, getWinPileSpot } from "./cardjitsuLayout.js";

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
        const index = this.dealts.findIndex((card) => card.id === Number(id));
        if(index < 0) {
            return null;
        }

        this.pick = this.dealts[index];
        this.dealts.splice(index, 1);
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
        ids.forEach((id, index) => {
            const spot = getWinningCardSpot(winseat, index);
            this.findCard(id, this.wins)?.tweenTo(spot.x, spot.y, 0.5);
        });
    }

    discardWinCard(id) {
        const index = this.wins.findIndex((card) => card.id === Number(id));
        if(index < 0) {
            return;
        }

        const card = this.wins[index];
        this.losses.push(card);
        card.destroy();
        this.wins.splice(index, 1);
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
        this.wins.forEach((card, index) => {
            counts[card.atr]++;
            card.setState("thumbnail");

            const spot = getWinPileSpot(this.seat, card.atr, counts[card.atr]);
            card.tweenTo(spot.x, spot.y, 0.5);
            card.mc.setLayer(getWinPileDepth(this.seat, index));
        });
    }
}
