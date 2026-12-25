import Phaser from "phaser";
import { getCardPower, loadCardImage } from "../../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js";
import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { addButton, addGreyTexture, playFrames, playSprite, pullBack, SNOW_MOVIE, STAGE_HEIGHT, STAGE_WIDTH, toCanvas, toGrey, tween, wait } from "./snowHelper.js";

const LAST_STAMINA_FRAME = 69;
const CARD_SCALE = 0.6;
const CARD_SLOTS = [-280, -135, 15, 160];
const CARD_Y = -60;
const CARD_DEPTH = 1001;
const CARDS_KEY = `${SNOW_MOVIE.assetKey}cards`;
const SHOW_CASE_Y = -720;

function toHud(x, y) {
    return toCanvas(STAGE_WIDTH / 2 + x, STAGE_HEIGHT + y);
}

class HudCard {
    constructor(scene, x, y, scale, parts) {
        const place = toHud(x, y);
        this.scene = scene;
        this.view = scene.add.container(place.x, place.y, parts);
        this.view.setScale(scale).setDepth(CARD_DEPTH);
        this.isEnabled = false;
        this.isRaised = false;
    }

    setEnabled(isEnabled) {
        this.isEnabled = isEnabled;
        this.showState();
    }

    showState() {}

    moveTo(x, y, scale, time, ease) {
        return tween(this.scene, this.view, time, { ...toHud(x, y), scale: scale }, ease);
    }

    raise(isRaised, loweredY, raisedY, scale) {
        if(this.isRaised === isRaised) {
            return;
        }

        this.isRaised = isRaised;
        tween(this.scene, this.view, 300, { y: toHud(0, isRaised ? raisedY : loweredY).y, scale: scale });
    }

    contains({ x, y }) {
        return this.view.getBounds().contains(x, y);
    }

    async showCase(x, scale, time) {
        this.setEnabled(true);
        this.scene.children.bringToTop(this.view);
        await this.moveTo(x, SHOW_CASE_Y, scale, time, pullBack);
        await wait(this.scene, 1000);
        this.view.destroy();
    }
}

class PowerCard extends HudCard {
    constructor(scene, cardId, x, y, scale) {
        const glow = scene.add.sprite(-11.5, -56.9, CARDS_KEY, "glow/01").setAlpha(0.5);
        const art = scene.add.image(0, 0, "__DEFAULT").setVisible(false);
        super(scene, x, y, scale, [glow, art]);
        this.id = cardId;
        this.glow = glow;
        this.art = art;
        this.colour = getCardPower(scene)[cardId];
        this.artKey = null;
        loadCardImage(scene, `${SNOW_MOVIE.assetKey}power${cardId}`, `assets/interfaces/powercards/cards/${cardId}.webp`, (key) => {
            this.artKey = key;
            this.showState();
        });
    }

    showState() {
        if(!this.view.active) {
            return;
        }

        this.showGlow();
        if(this.artKey != null) {
            const key = this.isEnabled ? this.artKey : addGreyTexture(this.scene, this.artKey);
            this.art.setTexture(key).setOrigin(0.159, 0.318).setScale(0.855).setVisible(true);
        }
    }

    showGlow() {
        if(this.isEnabled) {
            this.glow.setTint(this.colour);
            playSprite(this.glow, "glow", { loop: true });
            return;
        }

        const { red, green, blue } = Phaser.Display.Color.IntegerToColor(this.colour);
        this.glow.stop();
        this.glow.setTint(toGrey(red, green, blue) * 0x010101);
    }
}

class ReviveCard extends HudCard {
    constructor(scene, x, y, scale) {
        const art = scene.add.sprite(0, 0, CARDS_KEY, "revive/01").setScale(0.6);
        super(scene, x, y, scale, [art]);
        this.art = art;
    }

    showState() {
        this.art.stop();
        this.art.setTexture(CARDS_KEY, "revive/01");
        if(this.isEnabled) {
            playSprite(this.art, "revive", { loop: true });
            return;
        }

        const { originX, originY } = this.art;
        this.art.setTexture(addGreyTexture(this.scene, CARDS_KEY, "revive/01")).setOrigin(originX, originY);
    }
}

export class SnowHud {
    constructor(scene, holder, { element, isMember, onCard, onRevive, onReviveInfo }) {
        this.scene = scene;
        this.onCard = onCard;
        this.onRevive = onRevive;
        this.isMember = isMember;
        this.isEnabled = false;
        this.canPlayCards = false;
        this.slots = CARD_SLOTS.map(() => null);
        this.frame = holder.attach(`Bottom_hud_${element}`, "hud", holder.nextLayer);
        this.frame.setPosition(STAGE_WIDTH / 2, STAGE_HEIGHT);
        this.frame.gotoAndStop(1);
        this.frame.child("out_of_cards").visible = false;
        this.stamina = this.frame.child(`stamina_${element}`);
        this.stamina.gotoAndStop(1);
        this.stamina.onEnterFrame = () => this.fillStamina();
        this.staminaTargets = [];
        this.addReviveInfo(onReviveInfo);
        this.dealReviveCard();
    }

    addReviveInfo(onReviveInfo) {
        let lastClick = 0;
        addButton(this.scene, this.frame.child("member_card_info_btn"), () => {
            const now = this.scene.time.now;
            if(now - lastClick >= 500) {
                lastClick = now;
                onReviveInfo();
            }
        });
    }

    async dealReviveCard() {
        this.reviveCard = new ReviveCard(this.scene, 410, 100, 1);
        this.reviveCard.setEnabled(this.isEnabled);
        if(!this.isMember) {
            const { x, y } = toHud(316.9, -135.8);
            this.blocker = this.scene.add.image(x, y, CARDS_KEY, "blocker/01").setDepth(CARD_DEPTH);
        }

        await wait(this.scene, 1000);
        if(!this.removed && this.reviveCard != null) {
            playSound(this.scene, "revive_card_appear");
            this.reviveCard.moveTo(410, 0, 1, 750, "Quad.In");
        }
    }

    // stamina

    updateStamina({ stamina, cycle, card }) {
        const isFull = cycle || card != null || stamina === 0;
        this.staminaTargets.push(isFull ? LAST_STAMINA_FRAME : stamina * 2 + 1);
        if(card != null) {
            this.addCard(card);
        }
    }

    fillStamina() {
        const [target] = this.staminaTargets;
        if(target == null) {
            return;
        }

        if(this.stamina.frame < target) {
            this.stamina.nextFrame();
            return;
        }

        this.staminaTargets.shift();
        if(target === LAST_STAMINA_FRAME) {
            this.stamina.gotoAndStop(1);
        }
    }

    showNoCards() {
        const notice = this.frame.child("out_of_cards");
        if(!notice.visible) {
            notice.visible = true;
            playFrames(this.scene, this.frame, 2, this.frame.totalFrames);
        }
    }

    // cards

    addCard({ id }) {
        const slot = this.slots.indexOf(null);
        if(slot < 0) {
            return;
        }

        const card = new PowerCard(this.scene, id, -this.stamina.x, this.stamina.y, 1);
        this.slots[slot] = card;
        card.setEnabled(this.canPlayCards);
        card.moveTo(CARD_SLOTS[slot], CARD_Y, CARD_SCALE, 300, pullBack);
        playSound(this.scene, "card_earned");
    }

    hasCards() {
        return this.slots.some((card) => card != null);
    }

    findCard(pointer) {
        return this.canPlayCards ? this.slots.find((card) => card?.contains(pointer)) : null;
    }

    isOverReviveCard(pointer) {
        return this.isEnabled && this.isMember && this.reviveCard?.contains(pointer);
    }

    press(pointer) {
        const card = this.findCard(pointer);
        if(card != null) {
            this.onCard(card.id);
            return true;
        }

        if(this.isOverReviveCard(pointer)) {
            this.onRevive();
            return true;
        }

        return false;
    }

    isOver(pointer) {
        return this.findCard(pointer) != null || this.isOverReviveCard(pointer);
    }

    select({ card, revive }) {
        const picked = this.slots.find((other) => other?.id === card);
        for(const other of this.slots) {
            other?.raise(other === picked, CARD_Y, -80, CARD_SCALE);
        }

        if(revive && !this.reviveCard?.isRaised) {
            playSound(this.scene, "card_select");
        }

        this.reviveCard?.raise(revive, 0, -40, 1);
    }

    setEnabled(isEnabled, canPlayCards = isEnabled) {
        this.isEnabled = isEnabled;
        this.canPlayCards = canPlayCards;
        this.reviveCard?.setEnabled(isEnabled);
        for(const card of this.slots) {
            card?.setEnabled(canPlayCards);
        }

        if(!isEnabled) {
            this.select({ card: 0, revive: false });
        }
    }

    playCard(cardId) {
        playSound(this.scene, "card_stinger");
        const slot = this.slots.findIndex((card) => card?.id === cardId);
        if(slot >= 0) {
            this.slots[slot].showCase(-113, 1, 500);
            this.slots[slot] = null;
        }
    }

    showOtherCard(cardId) {
        playSound(this.scene, "card_stinger");
        new PowerCard(this.scene, cardId, -113, SHOW_CASE_Y, 1).showCase(-113, 1, 0);
    }

    playReviveCard() {
        playSound(this.scene, "revive_card_whoosh");
        this.reviveCard?.showCase(0, 1.667, 500);
        this.reviveCard = null;
    }

    showOtherReviveCard() {
        playSound(this.scene, "revive_card_whoosh");
        new ReviveCard(this.scene, -120, SHOW_CASE_Y, 1.667).showCase(-120, 1.667, 0);
    }

    remove() {
        this.removed = true;
        this.frame.remove();
        this.blocker?.destroy();
        for(const card of [...this.slots, this.reviveCard]) {
            card?.view.destroy();
        }
    }
}
