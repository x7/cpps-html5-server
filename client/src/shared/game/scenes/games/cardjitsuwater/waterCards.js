import { readCard, showCardArt, showCardFace } from "../cardjitsu/cardjitsuCard.js";

const CARD_WIDTH = 128;
const CARDS_SHOWN = 7;
const TICKS_PER_CARD = 2 * 24;

export class WaterHand {
    constructor(game, holder) {
        this.game = game;
        this.cards = [];
        this.selected = null;
        this.progress = 0;
        this.isMoving = false;

        const background = holder.attach("dynaRect", "background", 0);
        background.width = CARD_WIDTH * (CARDS_SHOWN + 1) + 10;
        background.height = 284;
        background.y = 5;
        this.slider = holder.attach("lib_CardSlider", "slider", 1);
        holder.setPosition(380 - background.width / 2, 425);
    }

    deal(cards) {
        for(const card of cards) {
            this.add(card);
        }
    }

    // a new card pushes the others one place to the right
    add(data) {
        const card = readCard(data);
        card.clip = this.slider.attach("lib_card", `card${card.id}`, card.id + 1);
        card.clip.hitArea = "card.hitarea";
        card.clip.child("card.hitarea").visible = false;
        card.clip.onPress = () => this.select(card);
        showCardFace(card.clip.child("card"), card);
        showCardArt(this.game.scene, card.clip.child("card.mc_art"), card);
        this.lower(card);

        this.cards.unshift(card);
        this.progress = 0;
        if(this.cards.length > CARDS_SHOWN) {
            this.remove(this.cards.pop());
        }

        this.placeCards();
    }

    update() {
        if(this.isMoving) {
            this.progress += 1 / TICKS_PER_CARD;
            this.placeCards();
        }
    }

    placeCards() {
        this.cards.forEach((card, index) => {
            card.clip.x = (index + this.progress) * CARD_WIDTH;
        });
    }

    select(card) {
        if(this.selected === card) {
            return;
        }

        if(this.selected != null) {
            this.lower(this.selected);
        }

        this.selected = card;
        card.clip.gotoAndStop("select");
        card.clip.child("card").gotoAndStop("front");
        this.game.onCardSelected(card);
    }

    lower({ clip }) {
        clip.gotoAndStop("deselect");
        clip.child("card").gotoAndStop("disabled");
    }

    useSelected() {
        this.selected.clip.visible = false;
        this.selected = null;
    }

    remove(card) {
        card.clip.remove();
        if(this.selected === card) {
            this.selected = null;
            this.game.onCardLost();
        }
    }

    lock() {
        this.isMoving = false;
        for(const card of this.cards) {
            card.clip.onPress = null;
            this.lower(card);
        }

        this.selected = null;
    }
}
