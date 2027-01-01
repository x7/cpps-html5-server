import { loadItemIcon } from "../../../../shared/game/penguin/clothingHelper.js";
import { loadCardArt } from "../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js";
import { getAwardSpots } from "./awardSpots.js";
import { showView } from "./redemptionHelper.js";

const MAX_AWARDS = 8;
const COIN_BAG_SIZE = 126;
const BUTTONS_Y = 693;
const LOWER_BUTTONS_Y = 817;
const COIN_STYLE = { fontFamily: "Arial", fontStyle: "bold", fontSize: "28px", color: "#420611", align: "center" };

const AWARD_TYPES = { item: addItemAward, card: addCardAward, coins: addCoinAward };

export function showEarned(scene, awards) {
    const { spots, size } = getAwardSpots(Math.min(awards.length, MAX_AWARDS));

    scene.earnedGrid.setFrame(`redemption/list${Math.max(spots.length, 1) - 1}`);
    scene.awardGroup.removeAll(true);
    scene.awardRound++;

    spots.forEach((spot, awardIndex) => {
        const { type, value } = awards[awardIndex];
        AWARD_TYPES[type](scene, value, spot, size);
    });

    const merchCount = awards.filter(({ type }) => type !== "coins").length;
    const buttonY = merchCount >= 4 ? LOWER_BUTTONS_Y : BUTTONS_Y;
    scene.anotherButton.y = buttonY;
    scene.playButton.y = buttonY;

    showView(scene, "earned");
}

function addItemAward(scene, itemId, spot, size) {
    const round = scene.awardRound;
    loadItemIcon(scene, itemId, () => addAwardImage(scene, round, spot, size, `icons_large_${itemId}`, `icons/${itemId}`), "icons_large");
}

function addCardAward(scene, cardId, spot, size) {
    const round = scene.awardRound;
    loadCardArt(scene, cardId, (key) => addAwardImage(scene, round, spot, size, key));
}

function addAwardImage(scene, round, spot, size, key, frame) {
    if(round != scene.awardRound || !scene.awardGroup.active) {
        return;
    }

    const icon = scene.add.image(spot.x, spot.y, key, frame);
    icon.setScale(size / Math.max(icon.frame.cutWidth, icon.frame.cutHeight));
    scene.awardGroup.add(icon);
}

function addCoinAward(scene, coins, spot, size) {
    const bag = scene.add.image(0, 0, "redemption", "redemption/coin");
    const label = scene.add.text(0, 8, String(coins), COIN_STYLE);
    label.setOrigin(0.5, 0);

    const award = scene.add.container(spot.x, spot.y, [bag, label]);
    award.setScale(size / COIN_BAG_SIZE);
    scene.awardGroup.add(award);
}
