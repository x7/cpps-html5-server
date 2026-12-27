import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import { SCENE_MANAGE_ACCOUNT, addAccountButton, addAccountInput, addAccountText, closeAccount, loadAccount, logOutOthers, showAccountView, submitView } from "./manageAccountHelper.js";

export class ManageAccountScene extends BaseScene {
    constructor() {
        super(SCENE_MANAGE_ACCOUNT);
    }

    init(data) {
        super.init(data);
        this.gameName = data.gameName;
        this.username = data.username;
        this.session = data.session;
        this.displayError = data.displayError;
        this.inputs = [];
        this.sending = false;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "account",
            paths: ["/shared/assets/interfaces/account/account.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpArialNarrow",
            paths: ["/old/assets/fonts/cpArialNarrow.ttf"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpCCFaceFrontBoldItal",
            paths: ["/shared/assets/fonts/cpCCFaceFrontBoldItal.ttf"]
        });
    }

    createContent() {
        const centered = { align: "center" };

        // accountBackdrop
        const accountBackdrop = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.5);
        accountBackdrop.setOrigin(0, 0);

        // accountWindow
        const accountWindow = this.add.image(406, 148, "account", "account/window");
        accountWindow.setOrigin(0, 0);

        // accountTitle
        this.titleText = this.add.text(760, 214, "", { fontFamily: "cpCCFaceFrontBoldItal", fontSize: "44px", color: "#ffffff", stroke: "#003366", strokeThickness: 10, padding: { x: 10, y: 4 } });
        this.titleText.setOrigin(0.5, 0.5);

        this.views = {
            menu: this.add.container(0, 0),
            password: this.add.container(0, 0),
            email: this.add.container(0, 0),
            done: this.add.container(0, 0)
        };

        // accountMenu
        this.nameText = addAccountText(this, "menu", 760, 292, "", centered);
        this.emailText = addAccountText(this, "menu", 760, 338, "", centered);
        this.memberText = addAccountText(this, "menu", 760, 384, "", centered);
        addAccountButton(this, "menu", 436, 440, "button", "Change Password", () => showAccountView(this, "password"));
        addAccountButton(this, "menu", 766, 440, "button", "Change Email", () => showAccountView(this, "email"));
        addAccountButton(this, "menu", 481, 566, "wideButton", "Log Out Other Computers", () => logOutOthers(this));

        // accountPassword
        this.currentPassword = addAccountInput(this, "password", 272, "Current Password", "password", 32);
        this.newPassword = addAccountInput(this, "password", 346, "New Password", "password", 32);
        this.confirmPassword = addAccountInput(this, "password", 420, "Confirm Password", "password", 32);
        addAccountText(this, "password", 760, 514, "8 to 32 characters, with a capital letter,\na number and a symbol", { ...centered, fontSize: "26px" });

        // accountEmail
        this.newEmail = addAccountInput(this, "email", 300, "New Email", "email", 100);
        this.emailPassword = addAccountInput(this, "email", 384, "Current Password", "password", 32);

        for(const view of ["password", "email"]) {
            addAccountButton(this, view, 552, 578, "smallButton", "Save", () => submitView(this));
            addAccountButton(this, view, 772, 578, "smallButton", "Back", () => showAccountView(this, "menu"));
        }

        // accountDone
        this.doneText = addAccountText(this, "done", 760, 390, "", centered);
        addAccountButton(this, "done", 601, 558, "button", "Ok", () => showAccountView(this, "menu"));

        // accountClose
        const accountClose = this.add.image(1025, 175, "account", "account/close");
        accountClose.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        accountBackdrop.setInteractive();
        accountClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(accountClose, "account/close");
        accountClose.on("pointerup", () => closeAccount(this));
        // All interactive events end here

        showAccountView(this, "menu");
        loadAccount(this);
        this.sceneManager.sendToTop(SCENE_MANAGE_ACCOUNT);
    }
}
