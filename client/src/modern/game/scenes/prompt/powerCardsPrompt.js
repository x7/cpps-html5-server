import Phaser from "phaser";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import { createPowerOutline, getCardPower, loadCardImage, preloadCardPower } from "../../../../shared/game/scenes/games/cardjitsu/ninjaCards";
import { SCENE_POWER_CARDS_PROMPT } from "../sceneNames";
import { GamePromptScene } from "./gamePrompt";
import { addPromptCover, addQuestionButtons, closePrompt } from "./promptHelper.js";

const CARD_SCALE = 2.714;
const CARD_ART_SCALE = 0.3044;

const CARD_SPOTS = [
    { x: 525.5, y: 271.3, angle: -15 },
    { x: 676.5, y: 207.2, angle: 0 },
    { x: 832.4, y: 225.5, angle: 15 }
];

export class PowerCardsPromptScene extends GamePromptScene {
    constructor() {
        super(SCENE_POWER_CARDS_PROMPT);
    }

    init(data) {
        super.init(data);
        this.cards = data.cards;
        this.promptType = data.cards == null ? "question" : "ok";
    }

    preloadContent() {
        super.preloadContent();

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "powercards",
            paths: ["assets/interfaces/powercards/powercards.json"]
        });

        preloadCardPower(this);
    }

    createContent() {
        const gotCards = this.cards != null;
        addPromptCover(this);

        // powercardsBg
        const powercardsBg = this.add.image(348, 111, "powercards", gotCards ? "powercards/getBg" : "powercards/buyBg");
        powercardsBg.setOrigin(0, 0);

        // powercardsMessage
        const powercardsMessage = this.add.text(gotCards ? 755 : 765, gotCards ? 557 : 550, this.promptMessage, {
            fontFamily: "cpBurbankSmall",
            fontSize: "32px",
            color: "#ffffff",
            align: "center",
            wordWrap: { width: 680 }
        });
        powercardsMessage.setOrigin(0.5, 0.5);

        // powercardsClose
        const powercardsClose = this.add.image(1112, 166, "powercards", "powercards/close");
        powercardsClose.setInteractive({ useHandCursor: true });
        addButtonStates(powercardsClose, "powercards/close");
        powercardsClose.on("pointerup", () => closePrompt(this));

        this.cardPower = getCardPower(this);
        this.cards?.forEach((cardId, idx) => this.addCard(cardId, CARD_SPOTS[idx]));
        addQuestionButtons(this, gotCards ? 617 : 628);
        this.sceneManager.sendToTop(this.scene.key);
    }

    addCard(cardId, spot) {
        const card = this.add.container(spot.x, spot.y);
        card.setScale(CARD_SCALE);
        card.setAngle(spot.angle);
        this.addOutline(card, cardId);

        loadCardImage(this, "powercard_" + cardId, `assets/interfaces/powercards/cards/${cardId}.webp`, (key) => {
            if(!this.sys.isActive()) {
                return;
            }

            const art = this.add.image(-9.46, -8.66, key);
            art.setOrigin(0, 0);
            art.setScale(CARD_ART_SCALE);

            const badge = this.add.image(61.25, 68.95, "powercards", "powercards/memberBadge");
            badge.setOrigin(0, 0);
            badge.setScale(1 / CARD_SCALE);
            card.add([art, badge]);
        });
    }

    addOutline(card, cardId) {
        const color = this.cardPower[cardId];
        if(color == null) {
            return;
        }

        const outline = this.add.sprite(-8.6, -7.99, "powercards", "powercards/powerOutline01");
        outline.setOrigin(0, 0);
        outline.setScale(CARD_ART_SCALE);
        outline.setTint(color);
        outline.setTintMode(Phaser.TintModes.FILL);
        outline.play(createPowerOutline(this, "powercards"));
        card.add(outline);
    }
}
