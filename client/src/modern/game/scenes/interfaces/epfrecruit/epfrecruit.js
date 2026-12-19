import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_EPF_RECRUIT } from "../../sceneNames";
import { addPhone, clickNo, clickYes, showBecomeAgentSpeech } from "./epfrecruitHelper";

export class InterfaceEpfRecruitScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_EPF_RECRUIT);
    }

    init(data = {}) {
        super.init(data);
        this.onClose = data.onClose;
        this.speech = null;
        this.phoneAdding = false;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "epfrecruit",
            paths: ["assets/interfaces/epfrecruit/epfrecruit.json"]
        });
    }

    createContent() {
        // epfrecruitBlocker
        const epfrecruitBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        epfrecruitBlocker.setOrigin(0, 0);

        // epfrecruitDialog
        const epfrecruitDialog = this.add.image(139, 545, "epfrecruit", "epfrecruit/dialog");
        epfrecruitDialog.setOrigin(0, 0);

        // epfrecruitSpeechText
        const epfrecruitSpeechText = this.add.text(520.9, 674, "", {
            fontFamily: "cpBurbankSmall",
            fontSize: "30px",
            color: "#333333",
            lineSpacing: 6,
            wordWrap: { width: 850 }
        });
        epfrecruitSpeechText.setOrigin(0, 0);

        // epfrecruitDirectorText
        const epfrecruitDirectorText = this.add.text(514.2, 604.7, "The Director", {
            fontFamily: "cpBurbankSmall",
            fontSize: "30px",
            color: "#ffffff"
        });
        epfrecruitDirectorText.setOrigin(0, 0);

        // epfrecruitPhoneAnim
        const epfrecruitPhoneAnim = this.add.sprite(0, 0, "epfrecruit", "epfrecruit/phone/1");
        epfrecruitPhoneAnim.setOrigin(0, 0);

        // epfrecruitNoButton
        const epfrecruitNoButton = this.add.image(1063, 855, "epfrecruit", "epfrecruit/generic");
        epfrecruitNoButton.setOrigin(0, 0);

        // epfrecruitNoText
        const epfrecruitNoText = this.add.text(1141.8, 874, "No", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "24px",
            color: "#3a504c",
            align: "center"
        });
        epfrecruitNoText.setOrigin(0.5, 0);

        // epfrecruitYesButton
        const epfrecruitYesButton = this.add.image(1241, 855, "epfrecruit", "epfrecruit/generic");
        epfrecruitYesButton.setOrigin(0, 0);

        // epfrecruitYesText
        const epfrecruitYesText = this.add.text(1319.8, 874, "Yes", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "24px",
            color: "#3a504c",
            align: "center"
        });
        epfrecruitYesText.setOrigin(0.5, 0);

        // epfrecruitAddPhoneButton
        const epfrecruitAddPhoneButton = this.add.image(1146, 855, "epfrecruit", "epfrecruit/addPhone");
        epfrecruitAddPhoneButton.setOrigin(0, 0);

        // epfrecruitPhoneIcon
        const epfrecruitPhoneIcon = this.add.image(1152, 827, "epfrecruit", "epfrecruit/phoneIcon");
        epfrecruitPhoneIcon.setOrigin(0, 0);

        // epfrecruitAddPhoneText
        const epfrecruitAddPhoneText = this.add.text(1226.2, 874, "Add phone", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "24px",
            color: "#3a504c"
        });
        epfrecruitAddPhoneText.setOrigin(0, 0);

        // Setting instances starts here
        this.epfrecruit_speechText = epfrecruitSpeechText;
        this.epfrecruit_phoneAnim = epfrecruitPhoneAnim;
        this.epfrecruit_phoneIcon = epfrecruitPhoneIcon;
        this.epfrecruit_yesText = epfrecruitYesText;
        this.epfrecruit_addPhoneButton = epfrecruitAddPhoneButton;
        this.epfrecruit_noButtons = [epfrecruitNoButton, epfrecruitNoText];
        this.epfrecruit_yesButtons = [epfrecruitYesButton, epfrecruitYesText];
        this.epfrecruit_addPhoneButtons = [epfrecruitAddPhoneButton, epfrecruitPhoneIcon, epfrecruitAddPhoneText];
        // Setting instances ends here

        // Creating animations starts here
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "epfrecruit_phone_added",
            "phaserAnimationKey": "epfrecruit_phone_added_play",
            "textureKey": "epfrecruit",
            "framePrefix": "epfrecruit/phone/",
            "frames": Array.from({ length: 50 }, (_, i) => String(i + 21)),
            "frameRate": 24,
            "repeat": 0
        });
        // Creating animations ends here

        // Setting all interactives sprites starts here
        epfrecruitBlocker.setInteractive();
        epfrecruitNoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        epfrecruitYesButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        epfrecruitAddPhoneButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(epfrecruitNoButton, "epfrecruit/generic");
        addButtonStates(epfrecruitYesButton, "epfrecruit/generic");
        addButtonStates(epfrecruitAddPhoneButton, "epfrecruit/addPhone");

        epfrecruitNoButton.on("pointerdown", () => {
            clickNo(this);
        });

        epfrecruitYesButton.on("pointerdown", () => {
            clickYes(this);
        });

        epfrecruitAddPhoneButton.on("pointerover", () => {
            epfrecruitPhoneIcon.setFrame("epfrecruit/phoneIconOver");
        });

        epfrecruitAddPhoneButton.on("pointerout", () => {
            epfrecruitPhoneIcon.setFrame("epfrecruit/phoneIcon");
        });

        epfrecruitAddPhoneButton.on("pointerdown", () => {
            addPhone(this);
        });
        // All interactive events end here

        showBecomeAgentSpeech(this);
        this.sceneManager.sendToTop(SCENE_INTERFACE_EPF_RECRUIT);
    }
}
