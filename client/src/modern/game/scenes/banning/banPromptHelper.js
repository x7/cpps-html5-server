import banPromptData from "../../gamedata/interfaces/banPrompts.json";
import { getSceneManager } from "../../../main";
import { SCENE_BAN_PROMPT, SCENE_BAN_RULES } from "../sceneNames";

const FIRST_RULE_Y = 184;
const RULE_SPACING = 130;
const DESCRIPTION_OFFSET = 43;

const rulesData = banPromptData.rules;

export function showBanPrompt({ type, hours, onClose }) {
    getSceneManager().launch(SCENE_BAN_PROMPT, { "type": type, "hours": hours, "onClose": onClose });
}

export function getBanPrompt(type) {
    return banPromptData[type];
}

export function getRules() {
    return rulesData;
}

export function getBanText(prompt, hours) {
    if(!prompt.text.includes("%hours%")) {
        return prompt.text;
    }

    if(hours == null) {
        return banPromptData.permanentText;
    }

    return prompt.text.replace("%hours%", hours);
}

export function fitTextToWidth(text, maxWidth) {
    const minFontSize = 16;
    let fontSize = parseInt(text.style.fontSize);

    while(text.width > maxWidth && fontSize > minFontSize) {
        fontSize = fontSize - 1;
        text.setFontSize(fontSize);
    }
}

export function createRuleTexts(scene) {
    rulesData.rules.forEach((rule, position) => {
        const y = FIRST_RULE_Y + position * RULE_SPACING;
        addRuleText(scene, rule.title, "cpBurbankSmallBold", y);
        addRuleText(scene, rule.description, "cpBurbankSmall", y + DESCRIPTION_OFFSET);
    });
}

function addRuleText(scene, text, font, y) {
    const ruleText = scene.add.text(555, y, text, { fontFamily: font, fontSize: "26px", color: "#ffffff" });
    fitTextToWidth(ruleText, 526);
}

export function clickBanPromptButton(scene) {
    const onClose = scene.onClose;
    const opensRules = scene.prompt.opensRules;

    scene.time.delayedCall(0, () => {
        if(opensRules) {
            getSceneManager().stop(SCENE_BAN_PROMPT);
            getSceneManager().launch(SCENE_BAN_RULES, { "onClose": onClose });
            return;
        }

        closePrompt(SCENE_BAN_PROMPT, onClose);
    });
}

export function closeBanRules(scene) {
    const onClose = scene.onClose;

    scene.time.delayedCall(0, () => {
        closePrompt(SCENE_BAN_RULES, onClose);
    });
}

function closePrompt(sceneName, onClose) {
    getSceneManager().stop(sceneName);

    if(onClose != null) {
        onClose();
    }
}
