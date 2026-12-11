import { loadItemIcon } from "../../penguin/penguinClothing.js";
import { getErrorText } from "../error/errorHelper.js";
import { hideInputs, showInputs } from "../inputHelper.js";
import { loadScene } from "../loading/loadingHelper.js";
import { SCENE_SERVER_SELECTION } from "../sceneNames.js";
import { sendBookAnswerPacket, sendBookQuestionPacket, sendRedeemCodePacket } from "../../../network/packets/penguin/redemptionPacket.js";

export const BLOCKED_CODE_CHARACTERS = /[^A-Za-z0-9]/g;

const MIN_CODE_LENGTH = 8;
const MAX_CODE_LENGTH = 16;
const MIN_ANSWER_LENGTH = 2;
const BOOKS_PER_PAGE = 3;
const SMALL_THUMB = 112;
const LARGE_THUMB = 160;
const COIN_SIZE = 126;
const BUTTON_Y = 693;
const BUTTON_DROP = 124;

const BOOKS = [
    { clip: 1, id: 1 },
    { clip: 2, id: 2 },
    { clip: 3, id: 4 },
    { clip: 4, id: 6 },
    { clip: 5, id: 7 },
    { clip: 6, id: 8 },
    { clip: 7, id: 9 },
    { clip: 11, id: 14 },
    { clip: 8, id: 10 },
    { clip: 9, id: 11 },
    { clip: 10, id: 12 },
    { clip: 12, id: 15 },
    { clip: 13, id: 16 },
    { clip: 14, id: 17 }
];

const QUESTION_TEXT = "What word is on page %0, %1 %2 from the left on line %3?";
export const HOLDER_OFFSETS = [0, 257.2, 515.2];

const GRID_POSITIONS = [[610, 335], [505, 335], [379, 335], [244, 335], [452, 333], [452, 333], [349, 333], [349, 333]];

const AWARD_SLOTS = [
    [[780.3, 488.1]],
    [[656.8, 488.1], [903.1, 488.1]],
    [[532.8, 488.1], [779.1, 488.1], [1025.4, 488.1]],
    [[412.8, 488.1], [659, 488.1], [905.3, 488.1], [1151.7, 488.1]],
    [[582.7, 458], [780.6, 458], [978.6, 458], [680.7, 658], [878.6, 658]],
    [[582.7, 458], [780.6, 458], [978.6, 458], [582.7, 658], [780.6, 658], [978.6, 658]],
    [[482.7, 458], [680.6, 458], [878.6, 458], [1076.6, 458], [584.7, 658], [782.6, 658], [980.6, 658]],
    [[484.7, 458], [682.6, 458], [880.6, 458], [1078.6, 458], [484.7, 658], [682.6, 658], [880.6, 658], [1078.6, 658]]
];

const VIEWS = {
    start: { tabs: true, back: null, close: true },
    enter: { tabs: true, back: 895, close: true },
    choose: { tabs: true, back: 887, close: true },
    question: { tabs: false, back: 853, close: true },
    earned: { tabs: false, back: null, close: false }
};

export const STYLES = {
    error: { fontFamily: "Arial", fontSize: "36px", color: "#000000", align: "center", wordWrap: { width: 602 } },
    question: { fontFamily: "cpBurbankSmall", fontSize: "36px", color: "#000000", wordWrap: { width: 627 } },
    coins: { fontFamily: "Arial", fontStyle: "bold", fontSize: "27.8px", color: "#420611", align: "center" }
};

export function showView(scene, name) {
    const view = VIEWS[name];
    for(const [key, container] of Object.entries(scene.views)) {
        container.visible = key == name;
    }

    scene.tabs.visible = view.tabs;
    scene.backButton.visible = view.back != null;
    scene.backButton.y = view.back ?? scene.backButton.y;
    scene.closeButton.visible = view.close;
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
    const book = BOOKS[scene.bookOffset + slot];
    scene.bookId = book.id;

    showWait(scene);
    sendBookQuestionPacket(book.id);
}

export function handleBookQuestion(scene, packet) {
    hideWait(scene);

    if(!packet.success) {
        showError(scene, packet.errorKey);
        return;
    }

    const question = packet.question;
    const words = question.word == 1 ? "word" : "words";
    const values = [question.page, question.word, words, question.line];

    scene.question = question;
    scene.questionText.setText(QUESTION_TEXT.replace(/%(\d)/g, (_, idx) => values[idx]));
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

function showEarned(scene, awards, coins) {
    const list = [...awards];
    if(coins > 0) {
        list.push("c" + coins);
    }

    const idx = Math.min(Math.max(list.length - 1, 0), AWARD_SLOTS.length - 1);
    const slots = AWARD_SLOTS[idx];
    const size = list.length > 4 ? LARGE_THUMB : SMALL_THUMB;

    scene.earnedGrid.setFrame(`redemption/list${idx}`);
    scene.earnedGrid.setPosition(GRID_POSITIONS[idx][0], GRID_POSITIONS[idx][1]);
    scene.awardGroup.removeAll(true);
    scene.awardRound++;

    const count = Math.min(list.length, slots.length);
    for(let i = 0; i < count; i++) {
        addAward(scene, list[i], slots[i], size, coins);
    }

    const buttonY = awards.length >= 4 ? BUTTON_Y + BUTTON_DROP : BUTTON_Y;
    scene.anotherButton.y = buttonY;
    scene.playButton.y = buttonY;

    showView(scene, "earned");
}

function addAward(scene, award, pos, size, coins) {
    if(typeof award == "string") {
        addCoinAward(scene, pos, size, coins);
        return;
    }

    const round = scene.awardRound;
    loadItemIcon(scene, award, () => {
        if(round != scene.awardRound || !scene.awardGroup.active) {
            return;
        }

        const icon = scene.add.image(pos[0], pos[1], `icons_large_${award}`, `icons/${award}`);
        const frame = icon.frame;
        icon.setScale(size / Math.max(frame.cutWidth, frame.cutHeight));
        scene.awardGroup.add(icon);
    }, "icons_large");
}

function addCoinAward(scene, pos, size, coins) {
    const bag = scene.add.image(0, 0, "redemption", "redemption/coin");

    const label = scene.add.text(0, 7.7, String(coins), STYLES.coins);
    label.setOrigin(0.5, 0);

    const award = scene.add.container(pos[0], pos[1], [bag, label]);
    award.setScale(size / COIN_SIZE);
    scene.awardGroup.add(award);
}

export function showBookPage(scene) {
    for(let i = 0; i < BOOKS_PER_PAGE; i++) {
        const book = BOOKS[scene.bookOffset + i];
        scene.bookHolders[i].visible = book != null;
        scene.bookIcons[i].visible = book != null;
        if(book != null) {
            scene.bookIcons[i].setFrame(`redemption/bookClip_${book.clip}`);
        }
    }

    setArrow(scene.leftArrow, "redemption/arrowLeft", scene.bookOffset > 0);
    setArrow(scene.rightArrow, "redemption/arrowRight", scene.bookOffset + BOOKS_PER_PAGE < BOOKS.length);
}

function setArrow(arrow, frame, enabled) {
    arrow.setFrame(enabled ? `${frame}On` : frame);
    arrow.input.cursor = enabled ? "pointer" : "default";
}

export function scrollBooks(scene, step) {
    const offset = scene.bookOffset + step * BOOKS_PER_PAGE;
    if(offset < 0 || offset >= BOOKS.length) {
        return;
    }

    scene.bookOffset = offset;
    showBookPage(scene);
}

export function closeRedemption(scene) {
    loadScene(scene, SCENE_SERVER_SELECTION, "Loading Content");
}
