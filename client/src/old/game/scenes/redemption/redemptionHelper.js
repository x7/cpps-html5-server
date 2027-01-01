import books from "../../gamedata/redemption/books.json";
import { getErrorText } from "../error/errorHelper.js";
import { hideInputs, showInputs } from "../inputHelper.js";
import { loadScene } from "../loading/loadingHelper.js";
import { showScene } from "../sceneHelper.js";
import { SCENE_CATALOG_TREASURE_BOOK, SCENE_GOLDEN_CODE, SCENE_SERVER_SELECTION } from "../sceneNames.js";
import { sendBookAnswerPacket, sendBookQuestionPacket, sendPickBookItemsPacket, sendPickGoldenRewardPacket, sendRedeemCodePacket } from "../../../network/packets/penguin/redemptionPacket.js";

export const BLOCKED_CODE_CHARACTERS = /[^A-Za-z0-9]/g;

const MIN_CODE_LENGTH = 8;
const MAX_CODE_LENGTH = 16;
const MIN_ANSWER_LENGTH = 2;
const BOOKS_PER_PAGE = 3;

const VIEWS_WITH_TABS = ["start", "enter", "choose"];
const VIEWS_WITHOUT_CLOSE = ["book", "golden", "earned", "puffleName", "puffleAdded", "puffleMax"];
const BACK_BUTTON_HEIGHTS = { enter: 895, choose: 887, question: 853 };

export const STYLES = {
    error: { fontFamily: "Arial", fontSize: "36px", color: "#000000", align: "center", wordWrap: { width: 602 } },
    question: { fontFamily: "cpBurbankSmall", fontSize: "36px", color: "#000000", wordWrap: { width: 627 } }
};

export function showView(scene, name) {
    for(const [viewName, view] of Object.entries(scene.views)) {
        view.visible = viewName == name;
    }

    const backY = BACK_BUTTON_HEIGHTS[name];
    scene.backButton.visible = backY != null;
    scene.backButton.y = backY ?? scene.backButton.y;
    scene.tabs.visible = VIEWS_WITH_TABS.includes(name);
    scene.closeButton.visible = !VIEWS_WITHOUT_CLOSE.includes(name);
    scene.bookTab.input.enabled = name != "choose";
    scene.codeTab.input.enabled = name != "enter";
    scene.codeInput.setVisible(name == "enter");
    scene.answerInput.setVisible(name == "question");
    scene.puffleNameInput.setVisible(name == "puffleName");
}

export function showCodeEntry(scene) {
    showView(scene, "enter");
    clearInput(scene.codeInput);
}

function showBookQuestion(scene) {
    showView(scene, "question");
    clearInput(scene.answerInput);
}

export function clearInput(input) {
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

    scene.code = code.toUpperCase();
    showWait(scene);
    sendRedeemCodePacket(scene.code);
}

export function openTreasureBook(scene, book) {
    showView(scene, "book");
    showScene(SCENE_CATALOG_TREASURE_BOOK, {
        book: book,
        onPicked: (cart) => sendPicks(scene, cart),
        onQuit: () => closeTreasureBook(scene)
    });
}

function closeTreasureBook(scene) {
    scene.sceneManager.stop(SCENE_CATALOG_TREASURE_BOOK);
    showView(scene, "start");
}

function sendPicks(scene, cart) {
    closeTreasureBook(scene);
    showWait(scene);
    sendPickBookItemsPacket(scene.code, cart);
}

export function openGoldenCode(scene, data) {
    showView(scene, "golden");
    scene.goldenRanks = data.ranks ?? scene.goldenRanks;
    showScene(SCENE_GOLDEN_CODE, { ranks: scene.goldenRanks, reward: data.reward });
}

export function closeGoldenCode(scene) {
    scene.sceneManager.stop(SCENE_GOLDEN_CODE);
    showView(scene, "start");
}

export function pickGoldenReward(scene, choice) {
    closeGoldenCode(scene);
    showWait(scene);
    sendPickGoldenRewardPacket(scene.code, choice);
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

export function showError(scene, key) {
    scene.errorText.setText(getErrorText(key));
    setModal(scene, scene.errorView, true);
}

export function closeError(scene) {
    setModal(scene, scene.errorView, false);
}

export function showWait(scene) {
    setModal(scene, scene.waitView, true);
    scene.spinner.play("redemption_spinner_play");
}

export function hideWait(scene) {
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
