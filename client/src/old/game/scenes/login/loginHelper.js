import { displayError } from "../error/errorHelper.js";
import { ACCOUNT_NOT_ACTIVATE, LOGIN_NO_USERNAME_PROVIDED, LOGIN_USERNAME_TOO_SHORT, LOGIN_NO_PASSWORD_PROVIDED, LOGIN_PASSWORD_TOO_SHORT, LOGIN_USERNAME_NOT_FOUND, LOGIN_INFORMATION_DOESNT_MATCH, SERVER_CONNECTION_FAILED } from "../error/errorTypes.js";
import { MIN_USERNAME_LENGTH, MIN_PASSWORD_LENGTH, getLengthError, toTitleCase, hideInputs, showInputs } from "../inputHelper.js";
import { showLoading, hideLoading, switchScene, loadScene } from "../loading/loadingHelper.js";
import { SCENE_ACTIVATE, SCENE_FORGOT_PASSWORD, SCENE_REDEMPTION, SCENE_SERVER_SELECTION, SCENE_START_SCREEN } from "../sceneNames.js";
import { postApi } from "../../../network/apiHelper.js";
import { connect } from "../../../network/network.js";
import { showSessionExpired } from "../../../network/packets/world/serverShutdownPacket.js";
import { ClientPenguin } from "../../penguin/clientPenguin.js";
import { getColorTint } from "../../penguin/penguin.js";
import { loadClothingTexture } from "../../../../shared/game/penguin/clothingHelper.js";
import { getLoginRequest, rememberLogin } from "../../../../shared/game/login/savedPenguins.js";
import { dropSavedToken } from "../../../../shared/game/login/savedPenguinViews.js";
import { rememberDisplayNames } from "../../../../shared/game/penguin/displayNames.js";
import { PlayerSession } from "../../../../shared/network/playerSession.js";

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
    if(!isLoginFilledIn(scene)) {
        return;
    }

    const username = scene.usernameInput.node.value;
    const password = scene.passwordInput.node.value;
    showLoading(scene, `Logging in ${toTitleCase(username.trim())}`);

    const request = getLoginRequest(scene, username, password, scene.rememberPasswordCheckbox.checked);
    const response = await postApi(scene, request.path, request.body);
    if(response == null) {
        return;
    }

    if(response.errorKey) {
        showLoginError(scene, response);
        return;
    }

    await startSession(scene, response.data);
}

function isLoginFilledIn(scene) {
    const username = scene.usernameInput.node;
    const usernameError = getLengthError(username.value, MIN_USERNAME_LENGTH, LOGIN_NO_USERNAME_PROVIDED, LOGIN_USERNAME_TOO_SHORT);
    if(usernameError) {
        displayError({ key: usernameError, callback: () => username.focus() });
        return false;
    }

    const password = scene.passwordInput.node;
    const passwordError = getLengthError(password.value, MIN_PASSWORD_LENGTH, LOGIN_NO_PASSWORD_PROVIDED, LOGIN_PASSWORD_TOO_SHORT);
    if(passwordError) {
        displayError({ key: passwordError, callback: () => password.focus() });
        return false;
    }

    return true;
}

function showLoginError(scene, { errorKey, data }) {
    if(errorKey == LOGIN_INFORMATION_DOESNT_MATCH) {
        dropSavedToken(scene, SAVED_CLIENT);
    }

    hideLoading(scene, () => {
        displayError({ key: errorKey, replacements: data ?? {}, callback: () => closeLoginError(scene, errorKey) });
    });
}

async function startSession(scene, player) {
    const session = new PlayerSession("old/", showSessionExpired);
    session.start(player);

    const connected = await connect(session.getAccessToken(), player.username).then(() => true, () => false);
    if(!connected) {
        session.stop();
        hideLoading(scene, () => {
            displayError({ key: SERVER_CONNECTION_FAILED });
        });
        return;
    }

    rememberLogin(scene, SAVED_CLIENT.game, player.username, player, scene.rememberMeCheckbox.checked);
    rememberDisplayNames(player);

    const client = ClientPenguin.createClient(player.username);
    client.setColor(player.color);
    client.setId(player.id);
    client.setSession(session);

    switchScene(scene, scene.redemption ? SCENE_REDEMPTION : SCENE_SERVER_SELECTION);
}

export function openForgotPassword(scene) {
    loadScene(scene, SCENE_FORGOT_PASSWORD, "Loading", { username: scene.usernameInput.node.value });
}

function closeLoginError(scene, errorKey) {
    if(errorKey == ACCOUNT_NOT_ACTIVATE) {
        loadScene(scene, SCENE_ACTIVATE, "Loading", {
            username: scene.usernameInput.node.value,
            password: scene.passwordInput.node.value
        });
        return;
    }

    if(errorKey == LOGIN_USERNAME_NOT_FOUND) {
        scene.usernameInput.node.focus();
        return;
    }

    if(errorKey == LOGIN_INFORMATION_DOESNT_MATCH) {
        scene.passwordInput.node.focus();
    }
}

function placeSavedFields(scene, view) {
    const isNewPlayer = view == "newPlayer";
    const isSavedPlayer = view == "player";
    const hasFields = isNewPlayer || isSavedPlayer;

    scene.usernameInput.setVisible(isNewPlayer);
    scene.passwordInput.setVisible(hasFields);
    scene.rememberMeCheckbox.visible = hasFields;
    scene.rememberPasswordCheckbox.visible = hasFields;

    if(isNewPlayer) {
        scene.passwordInput.setPosition(640, 161);
        scene.rememberMeCheckbox.setPosition(544, 218);
        scene.rememberPasswordCheckbox.setPosition(544, 274);
    }

    if(isSavedPlayer) {
        scene.passwordInput.setPosition(796, 215);
        scene.rememberMeCheckbox.setPosition(792, 290);
        scene.rememberPasswordCheckbox.setPosition(792, 346);
    }
}

function setSavedFields(scene, username, password, remember, rememberPassword) {
    scene.usernameInput.node.value = username;
    scene.passwordInput.node.value = password;
    setCheckbox(scene.rememberMeCheckbox, remember);
    setCheckbox(scene.rememberPasswordCheckbox, rememberPassword);

    const input = username ? scene.passwordInput : scene.usernameInput;
    input.node.focus();
}
