import { readCard, showCardFace } from "../cardjitsu/cardjitsuCard.js";
import { loadCardGroups } from "../cardjitsu/cardjitsuHelper.js";

const HAND_SIZE = 5;

export class FireHand {
    constructor(scene, holder) {
        this.scene = scene;
        this.cards = [];
        this.clips = Array.from({ length: HAND_SIZE }, (empty, slot) => holder.child(`card${slot}`));
        for(const clip of this.clips) {
            clip.hitArea = "artwork.hitarea_mc";
            clip.child("flame_icon").visible = false;
            clip.child("artwork.hitarea_mc").visible = false;
        }

        this.clips.at(-1).child("artwork.hitarea_mc").gotoAndStop("big");
        this.hide();
    }

    deal(cards) {
        this.cards = cards.map(readCard);
        this.show();
    }

    show() {
        this.showPlayable(null);
    }

    showPlayable(element) {
        for(const card of this.cards) {
            const clip = this.clips[card.id];
            showFace(this.scene, clip, card);
            if(element != null && card.atr !== element) {
                showDisabled(clip);
            }
        }
    }

    hasElement(element) {
        return this.cards.some((card) => card.atr === element);
    }

    getPlayable(element) {
        return this.hasElement(element) ? this.cards.filter((card) => card.atr === element) : this.cards;
    }

    letChoose(element, onChoose) {
        this.showPlayable(this.hasElement(element) ? element : null);
        for(const card of this.getPlayable(element)) {
            this.clips[card.id].onRelease = () => onChoose(card);
        }
    }

    lock() {
        for(const clip of this.clips) {
            clip.onRelease = null;
        }
    }

    remove(card) {
        this.lock();
        this.cards = this.cards.filter((other) => other.id !== card.id);
        this.clips[card.id].visible = false;
    }

    hide() {
        this.lock();
        for(const clip of this.clips) {
            clip.visible = false;
        }
    }
}

export function showFace(scene, clip, card) {
    const artwork = clip.child("artwork");
    artwork.gotoAndStop("front");
    artwork.child("mc_glow").gotoAndPlay("glow_on");
    showCardFace(artwork, card);

    clip.card = card;
    clip.visible = true;
    clip.child("battle_anim").visible = false;
    showIcon(scene, clip);
}

export function showBack(clip) {
    const artwork = clip.child("artwork");
    artwork.gotoAndStop("back");
    clip.card = null;
    clip.visible = true;
}

function showDisabled(clip) {
    const artwork = clip.child("artwork");
    artwork.gotoAndStop("disabled");
    artwork.child("mc_glow").visible = false;
}

function showIcon(scene, clip) {
    const iconName = `icon_${clip.card.type}`;
    const art = clip.child("artwork.mc_art");
    if(art.sprite === iconName) {
        art.visible = true;
        return;
    }

    art.visible = false;
    const { card } = clip;
    loadCardGroups(scene, [iconName], () => {
        if(clip.card === card) {
            art.load(iconName);
            art.visible = true;
        }
    });
}
