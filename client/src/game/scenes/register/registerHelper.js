import Phaser from "phaser";
import { getApiUrl } from "../../../network/serverUrl";
import { displayLoading, removeLoading } from "../loading/loadingHelper.js";
import { SCENE_REGISTER, SCENE_REGISTER_CONFIRMATION } from "../sceneNames.js";
import playerColors from "../../gamedata/interfaces/playerColors.json";
import colorSwatches from "../../gamedata/register/colorSwatches.json";
import errors from "../../gamedata/interfaces/errors.json";

const ERROR_STYLE = { "color": "#666666", "fontFamily": "Burbank, Arial Rounded MT Bold, sans-serif", "fontSize": "18px", "resolution": 2 };
export const penguinColors = Object.freeze({
    "teal": "teal",
    "dark_blue": "dark_blue",
    "green": "green",
    "coral": "coral",
    "yellow": "yellow",
    "purple": "purple",
    "dark_green": "dark_green",
    "orange": "orange",
    "black": "black",
    "light_blue": "light_blue",
    "lime": "lime",
    "brown": "brown",
    "pink": "pink",
    "red": "red"
});

const SWATCH_COLUMNS = 7;
const SWATCH_SPACING_X = 72.4;
const SWATCH_SPACING_Y = 64;

export function getSwatchColor(swatch) {
    return parseInt(playerColors[swatch.colorId], 16);
}

export function getColorByName(name) {
    const swatch = colorSwatches.find((entry) => entry.name === name) ?? colorSwatches[0];

    return getSwatchColor(swatch);
}

export function createColorSwatches(scene, x, y, scale) {
    return colorSwatches.map((swatch, idx) => {
        const posX = x + (idx % SWATCH_COLUMNS) * SWATCH_SPACING_X;
        const posY = y + Math.floor(idx / SWATCH_COLUMNS) * SWATCH_SPACING_Y;

        const fill = scene.add.image(posX, posY, "create", "create-module/swatchContentFill");
        fill.setOrigin(0, 0);
        fill.setScale(scale);
        fill.setTint(getSwatchColor(swatch)).setTintMode(Phaser.TintModes.FILL);
        fill.setInteractive({ useHandCursor: true });

        const selected = scene.add.image(posX, posY, "create", "create-module/swatchSelected");
        selected.setOrigin(0, 0);
        selected.setScale(scale);
        selected.visible = false;

        fill.on("pointerdown", () => {
            selectPenguinColor(scene, swatch, selected);
        });

        return { swatch, selected };
    });
}

export function selectPenguinColor(scene, swatch, selected) {
    if(scene.currentSelectedColor != null) {
        scene.currentSelectedColor.visible = false;
    }

    selected.visible = true;
    scene.currentSelectedColor = selected;
    scene.penguinColor = swatch.name;
    scene.penguinColorFill.setTint(getSwatchColor(swatch)).setTintMode(Phaser.TintModes.FILL);
}

export function toggleCheckbox(scene, check, key, error) {
    hideError(error);
    scene[key] = !scene[key];
    check.visible = scene[key];
}

export function createErrorBubble(scene, x, y, frame, textX, textY) {
    const bubble = scene.add.image(x, y, "create", frame);
    bubble.setOrigin(0, 0);
    bubble.setScale(2 / 2.25);

    const text = scene.add.text(textX, textY, "", ERROR_STYLE);
    text.setOrigin(0.5, 0.5);
    text.setAlign("center");
    text.setWordWrapWidth(440);

    const ret = { bubble, text };
    hideError(ret);

    return ret;
}

export function hideError(error) {
    error.bubble.visible = false;
    error.text.visible = false;
}

function showError(error, key) {
    error.text.setText(errors[key].text);
    error.bubble.visible = true;
    error.text.visible = true;
}

export async function registerPenguin(scene) {
    const found = {
        name: getNameError(scene.username),
        password: getPasswordError(scene.password, scene.confirmPassword),
        email: getEmailError(scene.email),
        terms: scene.agreedTerms ? null : "create_terms",
        rules: scene.agreedRules ? null : "create_terms"
    };

    let failed = false;
    for(const [field, key] of Object.entries(found)) {
        if(key == null) {
            hideError(scene.errors[field]);
            continue;
        }

        showError(scene.errors[field], key);
        failed = true;
    }

    if(failed || !validatePenguinColor(scene.penguinColor) || scene.submitting) {
        return;
    }

    scene.submitting = true;

    try {
        const request = await fetch(getApiUrl("register"), {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                "username": scene.username.trim(),
                "password": scene.password,
                "password_confirm": scene.confirmPassword,
                "email": scene.email.trim(),
                "penguin_color": scene.penguinColor,
                "agreed_terms": scene.agreedTerms,
                "agreed_rules": scene.agreedRules
            })
        });

        const response = await request.json();
        if(!request.ok) {
            const error = scene.errors[response.data?.field] ?? scene.errors.name;
            showError(error, errors[response.errorKey] != null ? response.errorKey : "default_error");
            return;
        }

        displayLoading(SCENE_REGISTER, "Creating Penguin");
        removeLoading({
            "currentScene": SCENE_REGISTER,
            "goToScene": SCENE_REGISTER_CONFIRMATION,
            "goToSceneText": null,
            "goToSceneData": {
                username: response.data.username,
                email: response.data.email,
                penguinColor: response.data.penguin_color
            },
            "callback": null
        });
    } catch(error) {
        showError(scene.errors.name, "server_connection_failed");
    } finally {
        scene.submitting = false;
    }
}

function getNameError(username) {
    const name = typeof username === "string" ? username.trim() : "";
    if(name.length === 0) {
        return "create_name_missing";
    }

    if(name.length < 4) {
        return "create_name_short";
    }

    if((name.match(/[0-9]/g) ?? []).length > 5) {
        return "create_name_number";
    }

    if(!/[a-zA-Z]/.test(name)) {
        return "create_name_letter";
    }

    if(!/^[a-zA-Z0-9]{4,16}$/.test(name)) {
        return "create_name_not_allowed";
    }

    return null;
}

function getPasswordError(password, secondPassword) {
    const pass = password ?? "";
    if(pass !== (secondPassword ?? "")) {
        return "create_passwords_match";
    }

    if(pass.length < 8) {
        return "create_password_short";
    }

    if(!/[A-Z]/.test(pass) || !/[0-9]/.test(pass) || !/[^a-zA-Z0-9]/.test(pass)) {
        return "create_password_weak";
    }

    return null;
}

function getEmailError(email) {
    if(typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "create_email_invalid";
    }

    return null;
}

function validatePenguinColor(color) {
    return Object.keys(penguinColors).includes(String(color).toLowerCase());
}

export function onFieldInput(scene, event, placeholder, key, error) {
    hideError(error);

    const input = event.target.value;
    if(input.length === 0) {
        placeholder.visible = true;
        scene[key] = null;
        return;
    }

    placeholder.visible = false;
    scene[key] = input;
}

export function createInputCss(width, height, fontSize) {
    return `
		width: ${width}px;
		height: ${height}px;
		background: transparent;
		border: none;
		outline: none;
		padding: 0;
		margin: 0;
		color: #2C2C2E;
		font-family: "Burbank", "Arial Rounded MT Bold", sans-serif;
		font-size: ${fontSize}px;
		line-height: ${height}px;
		letter-spacing: 0px;
		caret-color: rgba(0, 0, 0, 1);
		text-rendering: geometricPrecision;
		pointer-events: auto;
	`;
}