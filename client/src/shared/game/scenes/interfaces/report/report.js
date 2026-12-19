import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import { SCENE_REPORT, clickChoice, clickYes, closeReport, showScreen } from "./reportHelper.js";

export class ReportScene extends BaseScene {
    constructor() {
        super(SCENE_REPORT);
    }

    init(data) {
        super.init(data);
        this.username = data.username;
        this.sendReport = data.sendReport;
        this.screens = {};
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "report",
            paths: ["/shared/assets/interfaces/report/report.json"]
        });
    }

    createContent() {
        // reportBlocker
        const reportBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        reportBlocker.setOrigin(0, 0);

        // reportPanel
        const reportPanel = this.add.image(372, 120, "report", "report/panel");
        reportPanel.setOrigin(0, 0);

        // reportPanelTall
        const reportPanelTall = this.add.image(372, 120, "report", "report/panelTall");
        reportPanelTall.setOrigin(0, 0);

        // reportYesButton
        const reportYesButton = this.add.image(551.9, 498.3, "report", "report/yesno");
        reportYesButton.setOrigin(0, 0);

        // reportNoButton
        const reportNoButton = this.add.image(771.9, 498.3, "report", "report/yesno");
        reportNoButton.setOrigin(0, 0);

        // reportChoice1Button
        const reportChoice1Button = this.add.image(481, 308.3, "report", "report/choice");
        reportChoice1Button.setOrigin(0, 0);

        // reportChoice2Button
        const reportChoice2Button = this.add.image(481, 420.3, "report", "report/choice");
        reportChoice2Button.setOrigin(0, 0);

        // reportChoice3Button
        const reportChoice3Button = this.add.image(481, 532.3, "report", "report/choice");
        reportChoice3Button.setOrigin(0, 0);

        // reportChoice4Button
        const reportChoice4Button = this.add.image(481, 644.3, "report", "report/choice");
        reportChoice4Button.setOrigin(0, 0);

        // reportDoneButton
        const reportDoneButton = this.add.image(481, 512.3, "report", "report/choice");
        reportDoneButton.setOrigin(0, 0);

        // reportStartLabels
        const reportStartLabels = this.add.image(621, 537, "report", "report/startLabels");
        reportStartLabels.setOrigin(0, 0);

        // reportReasonLabels
        const reportReasonLabels = this.add.image(598, 346, "report", "report/reasonLabels");
        reportReasonLabels.setOrigin(0, 0);

        // reportWordLabels
        const reportWordLabels = this.add.image(617, 346, "report", "report/wordLabels");
        reportWordLabels.setOrigin(0, 0);

        // reportInfoLabels
        const reportInfoLabels = this.add.image(570, 346, "report", "report/infoLabels");
        reportInfoLabels.setOrigin(0, 0);

        // reportMeanLabels
        const reportMeanLabels = this.add.image(573, 346, "report", "report/meanLabels");
        reportMeanLabels.setOrigin(0, 0);

        // reportDoneLabels
        const reportDoneLabels = this.add.image(721, 550, "report", "report/doneLabels");
        reportDoneLabels.setOrigin(0, 0);

        // reportMessage
        const reportMessage = this.add.text(760.9, 251.3, "", {
            fontFamily: "Arial",
            fontSize: "32px",
            color: "#000000",
            align: "center",
            lineSpacing: -4,
            wordWrap: { width: 563 }
        });
        reportMessage.setOrigin(0.5, 0);

        // reportCloseButton
        const reportCloseButton = this.add.image(1064, 148.1, "report", "report/close");
        reportCloseButton.setOrigin(0, 0);

        // Setting instances starts here
        this.report_message = reportMessage;

        this.screens["start"] = [reportPanel, reportYesButton, reportNoButton, reportStartLabels];
        this.screens["confirm"] = [reportPanel, reportYesButton, reportNoButton, reportStartLabels];
        this.screens["reason"] = [reportPanelTall, reportChoice1Button, reportChoice2Button, reportChoice3Button, reportChoice4Button, reportReasonLabels];
        this.screens["word"] = [reportPanelTall, reportChoice1Button, reportChoice2Button, reportChoice3Button, reportChoice4Button, reportWordLabels];
        this.screens["info"] = [reportPanelTall, reportChoice1Button, reportChoice2Button, reportChoice3Button, reportChoice4Button, reportInfoLabels];
        this.screens["mean"] = [reportPanelTall, reportChoice1Button, reportChoice2Button, reportChoice3Button, reportChoice4Button, reportMeanLabels];
        this.screens["done"] = [reportPanel, reportDoneButton, reportDoneLabels];
        // Setting instances ends here

        // Setting all interactives sprites starts here
        reportBlocker.setInteractive();
        reportYesButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportNoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportChoice1Button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportChoice2Button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportChoice3Button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportChoice4Button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportDoneButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        reportCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(reportYesButton, "report/yesno");
        addButtonStates(reportNoButton, "report/yesno");
        addButtonStates(reportChoice1Button, "report/choice");
        addButtonStates(reportChoice2Button, "report/choice");
        addButtonStates(reportChoice3Button, "report/choice");
        addButtonStates(reportChoice4Button, "report/choice");
        addButtonStates(reportDoneButton, "report/choice");
        addButtonStates(reportCloseButton, "report/close");

        reportYesButton.on("pointerup", () => {
            clickYes(this);
        });

        reportNoButton.on("pointerup", () => {
            closeReport(this);
        });

        reportChoice1Button.on("pointerup", () => {
            clickChoice(this, 1);
        });

        reportChoice2Button.on("pointerup", () => {
            clickChoice(this, 2);
        });

        reportChoice3Button.on("pointerup", () => {
            clickChoice(this, 3);
        });

        reportChoice4Button.on("pointerup", () => {
            clickChoice(this, 4);
        });

        reportDoneButton.on("pointerup", () => {
            closeReport(this);
        });

        reportCloseButton.on("pointerup", () => {
            closeReport(this);
        });
        // All interactive events end here

        showScreen(this, "start");
        this.sceneManager.sendToTop(SCENE_REPORT);
    }
}
