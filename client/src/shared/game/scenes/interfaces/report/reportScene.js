import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { getDisplayName } from "../../../penguin/displayNames.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";

export const SCENE_REPORT = "ReportScene";

const ATLAS = "report";
const MESSAGE_Y = 251.3;
const CHOICE_Y = [360.3, 472.3, 584.3, 696.3];
const PICK_TEXT = "Did the player say one of the following?";

const SWEARING = 0;
const SEXUAL_LANGUAGE = 1;
const RACIAL_WORDS = 2;
const PERSONAL_INFO = 3;
const EMAIL_ADDRESS = 4;
const REAL_NAME = 5;
const NAME_CALLING = 6;
const BAD_PENGUIN_NAME = 7;

export class ReportScene extends BaseScene {
    constructor() {
        super(SCENE_REPORT);
    }

    init(data) {
        super.init(data);
        this.username = data.username;
        this.sendReport = data.sendReport;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: ATLAS,
            paths: ["/shared/assets/interfaces/report/report.json"]
        });
    }

    createContent() {
        const blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        blocker.setOrigin(0, 0);
        blocker.setInteractive();

        this.page = this.add.container(0, 0);
        this.showStart();
        this.sceneManager.sendToTop(SCENE_REPORT);
    }

    showStart() {
        this.newPage("panel");
        this.addYesNo(() => this.showConfirm());
        this.finishPage("startLabels", "This feature will send a complete report to a moderator. The moderator will read the chat log and ban all players that break the rules. Are you sure you wish to send a report?", 760.9);
    }

    showConfirm() {
        this.newPage("panel");
        this.addYesNo(() => this.showReason());
        this.finishPage("startLabels", `Do you want to report ${getDisplayName(this.username)} to a moderator?`, 760.9);
    }

    showReason() {
        this.newPage("panelTall");
        this.addChoices([
            () => this.showBadWord(),
            () => this.showPersonalInfo(),
            () => this.showRudeMean(),
            () => this.report(BAD_PENGUIN_NAME)
        ]);
        this.finishPage("reasonLabels", "Select a reason for this report", 760.9);
    }

    showBadWord() {
        this.newPage("panelTall");
        this.addChoices([
            () => this.report(SWEARING),
            () => this.report(SEXUAL_LANGUAGE),
            () => this.report(RACIAL_WORDS),
            () => this.showDone()
        ]);
        this.finishPage("wordLabels", PICK_TEXT, 760);
    }

    showPersonalInfo() {
        this.newPage("panelTall");
        this.addChoices([
            () => this.report(PERSONAL_INFO),
            () => this.report(EMAIL_ADDRESS),
            () => this.report(REAL_NAME),
            () => this.showDone()
        ]);
        this.finishPage("infoLabels", PICK_TEXT, 760);
    }

    showRudeMean() {
        this.newPage("panelTall");
        this.addChoices([
            () => this.report(NAME_CALLING),
            () => this.showDone(),
            () => this.showDone(),
            () => this.showDone()
        ]);
        this.finishPage("meanLabels", PICK_TEXT, 760);
    }

    showDone() {
        this.newPage("panel");
        this.addButton("choice", 760, 564.3, () => this.close());
        this.finishPage("doneLabels", "\nYour report has been sent to a moderator for review.", 760.9);
    }

    report(reason) {
        this.sendReport(this.username, reason);
        this.showDone();
    }

    close() {
        this.sceneManager.stop(SCENE_REPORT);
    }

    newPage(panel) {
        this.page.removeAll(true);
        this.page.add(this.add.image(760, 440, ATLAS, `report/${panel}`));
    }

    addYesNo(onYes) {
        this.addButton("yesno", 650.9, 550.3, onYes);
        this.addButton("yesno", 870.9, 550.3, () => this.close());
    }

    addChoices(actions) {
        actions.forEach((action, idx) => {
            this.addButton("choice", 760, CHOICE_Y[idx], action);
        });
    }

    addButton(name, x, y, onClick) {
        const button = this.add.image(x, y, ATLAS, `report/${name}`);
        button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(button, `report/${name}`);
        button.on("pointerup", onClick);
        this.page.add(button);
    }

    finishPage(labels, message, x) {
        this.page.add(this.add.image(760, 440, ATLAS, `report/${labels}`));

        const text = this.add.text(x, MESSAGE_Y, message, {
            fontFamily: "Arial",
            fontSize: "32px",
            color: "#000000",
            align: "center",
            lineSpacing: -4,
            wordWrap: { width: 563 }
        });
        text.setOrigin(0.5, 0);
        this.page.add(text);

        this.addButton("close", 1092, 176.1, () => this.close());
    }
}
