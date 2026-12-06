import Phaser from "phaser";
import { displayError } from "../error/errorHelper.js";
import { CREATE_TERMS, CREATE_NAME_MISSING, CREATE_NAME_SHORT, CREATE_PASSWORD_SHORT } from "../error/errorTypes.js";
import { MIN_USERNAME_LENGTH, MIN_PASSWORD_LENGTH, getLengthError, toTitleCase } from "../inputHelper.js";
import { postApi } from "../../../network/apiHelper.js";

const PENGUIN_COLORS = {
    1: 0x003366,
    2: 0x009900,
    3: 0xff3299,
    4: 0x333333,
    5: 0xcc0000,
    6: 0xff6500,
    7: 0xffcc00,
    8: 0x650099,
    9: 0x996600,
    10: 0xff6565,
    11: 0x006600,
    12: 0x0099cc,
    13: 0x8ae302,
    15: 0x02a797
};

const RULES_LANGUAGES = [
    { name: "English", code: "En", buttonX: 1120, buttonY: 814, textX: 1159, textY: 833, termsX: 739.6, termsWidth: 125.3 },
    { name: "Português", code: "Pt", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 806.3, termsWidth: 143.5 },
    { name: "Français", code: "Fr", buttonX: 1094, buttonY: 810, textX: 1124, textY: 828, termsX: 736.9, termsWidth: 215.8 },
    { name: "Español", code: "Es", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 715.3, termsWidth: 188.2 },
    { name: "Dansk", code: "Da", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 751.3, termsWidth: 194.8 },
    { name: "Norsk", code: "No", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 729.3, termsWidth: 112.3 },
    { name: "Svenska", code: "Sv", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 751.8, termsWidth: 154.6 },
    { name: "Suomi", code: "Fi", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 751.7, termsWidth: 121.1 },
    { name: "Türkçe", code: "Fi", buttonX: 1102, buttonY: 810, textX: 1137, textY: 829, termsX: 751.7, termsWidth: 121.1 }
];

export function showCreateView(scene, viewName) {
    for(const name in scene.createViews) {
        scene.createViews[name].visible = name == viewName;
    }

    for(const name in scene.viewInputs) {
        scene.viewInputs[name].forEach((input) => input.setVisible(name == viewName));
    }

    scene.startAgainButton.visible = viewName == "choose" || viewName == "protect";
}

export function startAgain(scene) {
    scene.viewInputs.protect.forEach((input) => input.node.value = "");
    scene.passwordTip.visible = true;
    scene.confirmPasswordTip.visible = true;
    showCreateView(scene, "rules");
}

export function setCheckbox(checkbox, checked) {
    checkbox.checked = checked;
    checkbox.setFrame(checked ? "create/checkboxChecked" : "create/checkbox");
}

export function selectRulesLanguage(scene, idx = 0) {
    const language = RULES_LANGUAGES[idx];
    const button = "create/rulesContinue" + language.code;

    scene.rulesPage.setFrame("create/rulesPage" + language.code);
    scene.rulesContinue.setPosition(language.buttonX, language.buttonY).setFrame(button);
    scene.rulesContinueText.setPosition(language.textX, language.textY).setFrame("create/rulesContinueText" + language.code);
    scene.termsLink.setPosition(language.termsX, scene.termsLink.y).setSize(language.termsWidth, scene.termsLink.height);
    scene.rulesContinueFrame = button;

    scene.languageLabel.setText(language.name);
    scene.languageOptions.visible = false;
}

export function submitRules(scene) {
    const agreed = scene.rulesCheckbox.checked && scene.termsCheckbox.checked;
    setCheckbox(scene.rulesCheckbox, false);
    setCheckbox(scene.termsCheckbox, false);

    if(!agreed) {
        displayError({ key: CREATE_TERMS });
        return;
    }

    scene.agreed = true;
    showCreateView(scene, "choose");
}

export function selectPenguinColor(scene, colorId = 1) {
    const swatch = scene.swatches[colorId];

    scene.penguinColor = colorId;
    scene.swatchSelected.setPosition(swatch.x - 4, swatch.y - 4);
    scene.penguinBodies.forEach((body) => body.setTint(PENGUIN_COLORS[colorId]).setTintMode(Phaser.TintModes.FILL));
}

export function submitChoose(scene) {
    const name = scene.nameInput.node.value;

    const error = getLengthError(name, MIN_USERNAME_LENGTH, CREATE_NAME_MISSING, CREATE_NAME_SHORT);
    if(error) {
        displayError({ key: error });
        return;
    }

    scene.penguinName = name;
    scene.protectName.setText(toTitleCase(name));
    scene.nameInput.node.value = "";
    showCreateView(scene, "protect");
}

export async function submitProtect(scene) {
    const password = scene.passwordInput.node.value;

    const error = getLengthError(password, MIN_PASSWORD_LENGTH, CREATE_PASSWORD_SHORT, CREATE_PASSWORD_SHORT);
    if(error) {
        displayError({ key: error });
        return;
    }

    const response = await postApi(scene, "register", {
        "username": scene.penguinName,
        "password": password,
        "password_confirm": scene.confirmPasswordInput.node.value,
        "email": scene.emailInput.node.value,
        "color": scene.penguinColor,
        "agreed_terms": scene.agreed,
        "agreed_rules": scene.agreed
    });

    if(response == null) {
        return;
    }

    if(response.errorKey) {
        showErrorView(scene, response.data?.field);
        displayError({ key: response.errorKey });
        return;
    }

    scene.almostNotification.setText(`An email has been sent to ${response.data.email} with the next steps to activate your penguin.`);
    showCreateView(scene, "almost");
}

function showErrorView(scene, field) {
    if(field == "terms") {
        showCreateView(scene, "rules");
        return;
    }

    if(field == "name") {
        showCreateView(scene, "choose");
    }
}
