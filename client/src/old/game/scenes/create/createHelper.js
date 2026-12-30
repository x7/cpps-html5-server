import Phaser from "phaser";
import { displayError } from "../error/errorHelper.js";
import { CREATE_TERMS, CREATE_NAME_MISSING, CREATE_NAME_SHORT } from "../error/errorTypes.js";
import { MIN_USERNAME_LENGTH, getLengthError, toTitleCase } from "../inputHelper.js";
import { getPasswordError } from "../../../../shared/game/register/passwordRules.js";
import { postApi } from "../../../network/apiHelper.js";
import { getColorTint } from "../../penguin/penguin.js";
import { loadScene } from "../loading/loadingHelper.js";
import { SCENE_ACTIVATE } from "../sceneNames.js";

const RULES_LANGUAGES = [
    { name: "English", art: "En", termsX: 740, termsWidth: 125 },
    { name: "Português", art: "Pt", termsX: 806, termsWidth: 144 },
    { name: "Français", art: "Fr", termsX: 737, termsWidth: 216 },
    { name: "Español", art: "Es", termsX: 715, termsWidth: 188 },
    { name: "Dansk", art: "Da", termsX: 751, termsWidth: 195 },
    { name: "Norsk", art: "No", termsX: 729, termsWidth: 112 },
    { name: "Svenska", art: "Sv", termsX: 752, termsWidth: 155 },
    { name: "Suomi", art: "Fi", termsX: 752, termsWidth: 121 },
    { name: "Türkçe", art: "Fi", termsX: 752, termsWidth: 121 }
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

export function selectRulesLanguage(scene, name) {
    const language = RULES_LANGUAGES.find((option) => option.name === name);
    scene.rulesContinueFrame = `create/rulesContinue${language.art}`;

    scene.rulesPage.setFrame(`create/rulesPage${language.art}`);
    scene.rulesContinue.setFrame(scene.rulesContinueFrame);
    scene.rulesContinueText.setFrame(`create/rulesContinueText${language.art}`);

    const buttonCenter = scene.rulesContinue.getCenter();
    scene.rulesContinueText.setPosition(buttonCenter.x, buttonCenter.y);
    scene.termsLink.setPosition(language.termsX, scene.termsLink.y);
    scene.termsLink.setSize(language.termsWidth, scene.termsLink.height);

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
    scene.penguinBodies.forEach((body) => body.setTint(getColorTint(colorId)).setTintMode(Phaser.TintModes.FILL));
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
    const confirmPassword = scene.confirmPasswordInput.node.value;

    const error = getPasswordError(password, confirmPassword);
    if(error) {
        displayError({ key: error });
        return;
    }

    const response = await postApi(scene, "register", {
        "username": scene.penguinName,
        "password": password,
        "password_confirm": confirmPassword,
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
    scene.resendText.visible = response.data.email_sent;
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

export function openActivatePage(scene) {
    loadScene(scene, SCENE_ACTIVATE, "Loading", {
        username: scene.penguinName,
        password: scene.passwordInput.node.value,
        email: scene.emailInput.node.value
    });
}

export function openSafetyPage() {
    window.open("/safety/", "_blank");
}
