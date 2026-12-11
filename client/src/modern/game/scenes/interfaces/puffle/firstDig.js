import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getMyWalkingPuffle } from "../../../puffles/puffleHelper";
import { SCENE_INTERFACE_FIRST_DIG } from "../../sceneNames";

export class InterfaceFirstDigScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_FIRST_DIG);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "firstdig",
			paths: ["assets/interfaces/firstdig/firstdig.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBoldItal",
			paths: ["assets/fonts/cpBurbankSmallBoldItal.ttf"]
		});
	}

	createContent() {
		const puffleName = getMyWalkingPuffle()?.name ?? "";

		// firstDigBlocker
		const firstDigBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		firstDigBlocker.setOrigin(0, 0);

		// firstDigBase
		const firstDigBase = this.add.image(259, 140, "firstdig", "firstdig/base");
		firstDigBase.setOrigin(0, 0);

		// firstDigAboutButton
		const firstDigAboutButton = this.add.image(259, 140, "firstdig", "firstdig/about");
		firstDigAboutButton.setOrigin(0, 0);

		// firstDigOkButton
		const firstDigOkButton = this.add.image(259, 140, "firstdig", "firstdig/ok");
		firstDigOkButton.setOrigin(0, 0);

		// firstDigCloseButton
		const firstDigCloseButton = this.add.image(259, 140, "firstdig", "firstdig/close");
		firstDigCloseButton.setOrigin(0, 0);

		// firstDigPuffleFound
		const firstDigPuffleFound = this.add.text(321.6, 214.4, `${puffleName} found`, {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "52px",
			color: "#5a3a21"
		});

		// firstDigDescription
		const firstDigDescription = this.add.text(444, 414.3, "Everyone's puffles can dig up coins!", {
			fontFamily: "cpBurbankSmallBoldItal",
			fontSize: "22px",
			color: "#331f10",
			wordWrap: { width: 426.6 }
		});

		// firstDigMemberDescription
		const firstDigMemberDescription = this.add.text(444, 504.9, "Members can walk puffles for the chance to find rare items.", {
			fontFamily: "cpBurbankSmall",
			fontSize: "22px",
			color: "#331f10",
			wordWrap: { width: 426.6 }
		});

		// firstDigAboutText
		const firstDigAboutText = this.add.text(443.2, 693.7, "About Membership", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#684512"
		});

		// firstDigOkText
		const firstDigOkText = this.add.text(1012.7, 693.7, "Ok", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#6b4513",
			align: "center"
		});
		firstDigOkText.setOrigin(0.5, 0);

		// firstDig
		this.add.container(0, 0, [
			firstDigBlocker,
			firstDigBase,
			firstDigAboutButton,
			firstDigOkButton,
			firstDigCloseButton,
			firstDigPuffleFound,
			firstDigDescription,
			firstDigMemberDescription,
			firstDigAboutText,
			firstDigOkText
		]);

		// Setting all interactives sprites starts here
		firstDigBlocker.setInteractive();
		firstDigAboutButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firstDigOkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firstDigCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(firstDigAboutButton, "firstdig/about");
		addButtonStates(firstDigOkButton, "firstdig/ok");

		// TODO: the original also opened the membership page
		firstDigAboutButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_FIRST_DIG);
		});

		firstDigOkButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_FIRST_DIG);
		});

		firstDigCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_FIRST_DIG);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_FIRST_DIG);
	}
}
