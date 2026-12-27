import { getJson, postJson } from "../../../../network/postJson.js";
import { getSavedToken } from "../../../login/savedPenguins.js";
import { addButtonStates } from "../../buttonHelper.js";

export const SCENE_MANAGE_ACCOUNT = "ManageAccountScene";

const TITLES = {
    menu: "MANAGE ACCOUNT",
    password: "CHANGE PASSWORD",
    email: "CHANGE EMAIL",
    done: "MANAGE ACCOUNT"
};

const TEXT_STYLE = { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000" };
const BUTTON_STYLE = { fontFamily: "cpArialNarrow", fontSize: "36px", fontStyle: "bold", color: "#ffffff" };

export function addAccountText(scene, view, x, y, text, style = {}) {
    const label = scene.add.text(x, y, text, { ...TEXT_STYLE, ...style });
    label.setOrigin(style.align === "center" ? 0.5 : 0, 0.5);
    scene.views[view].add(label);

    return label;
}

export function addAccountButton(scene, view, x, y, art, label, onClick) {
    const frame = `account/${art}`;
    const button = scene.add.image(x, y, "account", frame);
    button.setOrigin(0, 0);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, frame);
    button.on("pointerup", () => scene.time.delayedCall(0, onClick));

    const center = button.getCenter();
    const text = scene.add.text(center.x, center.y, label, BUTTON_STYLE);
    text.setOrigin(0.5, 0.5);
    scene.views[view].add([button, text]);
}

export function addAccountInput(scene, view, y, label, type, maxLength) {
    addAccountText(scene, view, 470, y + 26, label);

    const input = scene.add.dom(712, y, "input", "font-family: cpArialNarrow, Arial, sans-serif; background: #ffffff; border: 2px solid #000000; outline: none; padding: 0 10px; margin: 0; box-sizing: border-box; width: 340px; height: 52px; font-size: 30px; color: #000000;");
    input.setOrigin(0, 0);
    input.node.type = type;
    input.node.maxLength = maxLength;
    input.node.spellcheck = false;
    input.node.autocomplete = "off";
    input.node.addEventListener("keydown", (event) => {
        if(event.key === "Enter") {
            submitView(scene);
        }
    });

    scene.inputs.push({ view, input });

    return input;
}

export function showAccountView(scene, viewName) {
    for(const name in scene.views) {
        scene.views[name].visible = name === viewName;
    }

    scene.viewName = viewName;
    scene.titleText.setText(TITLES[viewName]);
    for(const { input } of scene.inputs) {
        input.node.value = "";
    }

    showViewInputs(scene, true);
}

function showViewInputs(scene, shown) {
    for(const { view, input } of scene.inputs) {
        input.setVisible(shown && view === scene.viewName);
    }
}

export async function loadAccount(scene) {
    const response = await getJson("account", scene.session.getAccessToken());
    if(!scene.sys.isActive()) {
        return;
    }

    if(response.errorKey) {
        scene.displayError({ key: response.errorKey, callback: () => closeAccount(scene) });
        return;
    }

    const { username, email, member } = response.data;
    scene.nameText.setText(`Penguin Name: ${username}`);
    scene.emailText.setText(`Parent Email: ${email}`);
    scene.memberText.setText(`Membership: ${member ? "Member" : "Free"}`);
}

export function submitView(scene) {
    if(scene.viewName === "password") {
        changePassword(scene);
        return;
    }

    changeEmail(scene);
}

async function changePassword(scene) {
    const response = await sendAccount(scene, "account/password", {
        "password": scene.currentPassword.node.value,
        "new_password": scene.newPassword.node.value,
        "new_password_confirm": scene.confirmPassword.node.value,
        ...getKeptLogins(scene)
    });

    if(response != null) {
        showDone(scene, "Your password has been changed.\nOther computers have been logged out.");
    }
}

async function changeEmail(scene) {
    const response = await sendAccount(scene, "account/email", {
        "password": scene.emailPassword.node.value,
        "email": scene.newEmail.node.value
    });

    if(response == null) {
        return;
    }

    if(response.data.email_sent) {
        showDone(scene, `We sent an email to ${response.data.email}\nClick the link in it to finish the change.`);
        return;
    }

    showDone(scene, "Your email has been changed.");
}

export async function logOutOthers(scene) {
    const response = await sendAccount(scene, "account/logout-others", getKeptLogins(scene));
    if(response != null) {
        showDone(scene, "Other computers have been logged out.");
    }
}

function getKeptLogins(scene) {
    return {
        "refresh_token": scene.session.getRefreshToken(),
        "saved_token": getSavedToken(scene.gameName, scene.username)
    };
}

async function sendAccount(scene, path, body) {
    if(scene.sending) {
        return null;
    }

    scene.sending = true;
    const response = await postJson(path, body, scene.session.getAccessToken());
    scene.sending = false;
    if(!scene.sys.isActive()) {
        return null;
    }

    if(response.errorKey) {
        showViewInputs(scene, false);
        scene.displayError({ key: response.errorKey, callback: () => showViewInputs(scene, true) });

        return null;
    }

    return response;
}

function showDone(scene, message) {
    scene.doneText.setText(message);
    showAccountView(scene, "done");
    loadAccount(scene);
}

export function closeAccount(scene) {
    scene.sceneManager.stop(SCENE_MANAGE_ACCOUNT);
}
