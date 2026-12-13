import { displayError } from "../error/errorHelper.js";
import { LOGIN_NO_USERNAME_PROVIDED, LOGIN_USERNAME_TOO_SHORT, LOGIN_NO_PASSWORD_PROVIDED, LOGIN_PASSWORD_TOO_SHORT, LOGIN_USERNAME_NOT_FOUND, LOGIN_INFORMATION_DOESNT_MATCH, SERVER_CONNECTION_FAILED } from "../error/errorTypes.js";
import { MIN_USERNAME_LENGTH, MIN_PASSWORD_LENGTH, getLengthError, toTitleCase, hideInputs, showInputs } from "../inputHelper.js";
import { showLoading, hideLoading, switchScene, loadScene } from "../loading/loadingHelper.js";
import { SCENE_REDEMPTION, SCENE_SERVER_SELECTION, SCENE_START_SCREEN } from "../sceneNames.js";
import { postApi } from "../../../network/apiHelper.js";
import { connect } from "../../../network/network.js";
import { ClientPenguin } from "../../penguin/clientPenguin.js";
import { getColorTint } from "../../penguin/penguin.js";
import { loadClothingTexture } from "../../penguin/penguinClothing.js";
import { getLoginRequest, rememberLogin } from "../../../../shared/game/login/savedPenguins.js";
import { dropSavedToken } from "../../../../shared/game/login/savedPenguinViews.js";
import { rememberDisplayNames } from "../../../../shared/game/penguin/displayNames.js";
import { PlayerSession } from "../../../../shared/network/playerSession.js";

const FIELD_SPOTS = {
    newPlayer: {
        rememberMe: { x: 544, y: 218 },
        rememberPassword: { x: 544, y: 274 },
        password: { x: 640, y: 161 }
    },
    player: {
        rememberMe: { x: 792.3, y: 290.2 },
        rememberPassword: { x: 792.3, y: 346.2 },
        password: { x: 796.5, y: 215 }
    }
};

export const SAVED_CLIENT = {
    game: "old",
    font: "cpCCFaceFrontBoldItalic",
    tint: getColorTint,
    loadTexture: loadClothingTexture,
    placeFields: placeSavedFields,
    setFields: setSavedFields,
    clearPassword: (scene) => {
        scene.passwordInput.node.value = "";
    },
    goToStart: (scene) => loadScene(scene, SCENE_START_SCREEN, "Loading Login Screen")
};

export function setCheckbox(checkbox, checked, over = false) {
    checkbox.checked = checked;
    if(checked) {
        checkbox.setFrame("login/checkboxChecked");
        return;
    }

    checkbox.setFrame(over ? "login/checkboxOver" : "login/checkbox");
}

export function toggleRememberMe(scene) {
    const rememberMe = scene.rememberMeCheckbox;
    setCheckbox(rememberMe, !rememberMe.checked, true);

    if(!rememberMe.checked) {
        setCheckbox(scene.rememberPasswordCheckbox, false);
    }
}

export function toggleRememberPassword(scene) {
    if(scene.rememberPasswordCheckbox.checked) {
        setCheckbox(scene.rememberPasswordCheckbox, false, true);
        return;
    }

    showPrompt(scene, scene.publicPrompt);
}

export function showPrompt(scene, prompt = null) {
    scene.publicPrompt.visible = prompt == scene.publicPrompt;
    scene.savePrompt.visible = prompt == scene.savePrompt;
    if(prompt == null) {
        showInputs(scene.game);
    }

    if(prompt) {
        hideInputs(scene.game);
        scene.children.bringToTop(prompt);
    }

    if(scene.savePrompt.visible) {
        scene.saveBox.play("login_save_box_play");
        return;
    }

    scene.saveBox.stop();
}

export function savePassword(scene) {
    setCheckbox(scene.rememberMeCheckbox, true);
    setCheckbox(scene.rememberPasswordCheckbox, true);
    showPrompt(scene);
}

export async function submitLogin(scene) {
    const username = scene.usernameInput.node;
    const password = scene.passwordInput.node;

    const usernameError = getLengthError(username.value, MIN_USERNAME_LENGTH, LOGIN_NO_USERNAME_PROVIDED, LOGIN_USERNAME_TOO_SHORT);
    if(usernameError) {
        displayError({ key: usernameError, callback: () => username.focus() });
        return;
    }

    const passwordError = getLengthError(password.value, MIN_PASSWORD_LENGTH, LOGIN_NO_PASSWORD_PROVIDED, LOGIN_PASSWORD_TOO_SHORT);
    if(passwordError) {
        displayError({ key: passwordError, callback: () => password.focus() });
        return;
    }

    showLoading(scene, `Logging in ${toTitleCase(username.value.trim())}`);

    const rememberPassword = scene.rememberPasswordCheckbox.checked;
    const request = getLoginRequest(scene, username.value, password.value, rememberPassword);
    const response = await postApi(scene, request.path, request.body);

    if(response == null) {
        return;
    }

    if(response.errorKey == LOGIN_INFORMATION_DOESNT_MATCH) {
        dropSavedToken(scene, SAVED_CLIENT);
    }

    if(response.errorKey) {
        hideLoading(scene, () => {
            displayError({ key: response.errorKey, replacements: response.data ?? {}, callback: () => focusErrorInput(scene, response.errorKey) });
        });
        return;
    }

    const session = new PlayerSession("old/");
    session.start(response.data);

    const connected = await connect(session.getAccessToken()).then(() => true, () => false);
    if(!connected) {
        session.stop();
        hideLoading(scene, () => {
            displayError({ key: SERVER_CONNECTION_FAILED });
        });
        return;
    }

    rememberLogin(scene, SAVED_CLIENT.game, response.data.username, response.data, scene.rememberMeCheckbox.checked);

    rememberDisplayNames(response.data);
    const client = ClientPenguin.createClient(response.data.username);
    client.setColor(response.data.color);
    client.setId(response.data.id);
    client.setSession(session);

    switchScene(scene, scene.redemption ? SCENE_REDEMPTION : SCENE_SERVER_SELECTION);
}

function focusErrorInput(scene, errorKey) {
    if(errorKey == LOGIN_USERNAME_NOT_FOUND) {
        scene.usernameInput.node.focus();
        return;
    }

    if(errorKey == LOGIN_INFORMATION_DOESNT_MATCH) {
        scene.passwordInput.node.focus();
    }
}

function placeSavedFields(scene, view) {
    const spots = FIELD_SPOTS[view];
    scene.usernameInput.setVisible(view == "newPlayer");
    scene.passwordInput.setVisible(spots != null);
    scene.rememberMeCheckbox.visible = spots != null;
    scene.rememberPasswordCheckbox.visible = spots != null;
    
    if(spots == null) {
        return;
    }

    scene.rememberMeCheckbox.setPosition(spots.rememberMe.x, spots.rememberMe.y);
    scene.rememberPasswordCheckbox.setPosition(spots.rememberPassword.x, spots.rememberPassword.y);
    scene.passwordInput.setPosition(spots.password.x, spots.password.y);
}

function setSavedFields(scene, username, password, remember, rememberPassword) {
    scene.usernameInput.node.value = username;
    scene.passwordInput.node.value = password;
    setCheckbox(scene.rememberMeCheckbox, remember);
    setCheckbox(scene.rememberPasswordCheckbox, rememberPassword);

    const input = username ? scene.passwordInput : scene.usernameInput;
    input.node.focus();
}
