import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { SCENE_NEWS_FORM, addFormText, closeForm, createFormBox, sendForm } from "./newsFormHelper.js";
import { addButton, addPiece } from "./newspaperPieces.js";

export class NewsFormScene extends BaseScene {
    constructor() {
        super(SCENE_NEWS_FORM);
    }

    init(data) {
        super.init(data);
        this.kind = data.kind;
        this.session = data.session;
        this.displayError = data.displayError;
        this.onClose = data.onClose;
        this.shellKey = "newspapershell";
        this.picture = null;
        this.sending = false;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "newspapershell",
            paths: ["/shared/assets/interfaces/newspapershell/newspapershell.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpArialNarrow",
            paths: ["/old/assets/fonts/cpArialNarrow.ttf"]
        });
    }

    createContent() {
        // formBackdrop
        const formBackdrop = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.5);
        formBackdrop.setOrigin(0, 0);
        formBackdrop.setInteractive();

        // formComments
        this.comments = this.add.container(0, 0);
        addPiece(this, this.comments, "formComments", 408, 152);
        addButton(this, this.comments, "formClose", 1028, 178, () => closeForm(this));
        addButton(this, this.comments, "formSend", 481, 583, () => sendForm(this));
        addFormText(this, this.comments);

        // formDone
        this.done = this.add.container(0, 0);
        this.done.visible = false;
        addPiece(this, this.done, "formDone", 408, 272);
        addButton(this, this.done, "formOk", 597, 446, () => closeForm(this));
        addPiece(this, this.done, "formDoneTop", 739, 485);

        // Dom elements start here
        this.formBox = createFormBox(this);
        // Dom elements end here

        this.sceneManager.sendToTop(SCENE_NEWS_FORM);
    }
}
