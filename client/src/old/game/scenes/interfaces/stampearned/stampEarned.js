import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { playNextStamp } from '../../../../../shared/game/scenes/stampbook/stampEarnedHelper.js';
import { SCENE_INTERFACE_STAMP_EARNED } from '../../sceneNames.js';

export class InterfaceStampEarnedScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_STAMP_EARNED);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stampearned",
			paths: ["assets/interfaces/stampearned/stampearned.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "stampearned_sound",
			paths: ["assets/interfaces/stampearned/stampearned.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCComicrazyBoldItal",
			paths: ["assets/fonts/cpCCComicrazyBoldItal.ttf"]
		});
	}

	createContent() {
		const stampEarnedStyle = { fontFamily: "cpCCComicrazyBoldItal", fontSize: "22px", color: "#ffffff" };

		// stampEarned
		const stampEarned = this.add.container(773.8, -156.1);
		stampEarned.visible = false;

		// stampEarnedPanel
		const stampEarnedPanel = this.add.container(0, -150);
		stampEarned.add(stampEarnedPanel);

		// stampEarnedBackground
		const stampEarnedBackground = this.add.image(0, 0, "stampearned", "stampearned/panel");
		stampEarnedPanel.add(stampEarnedBackground);

		// stampEarnedIcon
		const stampEarnedIcon = this.add.image(0, 0, "stampearned", "stampearned/activities/1");
		stampEarnedPanel.add(stampEarnedIcon);

		// stampEarnedTitle
		const stampEarnedTitle = this.add.text(215.4, 188, "Stamp Earned!", stampEarnedStyle);
		stampEarnedPanel.add(stampEarnedTitle);

		// stampEarnedText
		const stampEarnedText = this.add.text(215.4, 228, "", stampEarnedStyle);
		stampEarnedPanel.add(stampEarnedText);

		this.stampEarned = { root: stampEarned, panel: stampEarnedPanel, icon: stampEarnedIcon, text: stampEarnedText };

		playNextStamp(this);
	}
}
