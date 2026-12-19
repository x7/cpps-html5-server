import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_EPF } from "../../sceneNames";
import epfData from "../../../gamedata/catalogs/epf.json";
import { createPages, showPage, TAB_X } from "./epfcatalogHelper";
import { moveScrollBar, SCROLL_BOTTOM, SCROLL_TOP, stepScrollBar } from "./epfcatalogScroll.js";

const EPF_FONTS = [
	"cpRasterGothTwentyEightCnd",
	"cpRasterGothTwentyEightCndBold"
];

export class EpfCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_EPF);
	}

	init(data = {}) {
		super.init(data);
		this.onClose = data.onClose;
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
		const client = ClientPenguin.getClient();

		// epfBlocker
		const epfBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		epfBlocker.setOrigin(0, 0);

		// epfBase
		const epfBase = this.add.image(0, 0, "epf", "epf_base");
		epfBase.setOrigin(0, 0);

		// epfMedals
		const epfMedals = this.add.text(1015, 125, String(client.getEpfMedals()), { fontFamily: "cpRasterGothTwentyEightCndBold", fontSize: "87px", color: "#7eecde" });

		// epfPages
		const epfPages = createPages(this);

		// epfCareerMedals
		const epfCareerMedals = this.add.text(737, 780, String(client.getEpfCareerMedals()), { fontFamily: "cpRasterGothTwentyEightCndBold", fontSize: "47px", color: "#1c2a28" });

		// epfScrollBar
		const epfScrollBar = this.add.image(1281, SCROLL_TOP, "epf", "epf_bar");
		epfScrollBar.setOrigin(0, 0);

		// epfScrollUp
		const epfScrollUp = this.add.zone(1271, SCROLL_TOP - 35, 40, 35);
		epfScrollUp.setOrigin(0, 0);

		// epfScrollDown
		const epfScrollDown = this.add.zone(1271, SCROLL_BOTTOM, 40, 35);
		epfScrollDown.setOrigin(0, 0);

		// epfTabs
		const epfTabs = [];
		for(const page of epfData.pages) {
			const tab = this.add.zone(TAB_X, page.tabY, 308, 68);
			tab.setOrigin(0, 0);
			epfTabs.push(tab);
		}

		// epfClose
		const epfClose = this.add.zone(1333, 84, 46, 47);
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
			const onClose = this.onClose;
			this.sceneManager.stop(SCENE_CATALOG_EPF);
			if(onClose) {
				onClose();
			}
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
