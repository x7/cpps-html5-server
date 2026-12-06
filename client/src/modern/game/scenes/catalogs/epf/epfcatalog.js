import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_EPF } from "../../sceneNames";
import epfData from "../../../gamedata/catalogs/epf.json";
import { createPage, moveScrollBar, showPage, stepScrollBar } from "./epfcatalogHelper";

const EPF_FONTS = [
	"cpRasterGothTwentyEightCnd",
	"cpRasterGothTwentyEightCndBold"
];

export class EpfCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_EPF);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "epf",
			paths: ["assets/catalogs/epf/epf.json"]
		});

		for(const font of EPF_FONTS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		const scrollBar = epfData.scrollBar;
		const close = epfData.close;
		const client = ClientPenguin.getClient();

		// epfBlocker
		const epfBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		epfBlocker.setOrigin(0, 0);

		// epfBase
		const epfBase = this.add.image(0, 0, "epf", "epf_base");
		epfBase.setOrigin(0, 0);

		// epfMedals
		const epfMedals = this.add.text(epfData.medals.x, epfData.medals.y, String(client.getEpfMedals()), { fontFamily: "cpRasterGothTwentyEightCndBold", fontSize: epfData.medals.fontSize, color: epfData.medals.color });

		// epfCareerMedals
		const epfCareerMedals = this.add.text(epfData.careerMedals.x, epfData.careerMedals.y, String(client.getEpfCareerMedals()), { fontFamily: "cpRasterGothTwentyEightCndBold", fontSize: epfData.careerMedals.fontSize, color: epfData.careerMedals.color });

		// epfPages
		const epfPages = [];
		for(let i = 0; i < epfData.pages.length; i++) {
			epfPages.push(createPage(this, i));
		}

		// epfScrollBar
		const epfScrollBar = this.add.image(scrollBar.x, scrollBar.top, "epf", "epf_bar");
		epfScrollBar.setOrigin(0, 0);

		// epfScrollUp
		const epfScrollUp = this.add.zone(scrollBar.x - 10, scrollBar.top - 35, 40, 35);
		epfScrollUp.setOrigin(0, 0);

		// epfScrollDown
		const epfScrollDown = this.add.zone(scrollBar.x - 10, scrollBar.bottom, 40, 35);
		epfScrollDown.setOrigin(0, 0);

		// epfTabs
		const epfTabs = [];
		for(const page of epfData.pages) {
			const tab = this.add.zone(page.tabX, page.tabY, 308, 68);
			tab.setOrigin(0, 0);
			epfTabs.push(tab);
		}

		// epfClose
		const epfClose = this.add.zone(close.x, close.y, close.width, close.height);
		epfClose.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		epfBlocker.setInteractive();
		epfScrollBar.setInteractive({ useHandCursor: true, draggable: true });
		epfScrollUp.setInteractive({ useHandCursor: true });
		epfScrollDown.setInteractive({ useHandCursor: true });
		epfClose.setInteractive({ useHandCursor: true });

		for(const tab of epfTabs) {
			tab.setInteractive({ useHandCursor: true });
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		epfScrollBar.on("drag", (pointer, dragX, dragY) => {
			moveScrollBar(this, dragY);
		});

		epfScrollUp.on("pointerdown", () => {
			stepScrollBar(this, -1);
		});

		epfScrollDown.on("pointerdown", () => {
			stepScrollBar(this, 1);
		});

		epfClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_EPF);
		});

		for(let i = 0; i < epfTabs.length; i++) {
			epfTabs[i].on("pointerdown", () => {
				showPage(this, i);
			});
		}
		// All interactive events end here

		this.pages = epfPages;
		this.scrollBarHandle = epfScrollBar;
		this.scrollUp = epfScrollUp;
		this.scrollDown = epfScrollDown;

		showPage(this, 0);
		this.sceneManager.sendToTop(SCENE_CATALOG_EPF);
	}
}
