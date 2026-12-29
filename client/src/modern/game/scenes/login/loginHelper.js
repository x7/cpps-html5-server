import { connect } from "../../../network/network.js";
import { showSessionExpired } from "../../../network/packets/world/serverShutdownPacket.js";
import { ClientPenguin } from "../../penguin/clientPenguin.js";
import { rememberDisplayNames } from "../../../../shared/game/penguin/displayNames.js";
import { displayError } from "../error/errorHelper";
import { ACCOUNT_NOT_ACTIVATE, FAILED_TO_CONNECT_TO_SERVER, USERNAME_DENIED, LOGIN_NO_USERNAME_PROVIDED, LOGIN_NO_PASSWORD_PROVIDED, LOGIN_INFORMATION_DOESNT_MATCH } from "../error/errorTypes";
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';
import { SCENE_LOGIN, SCENE_START_SCREEN } from "../sceneNames.js";
import { takeSceneAfterLogin } from "../unlockitems/unlockItemsHelper.js";
import { getApiUrl } from "../../../../shared/network/serverUrl";
import { getColorTint } from "../../penguin/penguinClothing.js";
import { loadClothingTexture } from "../../../../shared/game/penguin/clothingHelper.js";
import { forgetSavedPenguin, getLoginRequest, rememberLogin } from "../../../../shared/game/login/savedPenguins.js";
import { dropSavedToken } from "../../../../shared/game/login/savedPenguinViews.js";
import { openActivation } from "../activation/activationHelper.js";
import { openRename } from "../rename/renameHelper.js";
import { PlayerSession } from "../../../../shared/network/playerSession.js";

const FIELD_SPOTS = {
    newPlayer: {
        rememberMe: { x: 544.5, y: 278.4 },
        rememberPassword: { x: 544.5, y: 334.4 },
        password: { x: 833, y: 246.4 }
    },
    player: {
        rememberMe: { x: 792.3, y: 290 },
        rememberPassword: { x: 792.3, y: 346 },
        password: { x: 989, y: 239.8 }
    }
};

export const SAVED_CLIENT = {
    game: "modern",
    font: "cpCCComicrazyBoldItal",
    tint: getColorTint,
    loadTexture: loadClothingTexture,
    placeFields: placeSavedFields,
    setFields: setSavedFields,
    clearPassword: (scene) => {
        scene.password = "";
        scene.hiddenPassword = "";
        scene.passwordInput.node.value = "";
    },
    goToStart: goToStart
};

export async function login({ username, password, scene }) {
    const validUsername = validateUsername(username);
    if(validUsername !== true) {
        displayError({ key: validUsername });
        return;
    }

    const validPassword = validatePassword(password);
    if(validPassword !== true) {
        displayError({ key: validPassword });
        return;
    }

    hideDomElements(scene);
    displayLoading(SCENE_LOGIN, `Logging in as ${username}`);

    const rememberPassword = scene.login_remember_password_checkbox_ticked.visible;
    const loginRequest = getLoginRequest(scene, username, password, rememberPassword);

    try {
        const request = await fetch(getApiUrl(loginRequest.path), {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginRequest.body)
        });

        const response = await request.json();

        if(response.errorKey === LOGIN_INFORMATION_DOESNT_MATCH) {
            dropSavedToken(scene, SAVED_CLIENT);
        }

        if(request.status !== 200) {
            removeLoading({
                "currentScene": SCENE_LOGIN,
                "goToScene": null,
                "goToSceneText": null,
                "callback": () => {
                    showLoginError(scene, response, username, password);
                }
            });
            return;
        }

        rememberDisplayNames(response.data);
        const accountName = response.data.username;
        const session = new PlayerSession("", showSessionExpired);
        session.start(response.data);

        await connect(session.getAccessToken(), accountName).catch((error) => {
            session.stop();
            throw error;
        });
        rememberLogin(scene, SAVED_CLIENT.game, accountName, response.data, scene.login_remember_me_computer_checkbox_ticked.visible);

        const penguinClient = ClientPenguin.createClient(accountName);
        penguinClient.setSession(session);

        removeLoading({
            "currentScene": SCENE_LOGIN,
            "callback": null,
            ...takeSceneAfterLogin()
        });
    } catch(error) {
        console.log(error);
        removeLoading({
            "currentScene": SCENE_LOGIN,
            "goToScene": null,
            "goToSceneText": null,
            "callback": () => {
                displayError({ key: FAILED_TO_CONNECT_TO_SERVER });
            }
        });
    }
}

function showLoginError(scene, { errorKey, data }, username, password) {
    if(errorKey === ACCOUNT_NOT_ACTIVATE) {
        openActivation({ username, password, inputs: [scene.penguinInput, scene.passwordInput] });
        return;
    }

    if(errorKey === USERNAME_DENIED) {
        openRename({ ...data, inputs: [scene.penguinInput, scene.passwordInput], onRename: finishRename });
        return;
    }

    displayError({ key: errorKey, replacements: data ?? {} });
}

export function openForgotPassword(scene) {
    openActivation({ view: "forgot", username: scene.username, inputs: [scene.penguinInput, scene.passwordInput] });
}

function finishRename(oldUsername) {
    forgetSavedPenguin(SAVED_CLIENT.game, oldUsername);
    goToStart();
}

function validateUsername(username) {
    if(username == null || username === "") {
        return LOGIN_NO_USERNAME_PROVIDED;
    }

    return true;
}

function validatePassword(password) {
    if(password == null || password === "") {
        return LOGIN_NO_PASSWORD_PROVIDED;
    }

    return true;
}

export function startPasswordChange(scene) {
    scene.changeStart = scene.passwordInput.node.selectionStart;
}

export function updatePassword(scene, event) {
    const input = event.target;
    scene.password = event.inputType == null ? input.value : getChangedPassword(scene, input);
    scene.hiddenPassword = "*".repeat(scene.password.length);

    const caret = input.selectionEnd;
    input.value = scene.hiddenPassword;
    input.setSelectionRange(caret, caret);
}

function getChangedPassword(scene, input) {
    const old = scene.password ?? "";
    const caret = input.selectionEnd;
    const start = Math.min(scene.changeStart, caret);
    const kept = input.value.length - caret;

    return old.slice(0, start) + input.value.slice(start, caret) + old.slice(old.length - kept);
}

export function hideDomElements(scene) {
    if(scene == null || scene.scene.key !== SCENE_LOGIN) {
        return;
    }

    scene.game.domContainer.style.display = 'none';
}

export function enableRememberMeBoxes(scene) {
    if(scene == null || scene.scene.key !== SCENE_LOGIN) {
        return;
    }

    scene.login_remember_me_computer_checkbox_ticked.visible = true;
    scene.login_remember_password_checkbox_ticked.visible = true;
}

export function goToStart() {
    displayLoading(SCENE_LOGIN, "Loading Start");
    removeLoading({
        currentScene: SCENE_LOGIN,
        goToScene: SCENE_START_SCREEN,
        goToSceneText: null,
        callback: null
    });
}

function placeSavedFields(scene, view) {
    const spots = FIELD_SPOTS[view];
    scene.penguinInput.setVisible(view === "newPlayer");
    scene.passwordInput.setVisible(spots != null);
    setChecked(scene.rememberMeChecks, null);
    setChecked(scene.rememberPasswordChecks, null);
    if(spots == null) {
        return;
    }

    moveChecks(scene.rememberMeChecks, spots.rememberMe);
    moveChecks(scene.rememberPasswordChecks, spots.rememberPassword);
    scene.passwordInput.setPosition(spots.password.x, spots.password.y);
}

function setSavedFields(scene, username, password, remember, rememberPassword) {
    scene.username = username;
    scene.password = password;
    scene.hiddenPassword = "*".repeat(password.length);
    scene.penguinInput.node.value = username;
    scene.passwordInput.node.value = scene.hiddenPassword;
    setChecked(scene.rememberMeChecks, remember);
    setChecked(scene.rememberPasswordChecks, rememberPassword);

    const input = username ? scene.passwordInput : scene.penguinInput;
    input.node.focus();
}

function setChecked(checks, checked) {
    checks[0].visible = checked === false;
    checks[1].visible = checked === true;
}

function moveChecks(checks, spot) {
    for(const check of checks) {
        check.setPosition(spot.x, spot.y);
    }
}
