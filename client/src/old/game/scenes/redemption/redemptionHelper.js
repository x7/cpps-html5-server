import books from "../../gamedata/redemption/books.json";
import { loadItemIcon } from "../../../../shared/game/penguin/clothingHelper.js";
import { getErrorText } from "../error/errorHelper.js";
import { hideInputs, showInputs } from "../inputHelper.js";
import { loadScene } from "../loading/loadingHelper.js";
import { SCENE_SERVER_SELECTION } from "../sceneNames.js";
import { sendBookAnswerPacket, sendBookQuestionPacket, sendRedeemCodePacket } from "../../../network/packets/penguin/redemptionPacket.js";
import { getAwardSpots } from "./awardSpots.js";

export const BLOCKED_CODE_CHARACTERS = /[^A-Za-z0-9]/g;

const MIN_CODE_LENGTH = 8;
const MAX_CODE_LENGTH = 16;
const MIN_ANSWER_LENGTH = 2;
const BOOKS_PER_PAGE = 3;
const MAX_AWARDS = 8;
const COIN_BAG_SIZE = 126;
const BUTTONS_Y = 693;
const LOWER_BUTTONS_Y = 817;

const VIEWS_WITH_TABS = ["start", "enter", "choose"];
const BACK_BUTTON_HEIGHTS = { enter: 895, choose: 887, question: 853 };

export const STYLES = {
    error: { fontFamily: "Arial", fontSize: "36px", color: "#000000", align: "center", wordWrap: { width: 602 } },
    question: { fontFamily: "cpBurbankSmall", fontSize: "36px", color: "#000000", wordWrap: { width: 627 } },
    coins: { fontFamily: "Arial", fontStyle: "bold", fontSize: "28px", color: "#420611", align: "center" }
};

export function showView(scene, name) {
    for(const [viewName, view] of Object.entries(scene.views)) {
        view.visible = viewName == name;
    }

    const backY = BACK_BUTTON_HEIGHTS[name];
    scene.backButton.visible = backY != null;
    scene.backButton.y = backY ?? scene.backButton.y;
    scene.tabs.visible = VIEWS_WITH_TABS.includes(name);
    scene.closeButton.visible = name != "earned";
    scene.bookTab.input.enabled = name != "choose";
    scene.codeTab.input.enabled = name != "enter";
    scene.codeInput.setVisible(name == "enter");
    scene.answerInput.setVisible(name == "question");
}

export function showCodeEntry(scene) {
    showView(scene, "enter");
    clearInput(scene.codeInput);
}

function showBookQuestion(scene) {
    showView(scene, "question");
    clearInput(scene.answerInput);
}

function clearInput(input) {
    input.node.value = "";
    input.node.focus();
}

export function submitCode(scene) {
    const code = scene.codeInput.node.value;
    if(code.length == 0) {
        return;
    }

    if(code.length < MIN_CODE_LENGTH) {
        showError(scene, "redemption_code_too_short");
        return;
    }

    if(code.length > MAX_CODE_LENGTH) {
        showError(scene, "redemption_code_too_long");
        return;
    }

    showWait(scene);
    sendRedeemCodePacket(code.toUpperCase());
}

export function selectBook(scene, slot) {
    scene.bookId = books[scene.bookOffset + slot].id;

    showWait(scene);
    sendBookQuestionPacket(scene.bookId);
}

export function handleBookQuestion(scene, packet) {
    hideWait(scene);

    if(!packet.success) {
        showError(scene, packet.errorKey);
        return;
    }

    const { page, word, line } = packet.question;
    const words = word == 1 ? "word" : "words";

    scene.question = packet.question;
    scene.questionText.setText(`What word is on page ${page}, ${word} ${words} from the left on line ${line}?`);
    showBookQuestion(scene);
}

export function submitAnswer(scene) {
    const answer = scene.answerInput.node.value.toLowerCase();
    if(answer.length < MIN_ANSWER_LENGTH) {
        return;
    }

    showWait(scene);
    sendBookAnswerPacket(scene.bookId, scene.question.id, answer);
}

export function handleRedeemResponse(scene, packet) {
    hideWait(scene);

    if(!packet.success) {
        showError(scene, packet.errorKey);
        return;
    }

    showEarned(scene, packet.awards, packet.coins);
}

function showError(scene, key) {
    scene.errorText.setText(getErrorText(key));
    setModal(scene, scene.errorView, true);
}

export function closeError(scene) {
    setModal(scene, scene.errorView, false);
}

function showWait(scene) {
    setModal(scene, scene.waitView, true);
    scene.spinner.play("redemption_spinner_play");
}

function hideWait(scene) {
    scene.spinner.stop();
    setModal(scene, scene.waitView, false);
}

function setModal(scene, view, visible) {
    view.visible = visible;
    if(visible) {
        hideInputs(scene.game);
        return;
    }

    showInputs(scene.game);
}

function showEarned(scene, itemIds, coins) {
    const awardCount = coins > 0 ? itemIds.length + 1 : itemIds.length;
    const { spots, size } = getAwardSpots(Math.min(awardCount, MAX_AWARDS));

    scene.earnedGrid.setFrame(`redemption/list${Math.max(spots.length, 1) - 1}`);
    scene.awardGroup.removeAll(true);
    scene.awardRound++;

    spots.forEach((spot, awardIndex) => {
        if(awardIndex === itemIds.length) {
            addCoinAward(scene, spot, size, coins);
            return;
        }

        addItemAward(scene, itemIds[awardIndex], spot, size);
    });

    const buttonY = itemIds.length >= 4 ? LOWER_BUTTONS_Y : BUTTONS_Y;
    scene.anotherButton.y = buttonY;
    scene.playButton.y = buttonY;

    showView(scene, "earned");
}

function addItemAward(scene, itemId, spot, size) {
    const round = scene.awardRound;
    loadItemIcon(scene, itemId, () => {
        if(round != scene.awardRound || !scene.awardGroup.active) {
            return;
        }

        const icon = scene.add.image(spot.x, spot.y, `icons_large_${itemId}`, `icons/${itemId}`);
        icon.setScale(size / Math.max(icon.frame.cutWidth, icon.frame.cutHeight));
        scene.awardGroup.add(icon);
    }, "icons_large");
}

function addCoinAward(scene, spot, size, coins) {
    const bag = scene.add.image(0, 0, "redemption", "redemption/coin");
    const label = scene.add.text(0, 8, String(coins), STYLES.coins);
    label.setOrigin(0.5, 0);

    const award = scene.add.container(spot.x, spot.y, [bag, label]);
    award.setScale(size / COIN_BAG_SIZE);
    scene.awardGroup.add(award);
}

export function showBookPage(scene) {
    for(let slot = 0; slot < BOOKS_PER_PAGE; slot++) {
        showBook(scene.bookHolders[slot], scene.bookIcons[slot], books[scene.bookOffset + slot]);
    }

    setArrow(scene.leftArrow, "redemption/arrowLeft", scene.bookOffset > 0);
    setArrow(scene.rightArrow, "redemption/arrowRight", scene.bookOffset + BOOKS_PER_PAGE < books.length);
}

function showBook(holder, cover, book) {
    holder.visible = book != null;
    cover.visible = book != null;
    if(book != null) {
        cover.setFrame(`redemption/book/${book.id}`);
    }
}

function setArrow(arrow, frame, enabled) {
    arrow.setFrame(enabled ? `${frame}On` : frame);
    arrow.input.cursor = enabled ? "pointer" : "default";
}

export function scrollBooks(scene, step) {
    const offset = scene.bookOffset + step * BOOKS_PER_PAGE;
    if(offset < 0 || offset >= books.length) {
        return;
    }

    scene.bookOffset = offset;
    showBookPage(scene);
}

export function closeRedemption(scene) {
    loadScene(scene, SCENE_SERVER_SELECTION, "Loading Content");
}
