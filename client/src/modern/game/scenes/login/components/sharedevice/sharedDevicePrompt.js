import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { BaseScene } from '../../../../../../shared/game/scenes/baseScene.js';
import { SCENE_LOGIN_SHARED_DEVICE } from '../../../sceneNames.js';
import { openSavePasswordPrompt } from "./sharedDevicePromptHelper.js";
import { addButtonStates } from "../../../../../../shared/game/scenes/buttonHelper.js";

export class SharedDevicePromptScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN_SHARED_DEVICE);
	}

	init(data = {}) {
		data["launchScene"] = true;
		super.init(data);
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "sharedevice",
			paths: ["assets/login/sharedevice.json"]
		});
	}

	create() {
		// login_shared_device_blocker
		const login_shared_device_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.25);
		login_shared_device_blocker.setOrigin(0, 0);

		// login_shared_device_background
		const login_shared_device_background = this.add.image(398, 276, "sharedevice", "share-device/panel");
		login_shared_device_background.setOrigin(0, 0);

		// login_shared_device_yes_button
		const login_shared_device_yes_button = this.add.image(509.8, 531.5, "sharedevice", "share-device/button");
		login_shared_device_yes_button.setOrigin(0, 0);

		// login_shared_device_no_button
		const login_shared_device_no_button = this.add.image(789.9, 531.5, "sharedevice", "share-device/button");
		login_shared_device_no_button.setOrigin(0, 0);

		// login_shared_device_text
		const login_shared_device_text = this.add.image(495.1, 354.5, "sharedevice", "share-device/text");
		login_shared_device_text.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		login_shared_device_blocker.setInteractive();
		login_shared_device_yes_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		login_shared_device_no_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		for(const button of [login_shared_device_yes_button, login_shared_device_no_button]) {
			addButtonStates(button, "share-device/button");
			button.on("pointerup", () => openSavePasswordPrompt(this));
		}
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_LOGIN_SHARED_DEVICE);
	}
}
