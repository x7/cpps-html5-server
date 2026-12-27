import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { displayError } from '../../error/errorHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getAgeText, getCheckboxFrame, toggleMuteMusic } from './settingsHelper.js';
import { SCENE_INTERFACE_SETTINGS, SCENE_MANAGE_ACCOUNT } from '../../sceneNames.js';
import { openBuddyList } from '../buddy/buddyHelper.js';

export class InterfaceSettingsScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_SETTINGS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "settings",
			paths: ["assets/interfaces/settings/settings.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpArialNarrow",
			paths: ["assets/fonts/cpArialNarrow.ttf"]
		});
	}

	createContent() {
		const client = ClientPenguin.getClient();
		const textStyle = { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000" };

		// settingsBlocker
		const settingsBlocker = this.add.zone(0, 0, 1520, 960);
		settingsBlocker.setOrigin(0, 0);

		// settingsBackground
		const settingsBackground = this.add.image(408, 152, "settings", "settings/background");
		settingsBackground.setOrigin(0, 0);

		// settingsServerText
		const settingsServerText = this.add.text(760, 301.9, `You're on ${client.getServerName()}`, textStyle);
		settingsServerText.setOrigin(0.5, 0);

		// settingsAgeText
		const settingsAgeText = this.add.text(760, 353.9, getAgeText(client.getAge()), textStyle);
		settingsAgeText.setOrigin(0.5, 0);

		// settingsMuteCheck
		const settingsMuteCheck = this.add.image(663, 408, "settings", getCheckboxFrame(client.musicMuted));
		settingsMuteCheck.setOrigin(0, 0);

		// settingsManageButton
		const settingsManageButton = this.add.image(481, 490, "settings", "settings/manage");
		settingsManageButton.setOrigin(0, 0);

		// settingsManageText
		const settingsManageText = this.add.image(634, 528, "settings", "settings/manageText");
		settingsManageText.setOrigin(0, 0);

		// settingsBuddiesText
		const settingsBuddiesText = this.add.text(591, 629.9, `${client.getBuddies().length} Buddies`, textStyle);

		// settingsIgnoreButton
		const settingsIgnoreButton = this.add.image(885, 622, "settings", "settings/ignore");
		settingsIgnoreButton.setOrigin(0, 0);

		// settingsSkull
		const settingsSkull = this.add.image(899, 633, "settings", "settings/skull");
		settingsSkull.setOrigin(0, 0);

		// settingsCloseButton
		const settingsCloseButton = this.add.image(1028, 178, "settings", "settings/close");
		settingsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		settingsBlocker.setInteractive();
		settingsMuteCheck.setInteractive({ useHandCursor: true });
		settingsManageButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		settingsIgnoreButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		settingsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(settingsManageButton, "settings/manage");
		addButtonStates(settingsIgnoreButton, "settings/ignore");
		addButtonStates(settingsCloseButton, "settings/close");

		settingsMuteCheck.on("pointerup", () => {
			toggleMuteMusic(settingsMuteCheck);
		});

		settingsManageButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
			this.sceneManager.launch(SCENE_MANAGE_ACCOUNT, { gameName: "old", username: client.getUsername(), session: client.getSession(), displayError });
		});

		settingsIgnoreButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
			openBuddyList("ignore");
		});

		settingsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_SETTINGS);
	}
}
