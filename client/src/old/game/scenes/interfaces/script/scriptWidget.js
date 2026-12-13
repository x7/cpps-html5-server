import Phaser from 'phaser';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { addWidgetDrag } from '../../../../../shared/game/scenes/widgetDrag.js';
import { sayScriptLine, showScriptPage } from './scriptWidgetHelper.js';
import { SCENE_INTERFACE_SCRIPT } from '../../sceneNames.js';

export class InterfaceScriptScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_SCRIPT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "scriptwidget",
			paths: ["assets/interfaces/script/scriptwidget.json"]
		});
	}

	createContent() {
		const nameStyle = { fontFamily: "Arial", fontSize: "24px", fontStyle: "bold", color: "#006699" };
		const messageStyle = { fontFamily: "Arial", fontSize: "24px", color: "#006699", wordWrap: { width: 334 } };
		const noteStyle = { fontFamily: "Arial", fontSize: "24px", fontStyle: "italic", color: "#006699", align: "center", wordWrap: { width: 334 } };
		const pageStyle = { fontFamily: "Arial", fontSize: "24px", color: "#999999" };
		const lineHitArea = new Phaser.Geom.Rectangle(10, 111, 374, 114);

		// scriptWidgetBackground
		const scriptWidgetBackground = this.add.image(-5, -42, "scriptwidget", "scriptwidget/background");
		scriptWidgetBackground.setOrigin(0, 0);

		// scriptWidgetLine0Button
		const scriptWidgetLine0Button = this.add.image(-5, -42, "scriptwidget", "scriptwidget/send");
		scriptWidgetLine0Button.setOrigin(0, 0);

		// scriptWidgetLine0Name
		const scriptWidgetLine0Name = this.add.text(28, 80, "", nameStyle);

		// scriptWidgetLine0Message
		const scriptWidgetLine0Message = this.add.text(28, 112, "", messageStyle);

		// scriptWidgetLine0Note
		const scriptWidgetLine0Note = this.add.text(187, 98, "", noteStyle);
		scriptWidgetLine0Note.setOrigin(0.5, 0);

		// scriptWidgetLine1Button
		const scriptWidgetLine1Button = this.add.image(-5, 70, "scriptwidget", "scriptwidget/send");
		scriptWidgetLine1Button.setOrigin(0, 0);

		// scriptWidgetLine1Name
		const scriptWidgetLine1Name = this.add.text(28, 192, "", nameStyle);

		// scriptWidgetLine1Message
		const scriptWidgetLine1Message = this.add.text(28, 224, "", messageStyle);

		// scriptWidgetLine1Note
		const scriptWidgetLine1Note = this.add.text(187, 210, "", noteStyle);
		scriptWidgetLine1Note.setOrigin(0.5, 0);

		// scriptWidgetLine2Button
		const scriptWidgetLine2Button = this.add.image(-5, 182, "scriptwidget", "scriptwidget/send");
		scriptWidgetLine2Button.setOrigin(0, 0);

		// scriptWidgetLine2Name
		const scriptWidgetLine2Name = this.add.text(28, 304, "", nameStyle);

		// scriptWidgetLine2Message
		const scriptWidgetLine2Message = this.add.text(28, 336, "", messageStyle);

		// scriptWidgetLine2Note
		const scriptWidgetLine2Note = this.add.text(187, 322, "", noteStyle);
		scriptWidgetLine2Note.setOrigin(0.5, 0);

		// scriptWidgetLine3Button
		const scriptWidgetLine3Button = this.add.image(-5, 294, "scriptwidget", "scriptwidget/send");
		scriptWidgetLine3Button.setOrigin(0, 0);

		// scriptWidgetLine3Name
		const scriptWidgetLine3Name = this.add.text(28, 416, "", nameStyle);

		// scriptWidgetLine3Message
		const scriptWidgetLine3Message = this.add.text(28, 448, "", messageStyle);

		// scriptWidgetLine3Note
		const scriptWidgetLine3Note = this.add.text(187, 434, "", noteStyle);
		scriptWidgetLine3Note.setOrigin(0.5, 0);

		// scriptWidgetPage
		const scriptWidgetPage = this.add.text(188, 526, "", pageStyle);
		scriptWidgetPage.setOrigin(0.5, 0);

		// scriptWidgetCloseButton
		const scriptWidgetCloseButton = this.add.image(-5, -42, "scriptwidget", "scriptwidget/close");
		scriptWidgetCloseButton.setOrigin(0, 0);

		// scriptWidgetNextButton
		const scriptWidgetNextButton = this.add.image(-5, -42, "scriptwidget", "scriptwidget/next");
		scriptWidgetNextButton.setOrigin(0, 0);

		// scriptWidgetBackButton
		const scriptWidgetBackButton = this.add.image(-5, -42, "scriptwidget", "scriptwidget/back");
		scriptWidgetBackButton.setOrigin(0, 0);

		// scriptWidgetContainer
		const scriptWidgetContainer = this.add.container(980, 200, [
			scriptWidgetBackground,
			scriptWidgetLine0Button,
			scriptWidgetLine0Name,
			scriptWidgetLine0Message,
			scriptWidgetLine0Note,
			scriptWidgetLine1Button,
			scriptWidgetLine1Name,
			scriptWidgetLine1Message,
			scriptWidgetLine1Note,
			scriptWidgetLine2Button,
			scriptWidgetLine2Name,
			scriptWidgetLine2Message,
			scriptWidgetLine2Note,
			scriptWidgetLine3Button,
			scriptWidgetLine3Name,
			scriptWidgetLine3Message,
			scriptWidgetLine3Note,
			scriptWidgetPage,
			scriptWidgetCloseButton,
			scriptWidgetNextButton,
			scriptWidgetBackButton
		]);

		// Setting global instances starts here
		this.scriptPage = 0;
		this.scriptLines = [
			{ button: scriptWidgetLine0Button, name: scriptWidgetLine0Name, message: scriptWidgetLine0Message, note: scriptWidgetLine0Note },
			{ button: scriptWidgetLine1Button, name: scriptWidgetLine1Name, message: scriptWidgetLine1Message, note: scriptWidgetLine1Note },
			{ button: scriptWidgetLine2Button, name: scriptWidgetLine2Name, message: scriptWidgetLine2Message, note: scriptWidgetLine2Note },
			{ button: scriptWidgetLine3Button, name: scriptWidgetLine3Name, message: scriptWidgetLine3Message, note: scriptWidgetLine3Note }
		];
		this.pageText = scriptWidgetPage;
		this.nextButton = scriptWidgetNextButton;
		this.backButton = scriptWidgetBackButton;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		scriptWidgetBackground.setInteractive({ pixelPerfect: true });
		scriptWidgetLine0Button.setInteractive({ hitArea: lineHitArea, hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true });
		scriptWidgetLine1Button.setInteractive({ hitArea: lineHitArea, hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true });
		scriptWidgetLine2Button.setInteractive({ hitArea: lineHitArea, hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true });
		scriptWidgetLine3Button.setInteractive({ hitArea: lineHitArea, hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true });
		scriptWidgetCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		scriptWidgetNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		scriptWidgetBackButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(scriptWidgetLine0Button, "scriptwidget/send");
		addButtonStates(scriptWidgetLine1Button, "scriptwidget/send");
		addButtonStates(scriptWidgetLine2Button, "scriptwidget/send");
		addButtonStates(scriptWidgetLine3Button, "scriptwidget/send");
		addButtonStates(scriptWidgetCloseButton, "scriptwidget/close");
		addButtonStates(scriptWidgetNextButton, "scriptwidget/next");
		addButtonStates(scriptWidgetBackButton, "scriptwidget/back");

		addWidgetDrag(this, scriptWidgetContainer, scriptWidgetBackground);

		scriptWidgetLine0Button.on("pointerup", () => {
			sayScriptLine(this, 0);
		});

		scriptWidgetLine1Button.on("pointerup", () => {
			sayScriptLine(this, 1);
		});

		scriptWidgetLine2Button.on("pointerup", () => {
			sayScriptLine(this, 2);
		});

		scriptWidgetLine3Button.on("pointerup", () => {
			sayScriptLine(this, 3);
		});

		scriptWidgetNextButton.on("pointerup", () => {
			showScriptPage(this, this.scriptPage + 1);
		});

		scriptWidgetBackButton.on("pointerup", () => {
			showScriptPage(this, this.scriptPage - 1);
		});

		scriptWidgetCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_SCRIPT);
		});
		// All interactive events end here

		showScriptPage(this, 0);

		this.sceneManager.sendToTop(SCENE_INTERFACE_SCRIPT);
	}
}
