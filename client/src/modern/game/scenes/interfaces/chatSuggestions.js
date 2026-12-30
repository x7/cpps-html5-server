import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import chatWords from "../../gamedata/chat/chatWords.json";
import jokes from "../../gamedata/chat/jokes.json";
import safeChatMessages from "../../gamedata/chat/safeChatMessages.json";
import tourMessages from "../../gamedata/chat/tourMessages.json";

const MAX_SUGGESTIONS = 7;
const TEXT_X = 525;
const BOTTOM_ROW_Y = 836;
const ROW_GAP = 44;
const ROW_HEIGHT = 48;
const ROW_PADDING = 32;
const HIDE_DELAY = 100;
const FONT = { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#FFFFFF" };

export function createChatSuggestions(scene, input) {
    const list = {
        scene,
        input,
        endings: getAllEndings(),
        ruler: scene.make.text({ text: "", style: FONT }, false),
        rows: [],
        hovered: false
    };

    input.addEventListener("input", () => showSuggestions(list));
    input.addEventListener("focus", () => showSuggestions(list));
    input.addEventListener("blur", () => scene.time.delayedCall(HIDE_DELAY, hideUnused, [list]));
    scene.events.once("shutdown", () => list.ruler.destroy());
}

function getAllEndings() {
    const lines = [...jokes, ...Object.values(tourMessages)].flatMap((text) => text.split(/\||\.{3}|…/));
    const phrases = [...getPhrases(safeChatMessages), ...lines.map((line) => line.trim())];

    return [...getEndings(phrases), ...chatWords];
}

function getPhrases(messages) {
    return messages.flatMap(({ message, action, menu = [] }) => {
        const sayable = action == null && !message.endsWith("...");

        return [...(sayable ? [message] : []), ...getPhrases(menu)];
    });
}

function getEndings(phrases) {
    const endings = phrases.flatMap((phrase) => {
        const words = phrase.split(" ");

        return words.map((_, idx) => ({ text: words.slice(idx).join(" "), idx }));
    });

    return endings.sort((a, b) => a.idx - b.idx).map((ending) => ending.text);
}

function getNextWords(endings, typed, room) {
    const words = typed.replace(/\s+/g, " ").trimStart().split(" ");
    const found = new Map();

    for(let i = 0; i < words.length; i++) {
        const matches = findWords(endings, words.slice(i).join(" ")).filter((word) => word.length <= room);
        for(const [key, word] of mergeWords(matches)) {
            found.set(key, found.get(key) ?? word);
        }
    }

    const lastWord = words.at(-1);
    const suggestions = [...found.values()].slice(0, MAX_SUGGESTIONS);

    return suggestions.map((word) => {
        const startsPhrase = words.length === 1 && /^[A-Z]/.test(word);

        return startsPhrase ? word : lastWord + word.slice(lastWord.length);
    });
}

function mergeWords(words) {
    const merged = new Map();
    for(const word of words) {
        const key = word.toLowerCase().replace(/[.,!?]+$/, "");
        const known = merged.get(key);
        merged.set(key, known?.length <= word.length ? known : word);
    }

    return merged;
}

function findWords(endings, typed) {
    if(typed === "") {
        return [];
    }

    const text = typed.toLowerCase();
    const wordStart = text.lastIndexOf(" ") + 1;
    const matches = endings.filter((ending) => ending.toLowerCase().startsWith(text));

    return matches.map((ending) => ending.slice(wordStart).split(" ")[0]);
}

function showSuggestions(list) {
    hideSuggestions(list);

    const { scene, input, ruler } = list;
    const typed = input.value;
    const start = typed.slice(0, typed.search(/\S*$/));
    ruler.setText(start);

    const x = TEXT_X - 8 + (start === "" ? 0 : ruler.width) - input.scrollLeft;
    const words = getNextWords(list.endings, typed, input.maxLength - start.length);
    const labels = words.map((word) => scene.add.text(0, 8, word, FONT));
    const width = Math.max(...labels.map((label) => label.width)) + ROW_PADDING;

    list.rows = labels.map((label, idx) => createRow(list, label, x, BOTTOM_ROW_Y - idx * ROW_GAP, width, start));
}

function createRow(list, label, x, y, width, start) {
    const { scene } = list;
    const box = scene.add.nineslice(0, 0, "chatphrase", "chatphrase/suggestion", width, ROW_HEIGHT, 16, 16, 16, 16);
    box.setOrigin(0, 0);
    box.setInteractive({ useHandCursor: true });
    addButtonStates(box, "chatphrase/suggestion");
    label.setX(Math.round((width - label.width) / 2));

    box.on("pointerover", () => {
        list.hovered = true;
    });

    box.on("pointerout", () => {
        list.hovered = false;
        hideUnused(list);
    });

    box.on("pointerup", () => {
        pickWord(list, start + label.text);
    });

    return scene.add.container(x, y, [box, label]);
}

function pickWord({ input }, text) {
    input.value = `${text} `.slice(0, input.maxLength);
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    input.dispatchEvent(new Event("input"));
}

function hideUnused(list) {
    if(!list.hovered && document.activeElement !== list.input) {
        hideSuggestions(list);
    }
}

function hideSuggestions(list) {
    for(const row of list.rows) {
        row.destroy();
    }

    list.rows = [];
    list.hovered = false;
}
