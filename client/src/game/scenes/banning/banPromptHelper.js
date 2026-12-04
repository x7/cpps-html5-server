import banPromptData from "../../gamedata/interfaces/banPrompts.json";
import { getSceneManager } from "../../../main";
import { SCENE_BAN_PROMPT, SCENE_BAN_RULES } from "../sceneNames";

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
    const ruleTops = [184, 314, 444, 571];
    const descriptionOffset = 43;

    for(let i = 0; i < rulesData.rules.length; i++) {
        const rule = rulesData.rules[i];
        addRuleText(scene, rule.title, "cpBurbankSmallBold", ruleTops[i]);
        addRuleText(scene, rule.description, "cpBurbankSmall", ruleTops[i] + descriptionOffset);
    }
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
