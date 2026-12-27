import { postJson } from "../../../../network/postJson.js";
import { addPiece } from "./newspaperPieces.js";

export const SCENE_NEWS_FORM = "NewsFormScene";

const PICTURE_PROMPTS = {
    comic: "Please pick a picture\nof your comic here.",
    puzzle: "Please pick a picture\nfor the slide puzzle here."
};

const MAX_COMMENT_LENGTH = 800;
const MAX_PICTURE_SIZE = 1200;

const BOX_STYLE = "width: 569px; height: 220px; background: #ffffff center / contain no-repeat; border: 2px solid #000000; box-sizing: border-box; padding: 4px; outline: none; resize: none; font-family: Arial; font-size: 32px; color: #000000;";
const PICTURE_STYLE = "line-height: 208px; text-align: center; cursor: pointer;";

export function isPictureForm(kind) {
    return PICTURE_PROMPTS[kind] != null;
}

export function addFormText(scene, comments) {
    const formText = addPiece(scene, comments, "formCommentsTop", 502, 194);
    if(!isPictureForm(scene.kind)) {
        return;
    }

    formText.setCrop(0, 0, 508, 50);
    const sendText = addPiece(scene, comments, "formCommentsTop", 502, 194);
    sendText.setCrop(0, 410, 508, 48);

    const prompt = scene.add.text(760, 285, PICTURE_PROMPTS[scene.kind], { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000", align: "center" });
    prompt.setOrigin(0.5, 0.5);
    comments.add(prompt);
}

export function createFormBox(scene) {
    if(isPictureForm(scene.kind)) {
        return createPictureBox(scene);
    }

    const textBox = scene.add.dom(475, 342, "textarea", BOX_STYLE);
    textBox.setOrigin(0, 0);
    textBox.node.maxLength = MAX_COMMENT_LENGTH;

    return textBox;
}

function createPictureBox(scene) {
    const pictureBox = scene.add.dom(475, 342, "label", BOX_STYLE + PICTURE_STYLE, "Click here to choose a picture");
    pictureBox.setOrigin(0, 0);

    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/png, image/jpeg, image/gif, image/webp";
    fileInput.style.display = "none";
    pictureBox.node.append(fileInput);
    fileInput.addEventListener("change", () => pickPicture(scene, fileInput));

    return pictureBox;
}

async function pickPicture(scene, fileInput) {
    const file = fileInput.files[0];
    if(file == null) {
        return;
    }

    fileInput.value = "";
    const bitmap = await createImageBitmap(file).catch(() => null);
    if(!scene.sys.isActive()) {
        return;
    }

    if(bitmap == null) {
        showFormError(scene, "newspaper_picture");
        return;
    }

    scene.picture = shrinkPicture(bitmap);
    const box = scene.formBox.node;
    box.firstChild.textContent = "";
    box.style.backgroundImage = `url(${scene.picture})`;
}

function shrinkPicture(bitmap) {
    const scale = Math.min(1, MAX_PICTURE_SIZE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    return canvas.toDataURL("image/jpeg", 0.85);
}

export async function sendForm(scene) {
    if(scene.sending) {
        return;
    }

    const body = getFormBody(scene);
    if(!body.message && !body.picture) {
        showFormError(scene, isPictureForm(scene.kind) ? "newspaper_no_picture" : "newspaper_empty");
        return;
    }

    scene.sending = true;
    const response = await postJson("newspaper", body, scene.session.getAccessToken());
    scene.sending = false;
    if(!scene.sys.isActive()) {
        return;
    }

    if(response.errorKey) {
        showFormError(scene, response.errorKey);
        return;
    }

    scene.comments.visible = false;
    scene.formBox.setVisible(false);
    scene.done.visible = true;
}

function getFormBody(scene) {
    if(isPictureForm(scene.kind)) {
        return { "kind": scene.kind, "picture": scene.picture?.split(",")[1] };
    }

    return { "kind": scene.kind, "message": scene.formBox.node.value.trim() };
}

function showFormError(scene, key) {
    scene.formBox.setVisible(false);
    scene.displayError({ key, callback: () => scene.formBox.setVisible(true) });
}

export function closeForm(scene) {
    scene.sceneManager.stop(SCENE_NEWS_FORM);
    scene.onClose?.();
}
