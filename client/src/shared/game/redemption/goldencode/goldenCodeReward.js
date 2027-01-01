import { getCardPower, loadCardArt } from "../../scenes/games/cardjitsu/ninjaCards.js";
import { addButton, addCorners, addPart, addShade, openView, playFrames } from "./goldenCodeHelper.js";
import { BELT_COLOURS, CARD_ORIGIN, REWARD_LISTS, SHARED_ATLAS, SNOW_GEM_RANK, TITLE, TITLE_FONT } from "./goldenCodeData.js";
import { showEnd } from "./goldenCodeViews.js";

export function showReward(scene, reward) {
    const list = REWARD_LISTS[reward.choice];
    const view = openView(scene);
    const shade = addShade(scene, view);
    const rewards = scene.add.container(0, 0);
    const header = scene.add.container(0, 0);
    view.add([rewards, header]);

    addPart(scene, rewards, list.panel);
    addPart(scene, header, list.header);
    if(list.item != null) {
        addPart(scene, rewards, list.item + reward.rank);
        addTitle(scene, header, list.titleY, getTitle(reward));
    }

    reward.cards.forEach((id, position) => addCard(scene, rewards, id, list.spots[position]));
    const next = addButton(scene, view, list.next, () => showEnd(scene, scene.getEndPath(reward.choice)));
    addCorners(scene, view, () => scene.leaveRedemption());

    playFrames(scene, list.frames, (frame) => {
        shade.alpha = Math.min(0.5, (frame - 1) / list.shadeSteps);
        rewards.alpha = Math.min(1, Math.max(0, (frame - 3) / 2));
        header.visible = frame >= 5;
        next.visible = frame >= 5;
    });
}

function getTitle({ choice, rank, itemName }) {
    if(choice === "ninja") {
        const colour = BELT_COLOURS[rank - 1];
        const article = /^[AEIOU]/.test(colour) ? "an" : "a";

        return `You are now ${article} ${colour} belt!`;
    }

    if(choice === "snow" && rank === SNOW_GEM_RANK) {
        return "You now have the Snow Gem!";
    }

    if(itemName === "") {
        return "You now have your next Card-Jitsu Saga video!";
    }

    return `You now have the ${itemName}!`;
}

function addTitle(scene, header, y, message) {
    const title = scene.add.text(TITLE.x, y, message, {
        fontFamily: TITLE_FONT,
        fontSize: `${TITLE.size}px`,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: TITLE.stroke,
        letterSpacing: TITLE.spacing
    });
    title.setOrigin(0.5, 0.5);
    header.add(title);

    if(title.width > TITLE.maxWidth) {
        title.setFontSize(TITLE.smallSize);
    }
}

function addCard(scene, rewards, id, { x, y }) {
    const powerColor = getCardPower(scene)[id];
    if(powerColor != null) {
        const outline = scene.add.sprite(x, y, SHARED_ATLAS, "goldencode/powerOutline01");
        outline.setTint(powerColor);
        outline.play(`${SHARED_ATLAS}_power_outline`);
        rewards.add(outline);
    }

    loadCardArt(scene, id, (key) => {
        if(!rewards.active) {
            return;
        }

        const card = scene.add.image(x, y, key);
        card.setOrigin(CARD_ORIGIN.x, CARD_ORIGIN.y);
        rewards.add(card);
    });
}
