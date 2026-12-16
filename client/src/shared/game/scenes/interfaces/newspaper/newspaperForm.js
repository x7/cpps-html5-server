import { closeOverlay } from "./newspaperOverlay.js";
import { addButton, addPiece } from "./newspaperPieces.js";

const MAX_COMMENT_LENGTH = 800;

export function showForm(scene, overlay) {
    const comments = scene.add.container(0, 0);
    const done = scene.add.container(0, 0);
    done.visible = false;
    overlay.add([comments, done]);

    addPiece(scene, comments, "formComments", 408, 152);
    addButton(scene, comments, "formClose", 1028, 178, () => closeOverlay(scene));
    addButton(scene, comments, "formSend", 481, 583, () => sendComment(scene, comments, done));
    addPiece(scene, comments, "formCommentsTop", 502, 194);

    addPiece(scene, done, "formDone", 408, 272);
    addButton(scene, done, "formOk", 597, 446, () => closeOverlay(scene));
    addPiece(scene, done, "formDoneTop", 739, 485);

    scene.formInput = createCommentBox(scene);
}

function createCommentBox(scene) {
    const textBox = scene.add.dom(475, 342, "textarea", {
        width: "569px",
        height: "220px",
        background: "#ffffff",
        border: "2px solid #000000",
        boxSizing: "border-box",
        padding: "4px",
        outline: "none",
        resize: "none",
        fontFamily: "Arial",
        fontSize: "32px",
        color: "#000000"
    });
    textBox.setOrigin(0, 0);
    textBox.node.maxLength = MAX_COMMENT_LENGTH;

    return textBox;
}

// TODO: send the comment to the server once there is somewhere to store it
function sendComment(scene, comments, done) {
    comments.visible = false;
    scene.formInput.setVisible(false);
    done.visible = true;
}
