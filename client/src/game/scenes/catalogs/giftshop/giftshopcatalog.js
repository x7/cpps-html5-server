import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_GIFT_SHOP } from "../../sceneNames";
import { hideCatalogSecrets, selectCatalogColour, selectCatalogHoodie, showCatalogSecret, turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

const EYES_ITEMS = {
	1: 2109,
	2: 2110,
	3: 2108,
	4: 2111
};

const HOODIE_ITEMS = [
	[4495, 4582, 4583, 4584, 4585],
	[4500, 4586, 4587, 4588, 4589],
	[4591, 4590, 4592, 4593, 4594],
	[4596, 4595, 4597, 4598, 4599],
	[4601, 4600, 4602, 4603, 4604]
];

export class GiftShopCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_GIFT_SHOP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "giftcatalog",
			paths: ["assets/catalogs/giftshop/giftcatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		this.catalogPage = 0;

		// giftshopcatalogOverlay
		const giftshopcatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		giftshopcatalogOverlay.setOrigin(0, 0);

		// giftshopcatalogPage1
		const giftshopcatalogPage1 = this.add.image(420, 0, "giftcatalog", "giftcatalog/page1");
		giftshopcatalogPage1.setOrigin(0, 0);

		// giftshopcatalogNextButton1
		const giftshopcatalogNextButton1 = this.add.zone(1092, 811, 134, 224);

		// giftshopcatalogCloseButton1
		const giftshopcatalogCloseButton1 = this.add.zone(1148.5, 25, 51, 50);

		// giftshopcatalogPage2
		const giftshopcatalogPage2 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page2");
		giftshopcatalogPage2.setOrigin(0, 0);
		giftshopcatalogPage2.visible = false;

		// giftshopcatalogPenguinColours
		const giftshopcatalogPenguinColours = this.add.container(0, 0);
		giftshopcatalogPenguinColours.visible = false;
		giftshopcatalogPenguinColours.colour = "1";

		// giftshopcatalogPenguinColour1
		const giftshopcatalogPenguinColour1 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin1");
		giftshopcatalogPenguinColour1.setOrigin(0, 0);
		giftshopcatalogPenguinColour1.name = "1";
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour1);

		// giftshopcatalogPenguinColour2
		const giftshopcatalogPenguinColour2 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin2");
		giftshopcatalogPenguinColour2.setOrigin(0, 0);
		giftshopcatalogPenguinColour2.name = "2";
		giftshopcatalogPenguinColour2.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour2);

		// giftshopcatalogPenguinColour3
		const giftshopcatalogPenguinColour3 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin3");
		giftshopcatalogPenguinColour3.setOrigin(0, 0);
		giftshopcatalogPenguinColour3.name = "3";
		giftshopcatalogPenguinColour3.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour3);

		// giftshopcatalogPenguinColour4
		const giftshopcatalogPenguinColour4 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin4");
		giftshopcatalogPenguinColour4.setOrigin(0, 0);
		giftshopcatalogPenguinColour4.name = "4";
		giftshopcatalogPenguinColour4.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour4);

		// giftshopcatalogPenguinColour5
		const giftshopcatalogPenguinColour5 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin5");
		giftshopcatalogPenguinColour5.setOrigin(0, 0);
		giftshopcatalogPenguinColour5.name = "5";
		giftshopcatalogPenguinColour5.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour5);

		// giftshopcatalogPenguinColour6
		const giftshopcatalogPenguinColour6 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin6");
		giftshopcatalogPenguinColour6.setOrigin(0, 0);
		giftshopcatalogPenguinColour6.name = "6";
		giftshopcatalogPenguinColour6.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour6);

		// giftshopcatalogPenguinColour7
		const giftshopcatalogPenguinColour7 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin7");
		giftshopcatalogPenguinColour7.setOrigin(0, 0);
		giftshopcatalogPenguinColour7.name = "7";
		giftshopcatalogPenguinColour7.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour7);

		// giftshopcatalogPenguinColour8
		const giftshopcatalogPenguinColour8 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin8");
		giftshopcatalogPenguinColour8.setOrigin(0, 0);
		giftshopcatalogPenguinColour8.name = "8";
		giftshopcatalogPenguinColour8.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour8);

		// giftshopcatalogPenguinColour9
		const giftshopcatalogPenguinColour9 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin9");
		giftshopcatalogPenguinColour9.setOrigin(0, 0);
		giftshopcatalogPenguinColour9.name = "9";
		giftshopcatalogPenguinColour9.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour9);

		// giftshopcatalogPenguinColour10
		const giftshopcatalogPenguinColour10 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin10");
		giftshopcatalogPenguinColour10.setOrigin(0, 0);
		giftshopcatalogPenguinColour10.name = "10";
		giftshopcatalogPenguinColour10.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour10);

		// giftshopcatalogPenguinColour11
		const giftshopcatalogPenguinColour11 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin11");
		giftshopcatalogPenguinColour11.setOrigin(0, 0);
		giftshopcatalogPenguinColour11.name = "11";
		giftshopcatalogPenguinColour11.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour11);

		// giftshopcatalogPenguinColour12
		const giftshopcatalogPenguinColour12 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin12");
		giftshopcatalogPenguinColour12.setOrigin(0, 0);
		giftshopcatalogPenguinColour12.name = "12";
		giftshopcatalogPenguinColour12.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour12);

		// giftshopcatalogPenguinColour13
		const giftshopcatalogPenguinColour13 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin13");
		giftshopcatalogPenguinColour13.setOrigin(0, 0);
		giftshopcatalogPenguinColour13.name = "13";
		giftshopcatalogPenguinColour13.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour13);

		// giftshopcatalogPenguinColour14
		const giftshopcatalogPenguinColour14 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin14");
		giftshopcatalogPenguinColour14.setOrigin(0, 0);
		giftshopcatalogPenguinColour14.name = "14";
		giftshopcatalogPenguinColour14.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour14);

		// giftshopcatalogPenguinColour15
		const giftshopcatalogPenguinColour15 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin15");
		giftshopcatalogPenguinColour15.setOrigin(0, 0);
		giftshopcatalogPenguinColour15.name = "15";
		giftshopcatalogPenguinColour15.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour15);

		// giftshopcatalogPenguinColour16
		const giftshopcatalogPenguinColour16 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin16");
		giftshopcatalogPenguinColour16.setOrigin(0, 0);
		giftshopcatalogPenguinColour16.name = "16";
		giftshopcatalogPenguinColour16.visible = false;
		giftshopcatalogPenguinColours.add(giftshopcatalogPenguinColour16);

		// giftshopcatalogCloseButton2
		const giftshopcatalogCloseButton2 = this.add.zone(1480.5, 25, 51, 50);
		giftshopcatalogCloseButton2.visible = false;

		// giftshopcatalogPage2Item1BuyButton
		const giftshopcatalogPage2Item1BuyButton = this.add.zone(244.5, 262.5, 99, 99);
		giftshopcatalogPage2Item1BuyButton.visible = false;

		// giftshopcatalogPage2Item2BuyButton
		const giftshopcatalogPage2Item2BuyButton = this.add.zone(377, 262, 100, 100);
		giftshopcatalogPage2Item2BuyButton.visible = false;

		// giftshopcatalogPage2Item3BuyButton
		const giftshopcatalogPage2Item3BuyButton = this.add.zone(511.5, 262, 99, 100);
		giftshopcatalogPage2Item3BuyButton.visible = false;

		// giftshopcatalogPage2Item4BuyButton
		const giftshopcatalogPage2Item4BuyButton = this.add.zone(244.5, 748.5, 99, 99);
		giftshopcatalogPage2Item4BuyButton.visible = false;

		// giftshopcatalogPage2Item5BuyButton
		const giftshopcatalogPage2Item5BuyButton = this.add.zone(244.5, 627.5, 99, 99);
		giftshopcatalogPage2Item5BuyButton.visible = false;

		// giftshopcatalogPage2Item6BuyButton
		const giftshopcatalogPage2Item6BuyButton = this.add.zone(377.5, 627.5, 99, 99);
		giftshopcatalogPage2Item6BuyButton.visible = false;

		// giftshopcatalogPage2Item7BuyButton
		const giftshopcatalogPage2Item7BuyButton = this.add.zone(511.5, 627.5, 99, 99);
		giftshopcatalogPage2Item7BuyButton.visible = false;

		// giftshopcatalogPage2Item8BuyButton
		const giftshopcatalogPage2Item8BuyButton = this.add.zone(244.5, 383.5, 99, 99);
		giftshopcatalogPage2Item8BuyButton.visible = false;

		// giftshopcatalogPage2Item9BuyButton
		const giftshopcatalogPage2Item9BuyButton = this.add.zone(377.5, 383.5, 99, 99);
		giftshopcatalogPage2Item9BuyButton.visible = false;

		// giftshopcatalogPage2Item10BuyButton
		const giftshopcatalogPage2Item10BuyButton = this.add.zone(511.5, 383.5, 99, 99);
		giftshopcatalogPage2Item10BuyButton.visible = false;

		// giftshopcatalogPage2Item11BuyButton
		const giftshopcatalogPage2Item11BuyButton = this.add.zone(377.5, 748.5, 99, 99);
		giftshopcatalogPage2Item11BuyButton.visible = false;

		// giftshopcatalogPage2Item12BuyButton
		const giftshopcatalogPage2Item12BuyButton = this.add.zone(244.5, 505.5, 99, 99);
		giftshopcatalogPage2Item12BuyButton.visible = false;

		// giftshopcatalogPage2Item13BuyButton
		const giftshopcatalogPage2Item13BuyButton = this.add.zone(377.5, 505.5, 99, 99);
		giftshopcatalogPage2Item13BuyButton.visible = false;

		// giftshopcatalogPage2Item15BuyButton
		const giftshopcatalogPage2Item15BuyButton = this.add.zone(511.5, 505.5, 99, 99);
		giftshopcatalogPage2Item15BuyButton.visible = false;

		// giftshopcatalogPage2Item16BuyButton
		const giftshopcatalogPage2Item16BuyButton = this.add.zone(511.5, 748.5, 99, 99);
		giftshopcatalogPage2Item16BuyButton.visible = false;

		// giftshopcatalogPreviousButton1
		const giftshopcatalogPreviousButton1 = this.add.zone(88, 810, 134, 224);
		giftshopcatalogPreviousButton1.visible = false;

		// giftshopcatalogNextButton2
		const giftshopcatalogNextButton2 = this.add.zone(1424, 811, 134, 224);
		giftshopcatalogNextButton2.visible = false;

		// giftshopcatalogPage3
		const giftshopcatalogPage3 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page3");
		giftshopcatalogPage3.setOrigin(0, 0);
		giftshopcatalogPage3.visible = false;

		// giftshopcatalogPage3Item9300BuyButton
		const giftshopcatalogPage3Item9300BuyButton = this.add.zone(228.5, 339, 271, 274);
		giftshopcatalogPage3Item9300BuyButton.visible = false;

		// giftshopcatalogPage3Item9301BuyButton
		const giftshopcatalogPage3Item9301BuyButton = this.add.zone(514, 339, 274, 274);
		giftshopcatalogPage3Item9301BuyButton.visible = false;

		// giftshopcatalogPage3Item9129BuyButton
		const giftshopcatalogPage3Item9129BuyButton = this.add.zone(228.5, 632.5, 271, 273);
		giftshopcatalogPage3Item9129BuyButton.visible = false;

		// giftshopcatalogPage3Item9148BuyButton
		const giftshopcatalogPage3Item9148BuyButton = this.add.zone(514, 632.5, 274, 273);
		giftshopcatalogPage3Item9148BuyButton.visible = false;

		// giftshopcatalogPage3Item9298BuyButton
		const giftshopcatalogPage3Item9298BuyButton = this.add.zone(972.5, 339, 271, 274);
		giftshopcatalogPage3Item9298BuyButton.visible = false;

		// giftshopcatalogPage3Item9299BuyButton
		const giftshopcatalogPage3Item9299BuyButton = this.add.zone(1259.5, 339, 277, 274);
		giftshopcatalogPage3Item9299BuyButton.visible = false;

		// giftshopcatalogPage3Item9248BuyButton
		const giftshopcatalogPage3Item9248BuyButton = this.add.zone(972.5, 632.5, 271, 273);
		giftshopcatalogPage3Item9248BuyButton.visible = false;

		// giftshopcatalogPage3Item9264BuyButton
		const giftshopcatalogPage3Item9264BuyButton = this.add.zone(1258, 632.5, 274, 273);
		giftshopcatalogPage3Item9264BuyButton.visible = false;

		// giftshopcatalogPage4
		const giftshopcatalogPage4 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page4");
		giftshopcatalogPage4.setOrigin(0, 0);
		giftshopcatalogPage4.visible = false;

		// giftshopcatalogGreenPreviews
		const giftshopcatalogGreenPreviews = this.add.container(0, 0);
		giftshopcatalogGreenPreviews.visible = false;
		giftshopcatalogGreenPreviews.colour = "1";

		// giftshopcatalogGreenPreview1
		const giftshopcatalogGreenPreview1 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green1");
		giftshopcatalogGreenPreview1.setOrigin(0, 0);
		giftshopcatalogGreenPreview1.name = "1";
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview1);

		// giftshopcatalogGreenPreview2
		const giftshopcatalogGreenPreview2 = this.add.image(795, 329, "giftcatalog", "giftcatalog/green2");
		giftshopcatalogGreenPreview2.setOrigin(0, 0);
		giftshopcatalogGreenPreview2.name = "2";
		giftshopcatalogGreenPreview2.visible = false;
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview2);

		// giftshopcatalogGreenPreview3
		const giftshopcatalogGreenPreview3 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green3");
		giftshopcatalogGreenPreview3.setOrigin(0, 0);
		giftshopcatalogGreenPreview3.name = "3";
		giftshopcatalogGreenPreview3.visible = false;
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview3);

		// giftshopcatalogGreenPreview4
		const giftshopcatalogGreenPreview4 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green4");
		giftshopcatalogGreenPreview4.setOrigin(0, 0);
		giftshopcatalogGreenPreview4.name = "4";
		giftshopcatalogGreenPreview4.visible = false;
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview4);

		// giftshopcatalogGreenPreview5
		const giftshopcatalogGreenPreview5 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green5");
		giftshopcatalogGreenPreview5.setOrigin(0, 0);
		giftshopcatalogGreenPreview5.name = "5";
		giftshopcatalogGreenPreview5.visible = false;
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview5);

		// giftshopcatalogGreenPreview6
		const giftshopcatalogGreenPreview6 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green6");
		giftshopcatalogGreenPreview6.setOrigin(0, 0);
		giftshopcatalogGreenPreview6.name = "6";
		giftshopcatalogGreenPreview6.visible = false;
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview6);

		// giftshopcatalogGreenPreview7
		const giftshopcatalogGreenPreview7 = this.add.image(795, 327, "giftcatalog", "giftcatalog/green7");
		giftshopcatalogGreenPreview7.setOrigin(0, 0);
		giftshopcatalogGreenPreview7.name = "7";
		giftshopcatalogGreenPreview7.visible = false;
		giftshopcatalogGreenPreviews.add(giftshopcatalogGreenPreview7);

		// giftshopcatalogPage4Preview1Button
		const giftshopcatalogPage4Preview1Button = this.add.zone(1345.5, 617.5, 127, 111);
		giftshopcatalogPage4Preview1Button.visible = false;

		// giftshopcatalogPage4Preview2Button
		const giftshopcatalogPage4Preview2Button = this.add.zone(1166.5, 617.5, 127, 111);
		giftshopcatalogPage4Preview2Button.visible = false;

		// giftshopcatalogPage4Preview3Button
		const giftshopcatalogPage4Preview3Button = this.add.zone(1337.5, 173, 127, 108);
		giftshopcatalogPage4Preview3Button.visible = false;

		// giftshopcatalogPage4Preview4Button
		const giftshopcatalogPage4Preview4Button = this.add.zone(1337.5, 392.5, 127, 111);
		giftshopcatalogPage4Preview4Button.visible = false;

		// giftshopcatalogPage4Preview5Button
		const giftshopcatalogPage4Preview5Button = this.add.zone(1166.5, 392.5, 127, 111);
		giftshopcatalogPage4Preview5Button.visible = false;

		// giftshopcatalogPage4Preview6Button
		const giftshopcatalogPage4Preview6Button = this.add.zone(1002, 177, 126, 108);
		giftshopcatalogPage4Preview6Button.visible = false;

		// giftshopcatalogPage4Preview7Button
		const giftshopcatalogPage4Preview7Button = this.add.zone(1170.5, 181, 127, 108);
		giftshopcatalogPage4Preview7Button.visible = false;

		// giftshopcatalogPage4Item210BuyButton
		const giftshopcatalogPage4Item210BuyButton = this.add.zone(1002.5, 283.5, 127, 43);
		giftshopcatalogPage4Item210BuyButton.visible = false;

		// giftshopcatalogPage4Item1539BuyButton
		const giftshopcatalogPage4Item1539BuyButton = this.add.zone(1173.5, 283.5, 127, 43);
		giftshopcatalogPage4Item1539BuyButton.visible = false;

		// giftshopcatalogPage4Item717BuyButton
		const giftshopcatalogPage4Item717BuyButton = this.add.zone(1346, 283.5, 128, 43);
		giftshopcatalogPage4Item717BuyButton.visible = false;

		// giftshopcatalogPage4Item3154BuyButton
		const giftshopcatalogPage4Item3154BuyButton = this.add.zone(1173.5, 491.5, 127, 43);
		giftshopcatalogPage4Item3154BuyButton.visible = false;

		// giftshopcatalogPage4Item713BuyButton
		const giftshopcatalogPage4Item713BuyButton = this.add.zone(1346, 491.5, 128, 43);
		giftshopcatalogPage4Item713BuyButton.visible = false;

		// giftshopcatalogPage4Item653BuyButton
		const giftshopcatalogPage4Item653BuyButton = this.add.zone(1173.5, 723.5, 127, 43);
		giftshopcatalogPage4Item653BuyButton.visible = false;

		// giftshopcatalogPage4Item203BuyButton
		const giftshopcatalogPage4Item203BuyButton = this.add.zone(1346, 723.5, 128, 43);
		giftshopcatalogPage4Item203BuyButton.visible = false;

		// giftshopcatalogPage5
		const giftshopcatalogPage5 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page5");
		giftshopcatalogPage5.setOrigin(0, 0);
		giftshopcatalogPage5.visible = false;

		// giftshopcatalogPage5Item21020BuyButton
		const giftshopcatalogPage5Item21020BuyButton = this.add.zone(259.5, 374, 159, 48);
		giftshopcatalogPage5Item21020BuyButton.visible = false;

		// giftshopcatalogPage5Item24303BuyButton
		const giftshopcatalogPage5Item24303BuyButton = this.add.zone(259.5, 752, 159, 48);
		giftshopcatalogPage5Item24303BuyButton.visible = false;

		// giftshopcatalogPage5Item5527BuyButton
		const giftshopcatalogPage5Item5527BuyButton = this.add.zone(556.5, 567, 159, 48);
		giftshopcatalogPage5Item5527BuyButton.visible = false;

		// giftshopcatalogPage5SecretButton
		const giftshopcatalogPage5SecretButton = this.add.zone(551, 421.5, 100, 105);
		giftshopcatalogPage5SecretButton.visible = false;

		// giftshopcatalogPage6
		const giftshopcatalogPage6 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page6");
		giftshopcatalogPage6.setOrigin(0, 0);
		giftshopcatalogPage6.visible = false;

		// giftshopcatalogPage6Item21016BuyButton
		const giftshopcatalogPage6Item21016BuyButton = this.add.zone(991.5, 386, 159, 48);
		giftshopcatalogPage6Item21016BuyButton.visible = false;

		// giftshopcatalogPage6Item24300BuyButton
		const giftshopcatalogPage6Item24300BuyButton = this.add.zone(991.5, 744, 159, 48);
		giftshopcatalogPage6Item24300BuyButton.visible = false;

		// giftshopcatalogPage6Item5528BuyButton
		const giftshopcatalogPage6Item5528BuyButton = this.add.zone(1308.5, 551, 159, 48);
		giftshopcatalogPage6Item5528BuyButton.visible = false;

		// giftshopcatalogPage6SecretButton
		const giftshopcatalogPage6SecretButton = this.add.zone(1368.5, 96.5, 101, 105);
		giftshopcatalogPage6SecretButton.visible = false;

		// giftshopcatalogPage7
		const giftshopcatalogPage7 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page7");
		giftshopcatalogPage7.setOrigin(0, 0);
		giftshopcatalogPage7.visible = false;

		// giftshopcatalogPage7Item21019BuyButton
		const giftshopcatalogPage7Item21019BuyButton = this.add.zone(258.5, 376, 159, 48);
		giftshopcatalogPage7Item21019BuyButton.visible = false;

		// giftshopcatalogPage7Item24304BuyButton
		const giftshopcatalogPage7Item24304BuyButton = this.add.zone(258.5, 736, 159, 48);
		giftshopcatalogPage7Item24304BuyButton.visible = false;

		// giftshopcatalogPage7Item6262BuyButton
		const giftshopcatalogPage7Item6262BuyButton = this.add.zone(547.5, 526, 159, 48);
		giftshopcatalogPage7Item6262BuyButton.visible = false;

		// giftshopcatalogPage7Item5526BuyButton
		const giftshopcatalogPage7Item5526BuyButton = this.add.zone(1256.5, 435, 159, 48);
		giftshopcatalogPage7Item5526BuyButton.visible = false;

		// giftshopcatalogPage7Item6261BuyButton
		const giftshopcatalogPage7Item6261BuyButton = this.add.zone(1256.5, 681, 159, 48);
		giftshopcatalogPage7Item6261BuyButton.visible = false;

		// giftshopcatalogPage7Item21017BuyButton
		const giftshopcatalogPage7Item21017BuyButton = this.add.zone(995.5, 394, 159, 48);
		giftshopcatalogPage7Item21017BuyButton.visible = false;

		// giftshopcatalogPage7Item24302BuyButton
		const giftshopcatalogPage7Item24302BuyButton = this.add.zone(995.5, 737.5, 159, 47);
		giftshopcatalogPage7Item24302BuyButton.visible = false;

		// giftshopcatalogPage7SecretButton
		const giftshopcatalogPage7SecretButton = this.add.zone(1014.5, 827.5, 101, 105);
		giftshopcatalogPage7SecretButton.visible = false;

		// giftshopcatalogPage8
		const giftshopcatalogPage8 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page8");
		giftshopcatalogPage8.setOrigin(0, 0);
		giftshopcatalogPage8.visible = false;

		// giftshopcatalogPage8Item24044BuyButton
		const giftshopcatalogPage8Item24044BuyButton = this.add.zone(242.5, 760, 159, 48);
		giftshopcatalogPage8Item24044BuyButton.visible = false;

		// giftshopcatalogPage8Item1786BuyButton
		const giftshopcatalogPage8Item1786BuyButton = this.add.zone(242.5, 430, 159, 48);
		giftshopcatalogPage8Item1786BuyButton.visible = false;

		// giftshopcatalogPage8Item376BuyButton
		const giftshopcatalogPage8Item376BuyButton = this.add.zone(563.5, 574, 159, 48);
		giftshopcatalogPage8Item376BuyButton.visible = false;

		// giftshopcatalogPage8Item5205BuyButton
		const giftshopcatalogPage8Item5205BuyButton = this.add.zone(553.5, 818, 159, 48);
		giftshopcatalogPage8Item5205BuyButton.visible = false;

		// giftshopcatalogPage8Item2075BuyButton
		const giftshopcatalogPage8Item2075BuyButton = this.add.zone(559.5, 344, 159, 48);
		giftshopcatalogPage8Item2075BuyButton.visible = false;

		// giftshopcatalogPage8Item4914BuyButton
		const giftshopcatalogPage8Item4914BuyButton = this.add.zone(1293.5, 771, 159, 48);
		giftshopcatalogPage8Item4914BuyButton.visible = false;

		// giftshopcatalogPage8Item3217BuyButton
		const giftshopcatalogPage8Item3217BuyButton = this.add.zone(977.5, 818, 159, 48);
		giftshopcatalogPage8Item3217BuyButton.visible = false;

		// giftshopcatalogPage8Item6150BuyButton
		const giftshopcatalogPage8Item6150BuyButton = this.add.zone(977.5, 548, 159, 48);
		giftshopcatalogPage8Item6150BuyButton.visible = false;

		// giftshopcatalogPage8Item2125BuyButton
		const giftshopcatalogPage8Item2125BuyButton = this.add.zone(977.5, 322, 159, 48);
		giftshopcatalogPage8Item2125BuyButton.visible = false;

		// giftshopcatalogPage8Item1836BuyButton
		const giftshopcatalogPage8Item1836BuyButton = this.add.zone(1293.5, 448, 159, 48);
		giftshopcatalogPage8Item1836BuyButton.visible = false;

		// giftshopcatalogPage8Secret12Button
		const giftshopcatalogPage8Secret12Button = this.add.zone(242, 285, 100, 104);
		giftshopcatalogPage8Secret12Button.visible = false;

		// giftshopcatalogPage8Secret13Button
		const giftshopcatalogPage8Secret13Button = this.add.zone(1428.5, 333, 101, 104);
		giftshopcatalogPage8Secret13Button.visible = false;

		// giftshopcatalogPage9
		const giftshopcatalogPage9 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page9");
		giftshopcatalogPage9.setOrigin(0, 0);
		giftshopcatalogPage9.visible = false;

		// giftshopcatalogPage9Item1139BuyButton
		const giftshopcatalogPage9Item1139BuyButton = this.add.zone(259.5, 305.5, 159, 47);
		giftshopcatalogPage9Item1139BuyButton.visible = false;

		// giftshopcatalogPage9Item4738BuyButton
		const giftshopcatalogPage9Item4738BuyButton = this.add.zone(259.5, 643, 159, 48);
		giftshopcatalogPage9Item4738BuyButton.visible = false;

		// giftshopcatalogPage9Item358BuyButton
		const giftshopcatalogPage9Item358BuyButton = this.add.zone(259.5, 846, 159, 48);
		giftshopcatalogPage9Item358BuyButton.visible = false;

		// giftshopcatalogPage9Item1497BuyButton
		const giftshopcatalogPage9Item1497BuyButton = this.add.zone(540.5, 329, 159, 48);
		giftshopcatalogPage9Item1497BuyButton.visible = false;

		// giftshopcatalogPage9Item4739BuyButton
		const giftshopcatalogPage9Item4739BuyButton = this.add.zone(550.5, 643, 159, 48);
		giftshopcatalogPage9Item4739BuyButton.visible = false;

		// giftshopcatalogPage9Item6208BuyButton
		const giftshopcatalogPage9Item6208BuyButton = this.add.zone(554.5, 846, 159, 48);
		giftshopcatalogPage9Item6208BuyButton.visible = false;

		// giftshopcatalogPage10
		const giftshopcatalogPage10 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page10");
		giftshopcatalogPage10.setOrigin(0, 0);
		giftshopcatalogPage10.visible = false;

		// giftshopcatalogEyesStyles
		const giftshopcatalogEyesStyles = this.add.container(0, 0);
		giftshopcatalogEyesStyles.visible = false;
		giftshopcatalogEyesStyles.colour = "1";

		// giftshopcatalogEyesStyle1
		const giftshopcatalogEyesStyle1 = this.add.image(785, 255, "giftcatalog", "giftcatalog/makeup1");
		giftshopcatalogEyesStyle1.setOrigin(0, 0);
		giftshopcatalogEyesStyle1.name = "1";
		giftshopcatalogEyesStyles.add(giftshopcatalogEyesStyle1);

		// giftshopcatalogEyesStyle2
		const giftshopcatalogEyesStyle2 = this.add.image(785, 141, "giftcatalog", "giftcatalog/makeup2");
		giftshopcatalogEyesStyle2.setOrigin(0, 0);
		giftshopcatalogEyesStyle2.name = "2";
		giftshopcatalogEyesStyle2.visible = false;
		giftshopcatalogEyesStyles.add(giftshopcatalogEyesStyle2);

		// giftshopcatalogEyesStyle3
		const giftshopcatalogEyesStyle3 = this.add.image(785, 267, "giftcatalog", "giftcatalog/makeup3");
		giftshopcatalogEyesStyle3.setOrigin(0, 0);
		giftshopcatalogEyesStyle3.name = "3";
		giftshopcatalogEyesStyle3.visible = false;
		giftshopcatalogEyesStyles.add(giftshopcatalogEyesStyle3);

		// giftshopcatalogEyesStyle4
		const giftshopcatalogEyesStyle4 = this.add.image(785, 267, "giftcatalog", "giftcatalog/makeup4");
		giftshopcatalogEyesStyle4.setOrigin(0, 0);
		giftshopcatalogEyesStyle4.name = "4";
		giftshopcatalogEyesStyle4.visible = false;
		giftshopcatalogEyesStyles.add(giftshopcatalogEyesStyle4);

		// giftshopcatalogPage10EyesStyle1Button
		const giftshopcatalogPage10EyesStyle1Button = this.add.zone(1403, 305, 116, 108);
		giftshopcatalogPage10EyesStyle1Button.visible = false;

		// giftshopcatalogPage10EyesStyle2Button
		const giftshopcatalogPage10EyesStyle2Button = this.add.zone(1403, 194, 116, 108);
		giftshopcatalogPage10EyesStyle2Button.visible = false;

		// giftshopcatalogPage10EyesStyle3Button
		const giftshopcatalogPage10EyesStyle3Button = this.add.zone(1402, 418, 118, 108);
		giftshopcatalogPage10EyesStyle3Button.visible = false;

		// giftshopcatalogPage10EyesStyle4Button
		const giftshopcatalogPage10EyesStyle4Button = this.add.zone(1403, 529, 118, 108);
		giftshopcatalogPage10EyesStyle4Button.visible = false;

		// giftshopcatalogPage10EyesBuyButton
		const giftshopcatalogPage10EyesBuyButton = this.add.zone(908, 824, 168, 50);
		giftshopcatalogPage10EyesBuyButton.visible = false;

		// giftshopcatalogPage10Item4011BuyButton
		const giftshopcatalogPage10Item4011BuyButton = this.add.zone(231.5, 777, 159, 48);
		giftshopcatalogPage10Item4011BuyButton.visible = false;

		// giftshopcatalogPage11
		const giftshopcatalogPage11 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page11");
		giftshopcatalogPage11.setOrigin(0, 0);
		giftshopcatalogPage11.visible = false;

		// giftshopcatalogHoodieDesigns
		const giftshopcatalogHoodieDesigns = this.add.container(0, 0);
		giftshopcatalogHoodieDesigns.visible = false;
		giftshopcatalogHoodieDesigns.hoodieColour = 0;
		giftshopcatalogHoodieDesigns.hoodieDesign = 0;

		// giftshopcatalogHoodie00
		const giftshopcatalogHoodie00 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie1");
		giftshopcatalogHoodie00.setOrigin(0, 0);
		giftshopcatalogHoodie00.name = "0_0";
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie00);

		// giftshopcatalogHoodie01
		const giftshopcatalogHoodie01 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie2");
		giftshopcatalogHoodie01.setOrigin(0, 0);
		giftshopcatalogHoodie01.name = "0_1";
		giftshopcatalogHoodie01.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie01);

		// giftshopcatalogHoodie02
		const giftshopcatalogHoodie02 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie3");
		giftshopcatalogHoodie02.setOrigin(0, 0);
		giftshopcatalogHoodie02.name = "0_2";
		giftshopcatalogHoodie02.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie02);

		// giftshopcatalogHoodie03
		const giftshopcatalogHoodie03 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie4");
		giftshopcatalogHoodie03.setOrigin(0, 0);
		giftshopcatalogHoodie03.name = "0_3";
		giftshopcatalogHoodie03.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie03);

		// giftshopcatalogHoodie04
		const giftshopcatalogHoodie04 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie5");
		giftshopcatalogHoodie04.setOrigin(0, 0);
		giftshopcatalogHoodie04.name = "0_4";
		giftshopcatalogHoodie04.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie04);

		// giftshopcatalogHoodie10
		const giftshopcatalogHoodie10 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie6");
		giftshopcatalogHoodie10.setOrigin(0, 0);
		giftshopcatalogHoodie10.name = "1_0";
		giftshopcatalogHoodie10.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie10);

		// giftshopcatalogHoodie11
		const giftshopcatalogHoodie11 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie7");
		giftshopcatalogHoodie11.setOrigin(0, 0);
		giftshopcatalogHoodie11.name = "1_1";
		giftshopcatalogHoodie11.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie11);

		// giftshopcatalogHoodie12
		const giftshopcatalogHoodie12 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie8");
		giftshopcatalogHoodie12.setOrigin(0, 0);
		giftshopcatalogHoodie12.name = "1_2";
		giftshopcatalogHoodie12.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie12);

		// giftshopcatalogHoodie13
		const giftshopcatalogHoodie13 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie9");
		giftshopcatalogHoodie13.setOrigin(0, 0);
		giftshopcatalogHoodie13.name = "1_3";
		giftshopcatalogHoodie13.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie13);

		// giftshopcatalogHoodie14
		const giftshopcatalogHoodie14 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie10");
		giftshopcatalogHoodie14.setOrigin(0, 0);
		giftshopcatalogHoodie14.name = "1_4";
		giftshopcatalogHoodie14.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie14);

		// giftshopcatalogHoodie20
		const giftshopcatalogHoodie20 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie11");
		giftshopcatalogHoodie20.setOrigin(0, 0);
		giftshopcatalogHoodie20.name = "2_0";
		giftshopcatalogHoodie20.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie20);

		// giftshopcatalogHoodie21
		const giftshopcatalogHoodie21 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie12");
		giftshopcatalogHoodie21.setOrigin(0, 0);
		giftshopcatalogHoodie21.name = "2_1";
		giftshopcatalogHoodie21.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie21);

		// giftshopcatalogHoodie22
		const giftshopcatalogHoodie22 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie13");
		giftshopcatalogHoodie22.setOrigin(0, 0);
		giftshopcatalogHoodie22.name = "2_2";
		giftshopcatalogHoodie22.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie22);

		// giftshopcatalogHoodie23
		const giftshopcatalogHoodie23 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie14");
		giftshopcatalogHoodie23.setOrigin(0, 0);
		giftshopcatalogHoodie23.name = "2_3";
		giftshopcatalogHoodie23.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie23);

		// giftshopcatalogHoodie24
		const giftshopcatalogHoodie24 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie15");
		giftshopcatalogHoodie24.setOrigin(0, 0);
		giftshopcatalogHoodie24.name = "2_4";
		giftshopcatalogHoodie24.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie24);

		// giftshopcatalogHoodie30
		const giftshopcatalogHoodie30 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie16");
		giftshopcatalogHoodie30.setOrigin(0, 0);
		giftshopcatalogHoodie30.name = "3_0";
		giftshopcatalogHoodie30.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie30);

		// giftshopcatalogHoodie31
		const giftshopcatalogHoodie31 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie17");
		giftshopcatalogHoodie31.setOrigin(0, 0);
		giftshopcatalogHoodie31.name = "3_1";
		giftshopcatalogHoodie31.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie31);

		// giftshopcatalogHoodie32
		const giftshopcatalogHoodie32 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie18");
		giftshopcatalogHoodie32.setOrigin(0, 0);
		giftshopcatalogHoodie32.name = "3_2";
		giftshopcatalogHoodie32.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie32);

		// giftshopcatalogHoodie33
		const giftshopcatalogHoodie33 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie19");
		giftshopcatalogHoodie33.setOrigin(0, 0);
		giftshopcatalogHoodie33.name = "3_3";
		giftshopcatalogHoodie33.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie33);

		// giftshopcatalogHoodie34
		const giftshopcatalogHoodie34 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie20");
		giftshopcatalogHoodie34.setOrigin(0, 0);
		giftshopcatalogHoodie34.name = "3_4";
		giftshopcatalogHoodie34.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie34);

		// giftshopcatalogHoodie40
		const giftshopcatalogHoodie40 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie21");
		giftshopcatalogHoodie40.setOrigin(0, 0);
		giftshopcatalogHoodie40.name = "4_0";
		giftshopcatalogHoodie40.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie40);

		// giftshopcatalogHoodie41
		const giftshopcatalogHoodie41 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie22");
		giftshopcatalogHoodie41.setOrigin(0, 0);
		giftshopcatalogHoodie41.name = "4_1";
		giftshopcatalogHoodie41.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie41);

		// giftshopcatalogHoodie42
		const giftshopcatalogHoodie42 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie23");
		giftshopcatalogHoodie42.setOrigin(0, 0);
		giftshopcatalogHoodie42.name = "4_2";
		giftshopcatalogHoodie42.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie42);

		// giftshopcatalogHoodie43
		const giftshopcatalogHoodie43 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie24");
		giftshopcatalogHoodie43.setOrigin(0, 0);
		giftshopcatalogHoodie43.name = "4_3";
		giftshopcatalogHoodie43.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie43);

		// giftshopcatalogHoodie44
		const giftshopcatalogHoodie44 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie25");
		giftshopcatalogHoodie44.setOrigin(0, 0);
		giftshopcatalogHoodie44.name = "4_4";
		giftshopcatalogHoodie44.visible = false;
		giftshopcatalogHoodieDesigns.add(giftshopcatalogHoodie44);

		// giftshopcatalogPage11HoodieColour0Button
		const giftshopcatalogPage11HoodieColour0Button = this.add.zone(230, 303.5, 94, 95);
		giftshopcatalogPage11HoodieColour0Button.visible = false;

		// giftshopcatalogPage11HoodieColour1Button
		const giftshopcatalogPage11HoodieColour1Button = this.add.zone(321.5, 307.5, 95, 95);
		giftshopcatalogPage11HoodieColour1Button.visible = false;

		// giftshopcatalogPage11HoodieColour2Button
		const giftshopcatalogPage11HoodieColour2Button = this.add.zone(413.5, 311, 95, 94);
		giftshopcatalogPage11HoodieColour2Button.visible = false;

		// giftshopcatalogPage11HoodieColour3Button
		const giftshopcatalogPage11HoodieColour3Button = this.add.zone(506.5, 314.5, 95, 95);
		giftshopcatalogPage11HoodieColour3Button.visible = false;

		// giftshopcatalogPage11HoodieColour4Button
		const giftshopcatalogPage11HoodieColour4Button = this.add.zone(601, 318.5, 94, 95);
		giftshopcatalogPage11HoodieColour4Button.visible = false;

		// giftshopcatalogPage11HoodieDesign0Button
		const giftshopcatalogPage11HoodieDesign0Button = this.add.zone(232, 521.5, 156, 139);
		giftshopcatalogPage11HoodieDesign0Button.visible = false;

		// giftshopcatalogPage11HoodieDesign1Button
		const giftshopcatalogPage11HoodieDesign1Button = this.add.zone(320, 534.5, 114, 99);
		giftshopcatalogPage11HoodieDesign1Button.visible = false;

		// giftshopcatalogPage11HoodieDesign2Button
		const giftshopcatalogPage11HoodieDesign2Button = this.add.zone(432.5, 558, 155, 130);
		giftshopcatalogPage11HoodieDesign2Button.visible = false;

		// giftshopcatalogPage11HoodieDesign3Button
		const giftshopcatalogPage11HoodieDesign3Button = this.add.zone(500, 543.5, 100, 95);
		giftshopcatalogPage11HoodieDesign3Button.visible = false;

		// giftshopcatalogPage11HoodieDesign4Button
		const giftshopcatalogPage11HoodieDesign4Button = this.add.zone(654.5, 547, 221, 94);
		giftshopcatalogPage11HoodieDesign4Button.visible = false;

		// giftshopcatalogPage11HoodieBuyButton
		const giftshopcatalogPage11HoodieBuyButton = this.add.zone(1176, 266, 148, 90);
		giftshopcatalogPage11HoodieBuyButton.visible = false;

		// giftshopcatalogPage11SecretButton
		const giftshopcatalogPage11SecretButton = this.add.zone(827, 487, 100, 104);
		giftshopcatalogPage11SecretButton.visible = false;

		// giftshopcatalogPage12
		const giftshopcatalogPage12 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page12");
		giftshopcatalogPage12.setOrigin(0, 0);
		giftshopcatalogPage12.visible = false;

		// giftshopcatalogPage12Item21002BuyButton
		const giftshopcatalogPage12Item21002BuyButton = this.add.zone(394.5, 396, 159, 48);
		giftshopcatalogPage12Item21002BuyButton.visible = false;

		// giftshopcatalogPage12Item24279BuyButton
		const giftshopcatalogPage12Item24279BuyButton = this.add.zone(393.5, 744, 159, 48);
		giftshopcatalogPage12Item24279BuyButton.visible = false;

		// giftshopcatalogPage13
		const giftshopcatalogPage13 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page13");
		giftshopcatalogPage13.setOrigin(0, 0);
		giftshopcatalogPage13.visible = false;

		// giftshopcatalogPage13Item24280BuyButton
		const giftshopcatalogPage13Item24280BuyButton = this.add.zone(1107.5, 764, 159, 48);
		giftshopcatalogPage13Item24280BuyButton.visible = false;

		// giftshopcatalogPage13Item1725BuyButton
		const giftshopcatalogPage13Item1725BuyButton = this.add.zone(1107.5, 418.5, 159, 47);
		giftshopcatalogPage13Item1725BuyButton.visible = false;

		// giftshopcatalogPage13SecretButton
		const giftshopcatalogPage13SecretButton = this.add.zone(398.5, 495, 101, 104);
		giftshopcatalogPage13SecretButton.visible = false;

		// giftshopcatalogPage14
		const giftshopcatalogPage14 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page14");
		giftshopcatalogPage14.setOrigin(0, 0);
		giftshopcatalogPage14.visible = false;

		// giftshopcatalogPage14Item21007BuyButton
		const giftshopcatalogPage14Item21007BuyButton = this.add.zone(1308.5, 432, 159, 48);
		giftshopcatalogPage14Item21007BuyButton.visible = false;

		// giftshopcatalogPage14Item21006BuyButton
		const giftshopcatalogPage14Item21006BuyButton = this.add.zone(1131.5, 754, 159, 48);
		giftshopcatalogPage14Item21006BuyButton.visible = false;

		// giftshopcatalogPage14Item21008BuyButton
		const giftshopcatalogPage14Item21008BuyButton = this.add.zone(952.5, 432, 159, 48);
		giftshopcatalogPage14Item21008BuyButton.visible = false;

		// giftshopcatalogPage14Item24293BuyButton
		const giftshopcatalogPage14Item24293BuyButton = this.add.zone(387.5, 754, 159, 48);
		giftshopcatalogPage14Item24293BuyButton.visible = false;

		// giftshopcatalogPage14Item1722BuyButton
		const giftshopcatalogPage14Item1722BuyButton = this.add.zone(390.5, 432, 159, 48);
		giftshopcatalogPage14Item1722BuyButton.visible = false;

		// giftshopcatalogPage15
		const giftshopcatalogPage15 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page15");
		giftshopcatalogPage15.setOrigin(0, 0);
		giftshopcatalogPage15.visible = false;

		// giftshopcatalogPage15Item21004BuyButton
		const giftshopcatalogPage15Item21004BuyButton = this.add.zone(1308.5, 431, 159, 48);
		giftshopcatalogPage15Item21004BuyButton.visible = false;

		// giftshopcatalogPage15Item21003BuyButton
		const giftshopcatalogPage15Item21003BuyButton = this.add.zone(952.5, 431, 159, 48);
		giftshopcatalogPage15Item21003BuyButton.visible = false;

		// giftshopcatalogPage15Item21005BuyButton
		const giftshopcatalogPage15Item21005BuyButton = this.add.zone(1131.5, 755, 159, 48);
		giftshopcatalogPage15Item21005BuyButton.visible = false;

		// giftshopcatalogPage15Item24294BuyButton
		const giftshopcatalogPage15Item24294BuyButton = this.add.zone(387.5, 755, 159, 48);
		giftshopcatalogPage15Item24294BuyButton.visible = false;

		// giftshopcatalogPage15Item1721BuyButton
		const giftshopcatalogPage15Item1721BuyButton = this.add.zone(387.5, 431, 159, 48);
		giftshopcatalogPage15Item1721BuyButton.visible = false;

		// giftshopcatalogPage16
		const giftshopcatalogPage16 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page16");
		giftshopcatalogPage16.setOrigin(0, 0);
		giftshopcatalogPage16.visible = false;

		// giftshopcatalogPage16Item21009BuyButton
		const giftshopcatalogPage16Item21009BuyButton = this.add.zone(1097.5, 394, 159, 48);
		giftshopcatalogPage16Item21009BuyButton.visible = false;

		// giftshopcatalogPage16Item21010BuyButton
		const giftshopcatalogPage16Item21010BuyButton = this.add.zone(394.5, 394, 159, 48);
		giftshopcatalogPage16Item21010BuyButton.visible = false;

		// giftshopcatalogPage16Item24291BuyButton
		const giftshopcatalogPage16Item24291BuyButton = this.add.zone(393.5, 767, 159, 48);
		giftshopcatalogPage16Item24291BuyButton.visible = false;

		// giftshopcatalogPage16Item24292BuyButton
		const giftshopcatalogPage16Item24292BuyButton = this.add.zone(1103.5, 767, 159, 48);
		giftshopcatalogPage16Item24292BuyButton.visible = false;

		// giftshopcatalogPage17
		const giftshopcatalogPage17 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page17");
		giftshopcatalogPage17.setOrigin(0, 0);
		giftshopcatalogPage17.visible = false;

		// giftshopcatalogPage17Item24281BuyButton
		const giftshopcatalogPage17Item24281BuyButton = this.add.zone(186.5, 333, 159, 48);
		giftshopcatalogPage17Item24281BuyButton.visible = false;

		// giftshopcatalogPage17Item24282BuyButton
		const giftshopcatalogPage17Item24282BuyButton = this.add.zone(591.5, 333, 159, 48);
		giftshopcatalogPage17Item24282BuyButton.visible = false;

		// giftshopcatalogPage17Item24283BuyButton
		const giftshopcatalogPage17Item24283BuyButton = this.add.zone(908.5, 333, 159, 48);
		giftshopcatalogPage17Item24283BuyButton.visible = false;

		// giftshopcatalogPage17Item24284BuyButton
		const giftshopcatalogPage17Item24284BuyButton = this.add.zone(1335.5, 333, 159, 48);
		giftshopcatalogPage17Item24284BuyButton.visible = false;

		// giftshopcatalogPage17Item24285BuyButton
		const giftshopcatalogPage17Item24285BuyButton = this.add.zone(1123.5, 589.5, 159, 47);
		giftshopcatalogPage17Item24285BuyButton.visible = false;

		// giftshopcatalogPage17Item24286BuyButton
		const giftshopcatalogPage17Item24286BuyButton = this.add.zone(186.5, 824, 159, 48);
		giftshopcatalogPage17Item24286BuyButton.visible = false;

		// giftshopcatalogPage17Item24287BuyButton
		const giftshopcatalogPage17Item24287BuyButton = this.add.zone(591.5, 824, 159, 48);
		giftshopcatalogPage17Item24287BuyButton.visible = false;

		// giftshopcatalogPage17Item24288BuyButton
		const giftshopcatalogPage17Item24288BuyButton = this.add.zone(388.5, 589.5, 159, 47);
		giftshopcatalogPage17Item24288BuyButton.visible = false;

		// giftshopcatalogPage17Item24289BuyButton
		const giftshopcatalogPage17Item24289BuyButton = this.add.zone(908.5, 824, 159, 48);
		giftshopcatalogPage17Item24289BuyButton.visible = false;

		// giftshopcatalogPage17Item24290BuyButton
		const giftshopcatalogPage17Item24290BuyButton = this.add.zone(1335.5, 824, 159, 48);
		giftshopcatalogPage17Item24290BuyButton.visible = false;

		// giftshopcatalogPage18
		const giftshopcatalogPage18 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page18");
		giftshopcatalogPage18.setOrigin(0, 0);
		giftshopcatalogPage18.visible = false;

		// giftshopcatalogPage18Item1239BuyButton
		const giftshopcatalogPage18Item1239BuyButton = this.add.zone(269.5, 427.5, 161, 49);
		giftshopcatalogPage18Item1239BuyButton.visible = false;

		// giftshopcatalogPage18Item1759BuyButton
		const giftshopcatalogPage18Item1759BuyButton = this.add.zone(956.5, 427.5, 161, 49);
		giftshopcatalogPage18Item1759BuyButton.visible = false;

		// giftshopcatalogPage18Item1259BuyButton
		const giftshopcatalogPage18Item1259BuyButton = this.add.zone(1249.5, 427.5, 161, 49);
		giftshopcatalogPage18Item1259BuyButton.visible = false;

		// giftshopcatalogPage18Item5229BuyButton
		const giftshopcatalogPage18Item5229BuyButton = this.add.zone(542.5, 427.5, 161, 49);
		giftshopcatalogPage18Item5229BuyButton.visible = false;

		// giftshopcatalogPage18Item5197BuyButton
		const giftshopcatalogPage18Item5197BuyButton = this.add.zone(269.5, 720.5, 161, 49);
		giftshopcatalogPage18Item5197BuyButton.visible = false;

		// giftshopcatalogPage18Item5110BuyButton
		const giftshopcatalogPage18Item5110BuyButton = this.add.zone(542.5, 720.5, 161, 49);
		giftshopcatalogPage18Item5110BuyButton.visible = false;

		// giftshopcatalogPage18Item6171BuyButton
		const giftshopcatalogPage18Item6171BuyButton = this.add.zone(956.5, 720.5, 161, 49);
		giftshopcatalogPage18Item6171BuyButton.visible = false;

		// giftshopcatalogPage18Item6204BuyButton
		const giftshopcatalogPage18Item6204BuyButton = this.add.zone(1249.5, 720.5, 161, 49);
		giftshopcatalogPage18Item6204BuyButton.visible = false;

		// giftshopcatalogPage19
		const giftshopcatalogPage19 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page19");
		giftshopcatalogPage19.setOrigin(0, 0);
		giftshopcatalogPage19.visible = false;

		// giftshopcatalogPage19Item1774BuyButton
		const giftshopcatalogPage19Item1774BuyButton = this.add.zone(151.5, 425, 159, 48);
		giftshopcatalogPage19Item1774BuyButton.visible = false;

		// giftshopcatalogPage19Item1775BuyButton
		const giftshopcatalogPage19Item1775BuyButton = this.add.zone(351.5, 425, 159, 48);
		giftshopcatalogPage19Item1775BuyButton.visible = false;

		// giftshopcatalogPage19Item1782BuyButton
		const giftshopcatalogPage19Item1782BuyButton = this.add.zone(611.5, 425, 159, 48);
		giftshopcatalogPage19Item1782BuyButton.visible = false;

		// giftshopcatalogPage19Item24036BuyButton
		const giftshopcatalogPage19Item24036BuyButton = this.add.zone(240.5, 789, 159, 48);
		giftshopcatalogPage19Item24036BuyButton.visible = false;

		// giftshopcatalogPage19Item24039BuyButton
		const giftshopcatalogPage19Item24039BuyButton = this.add.zone(611.5, 789, 159, 48);
		giftshopcatalogPage19Item24039BuyButton.visible = false;

		// giftshopcatalogPage19SecretButton
		const giftshopcatalogPage19SecretButton = this.add.zone(1192, 218, 98, 104);
		giftshopcatalogPage19SecretButton.visible = false;

		// giftshopcatalogPage20
		const giftshopcatalogPage20 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page20");
		giftshopcatalogPage20.setOrigin(0, 0);
		giftshopcatalogPage20.visible = false;

		// giftshopcatalogPage20Item1083BuyButton
		const giftshopcatalogPage20Item1083BuyButton = this.add.zone(271.5, 399.5, 159, 47);
		giftshopcatalogPage20Item1083BuyButton.visible = false;

		// giftshopcatalogPage20Item1776BuyButton
		const giftshopcatalogPage20Item1776BuyButton = this.add.zone(968.5, 399.5, 159, 47);
		giftshopcatalogPage20Item1776BuyButton.visible = false;

		// giftshopcatalogPage20Item4119BuyButton
		const giftshopcatalogPage20Item4119BuyButton = this.add.zone(271.5, 762, 159, 48);
		giftshopcatalogPage20Item4119BuyButton.visible = false;

		// giftshopcatalogPage20Item6035BuyButton
		const giftshopcatalogPage20Item6035BuyButton = this.add.zone(583.5, 762, 159, 48);
		giftshopcatalogPage20Item6035BuyButton.visible = false;

		// giftshopcatalogPage20Item5423BuyButton
		const giftshopcatalogPage20Item5423BuyButton = this.add.zone(583.5, 399.5, 159, 47);
		giftshopcatalogPage20Item5423BuyButton.visible = false;

		// giftshopcatalogPage20Item6260BuyButton
		const giftshopcatalogPage20Item6260BuyButton = this.add.zone(974.5, 762, 159, 48);
		giftshopcatalogPage20Item6260BuyButton.visible = false;

		// giftshopcatalogPage20Item4660BuyButton
		const giftshopcatalogPage20Item4660BuyButton = this.add.zone(1256.5, 399.5, 159, 47);
		giftshopcatalogPage20Item4660BuyButton.visible = false;

		// giftshopcatalogPage20Item24299BuyButton
		const giftshopcatalogPage20Item24299BuyButton = this.add.zone(1256.5, 762, 159, 48);
		giftshopcatalogPage20Item24299BuyButton.visible = false;

		// giftshopcatalogPage21
		const giftshopcatalogPage21 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page21");
		giftshopcatalogPage21.setOrigin(0, 0);
		giftshopcatalogPage21.visible = false;

		// giftshopcatalogPage21Item1154BuyButton
		const giftshopcatalogPage21Item1154BuyButton = this.add.zone(1264.5, 318, 159, 48);
		giftshopcatalogPage21Item1154BuyButton.visible = false;

		// giftshopcatalogPage21Item1157BuyButton
		const giftshopcatalogPage21Item1157BuyButton = this.add.zone(971.5, 425, 159, 48);
		giftshopcatalogPage21Item1157BuyButton.visible = false;

		// giftshopcatalogPage21Item4231BuyButton
		const giftshopcatalogPage21Item4231BuyButton = this.add.zone(965.5, 783, 159, 48);
		giftshopcatalogPage21Item4231BuyButton.visible = false;

		// giftshopcatalogPage21Item6216BuyButton
		const giftshopcatalogPage21Item6216BuyButton = this.add.zone(1264.5, 867, 159, 48);
		giftshopcatalogPage21Item6216BuyButton.visible = false;

		// giftshopcatalogPage21Item24040BuyButton
		const giftshopcatalogPage21Item24040BuyButton = this.add.zone(1269.5, 650, 159, 48);
		giftshopcatalogPage21Item24040BuyButton.visible = false;

		// giftshopcatalogPage21SecretButton
		const giftshopcatalogPage21SecretButton = this.add.zone(672.5, 615.5, 101, 107);
		giftshopcatalogPage21SecretButton.visible = false;

		// giftshopcatalogPage22
		const giftshopcatalogPage22 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page22");
		giftshopcatalogPage22.setOrigin(0, 0);
		giftshopcatalogPage22.visible = false;

		// giftshopcatalogPage22Item1153BuyButton
		const giftshopcatalogPage22Item1153BuyButton = this.add.zone(1135.5, 399, 159, 48);
		giftshopcatalogPage22Item1153BuyButton.visible = false;

		// giftshopcatalogPage22Item4388BuyButton
		const giftshopcatalogPage22Item4388BuyButton = this.add.zone(1284.5, 737, 159, 48);
		giftshopcatalogPage22Item4388BuyButton.visible = false;

		// giftshopcatalogPage22Item4228BuyButton
		const giftshopcatalogPage22Item4228BuyButton = this.add.zone(957.5, 739, 159, 48);
		giftshopcatalogPage22Item4228BuyButton.visible = false;

		// giftshopcatalogPage22Item5109BuyButton
		const giftshopcatalogPage22Item5109BuyButton = this.add.zone(268.5, 400.5, 159, 47);
		giftshopcatalogPage22Item5109BuyButton.visible = false;

		// giftshopcatalogPage22Item5108BuyButton
		const giftshopcatalogPage22Item5108BuyButton = this.add.zone(479.5, 739, 159, 48);
		giftshopcatalogPage22Item5108BuyButton.visible = false;

		// giftshopcatalogPage22SecretButton
		const giftshopcatalogPage22SecretButton = this.add.zone(220.5, 841.5, 103, 105);
		giftshopcatalogPage22SecretButton.visible = false;

		// giftshopcatalogPage23
		const giftshopcatalogPage23 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page23");
		giftshopcatalogPage23.setOrigin(0, 0);
		giftshopcatalogPage23.visible = false;

		// giftshopcatalogPage23Item1420BuyButton
		const giftshopcatalogPage23Item1420BuyButton = this.add.zone(379.5, 437.5, 159, 47);
		giftshopcatalogPage23Item1420BuyButton.visible = false;

		// giftshopcatalogPage23Item4634BuyButton
		const giftshopcatalogPage23Item4634BuyButton = this.add.zone(379.5, 756, 159, 48);
		giftshopcatalogPage23Item4634BuyButton.visible = false;

		// giftshopcatalogPage23Item1417BuyButton
		const giftshopcatalogPage23Item1417BuyButton = this.add.zone(975.5, 411, 159, 48);
		giftshopcatalogPage23Item1417BuyButton.visible = false;

		// giftshopcatalogPage23Item2065BuyButton
		const giftshopcatalogPage23Item2065BuyButton = this.add.zone(1299.5, 411, 159, 48);
		giftshopcatalogPage23Item2065BuyButton.visible = false;

		// giftshopcatalogPage23Item4630BuyButton
		const giftshopcatalogPage23Item4630BuyButton = this.add.zone(975.5, 786, 159, 48);
		giftshopcatalogPage23Item4630BuyButton.visible = false;

		// giftshopcatalogPage23Item3125BuyButton
		const giftshopcatalogPage23Item3125BuyButton = this.add.zone(1301.5, 776, 159, 48);
		giftshopcatalogPage23Item3125BuyButton.visible = false;

		// giftshopcatalogPage24
		const giftshopcatalogPage24 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page24");
		giftshopcatalogPage24.setOrigin(0, 0);
		giftshopcatalogPage24.visible = false;

		// giftshopcatalogPage24Item1418BuyButton
		const giftshopcatalogPage24Item1418BuyButton = this.add.zone(272.5, 409, 159, 48);
		giftshopcatalogPage24Item1418BuyButton.visible = false;

		// giftshopcatalogPage24Item4631BuyButton
		const giftshopcatalogPage24Item4631BuyButton = this.add.zone(272.5, 768, 159, 48);
		giftshopcatalogPage24Item4631BuyButton.visible = false;

		// giftshopcatalogPage24Item5155BuyButton
		const giftshopcatalogPage24Item5155BuyButton = this.add.zone(556.5, 609, 159, 48);
		giftshopcatalogPage24Item5155BuyButton.visible = false;

		// giftshopcatalogPage24Item1416BuyButton
		const giftshopcatalogPage24Item1416BuyButton = this.add.zone(992.5, 409, 159, 48);
		giftshopcatalogPage24Item1416BuyButton.visible = false;

		// giftshopcatalogPage24Item4628BuyButton
		const giftshopcatalogPage24Item4628BuyButton = this.add.zone(992.5, 768, 159, 48);
		giftshopcatalogPage24Item4628BuyButton.visible = false;

		// giftshopcatalogPage24Item5154BuyButton
		const giftshopcatalogPage24Item5154BuyButton = this.add.zone(1277.5, 609, 159, 48);
		giftshopcatalogPage24Item5154BuyButton.visible = false;

		// giftshopcatalogPage25
		const giftshopcatalogPage25 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page25");
		giftshopcatalogPage25.setOrigin(0, 0);
		giftshopcatalogPage25.visible = false;

		// giftshopcatalogPage25Item4632BuyButton
		const giftshopcatalogPage25Item4632BuyButton = this.add.zone(372.5, 750, 159, 48);
		giftshopcatalogPage25Item4632BuyButton.visible = false;

		// giftshopcatalogPage25Item1419BuyButton
		const giftshopcatalogPage25Item1419BuyButton = this.add.zone(372.5, 383, 159, 48);
		giftshopcatalogPage25Item1419BuyButton.visible = false;

		// giftshopcatalogPage25Item2066BuyButton
		const giftshopcatalogPage25Item2066BuyButton = this.add.zone(1127.5, 383, 159, 48);
		giftshopcatalogPage25Item2066BuyButton.visible = false;

		// giftshopcatalogPage25Item4633BuyButton
		const giftshopcatalogPage25Item4633BuyButton = this.add.zone(1128.5, 750, 159, 48);
		giftshopcatalogPage25Item4633BuyButton.visible = false;

		// giftshopcatalogPage26
		const giftshopcatalogPage26 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page26");
		giftshopcatalogPage26.setOrigin(0, 0);
		giftshopcatalogPage26.visible = false;

		// giftshopcatalogPage26Item1576BuyButton
		const giftshopcatalogPage26Item1576BuyButton = this.add.zone(373.5, 410, 159, 48);
		giftshopcatalogPage26Item1576BuyButton.visible = false;

		// giftshopcatalogPage26Item4830BuyButton
		const giftshopcatalogPage26Item4830BuyButton = this.add.zone(374.5, 755, 159, 48);
		giftshopcatalogPage26Item4830BuyButton.visible = false;

		// giftshopcatalogPage26Item1578BuyButton
		const giftshopcatalogPage26Item1578BuyButton = this.add.zone(1114.5, 410, 159, 48);
		giftshopcatalogPage26Item1578BuyButton.visible = false;

		// giftshopcatalogPage26Item4832BuyButton
		const giftshopcatalogPage26Item4832BuyButton = this.add.zone(1126.5, 755, 159, 48);
		giftshopcatalogPage26Item4832BuyButton.visible = false;

		// giftshopcatalogPage27
		const giftshopcatalogPage27 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page27");
		giftshopcatalogPage27.setOrigin(0, 0);
		giftshopcatalogPage27.visible = false;

		// giftshopcatalogPage27Item7188BuyButton
		const giftshopcatalogPage27Item7188BuyButton = this.add.zone(517.5, 124.5, 97, 97);
		giftshopcatalogPage27Item7188BuyButton.visible = false;

		// giftshopcatalogPage27Item7148BuyButton
		const giftshopcatalogPage27Item7148BuyButton = this.add.zone(634.5, 256.5, 97, 97);
		giftshopcatalogPage27Item7148BuyButton.visible = false;

		// giftshopcatalogPage27Item514BuyButton
		const giftshopcatalogPage27Item514BuyButton = this.add.zone(150.5, 383.5, 97, 97);
		giftshopcatalogPage27Item514BuyButton.visible = false;

		// giftshopcatalogPage27Item533BuyButton
		const giftshopcatalogPage27Item533BuyButton = this.add.zone(273.5, 383.5, 97, 97);
		giftshopcatalogPage27Item533BuyButton.visible = false;

		// giftshopcatalogPage27Item502BuyButton
		const giftshopcatalogPage27Item502BuyButton = this.add.zone(395.5, 383.5, 97, 97);
		giftshopcatalogPage27Item502BuyButton.visible = false;

		// giftshopcatalogPage27Item7096BuyButton
		const giftshopcatalogPage27Item7096BuyButton = this.add.zone(512.5, 383.5, 97, 97);
		giftshopcatalogPage27Item7096BuyButton.visible = false;

		// giftshopcatalogPage27Item504BuyButton
		const giftshopcatalogPage27Item504BuyButton = this.add.zone(634.5, 383.5, 97, 97);
		giftshopcatalogPage27Item504BuyButton.visible = false;

		// giftshopcatalogPage27Item538BuyButton
		const giftshopcatalogPage27Item538BuyButton = this.add.zone(154.5, 517.5, 97, 97);
		giftshopcatalogPage27Item538BuyButton.visible = false;

		// giftshopcatalogPage27Item529BuyButton
		const giftshopcatalogPage27Item529BuyButton = this.add.zone(274.5, 517.5, 97, 97);
		giftshopcatalogPage27Item529BuyButton.visible = false;

		// giftshopcatalogPage27Item505BuyButton
		const giftshopcatalogPage27Item505BuyButton = this.add.zone(396.5, 517.5, 97, 97);
		giftshopcatalogPage27Item505BuyButton.visible = false;

		// giftshopcatalogPage27Item500BuyButton
		const giftshopcatalogPage27Item500BuyButton = this.add.zone(512.5, 517.5, 97, 97);
		giftshopcatalogPage27Item500BuyButton.visible = false;

		// giftshopcatalogPage27Item535BuyButton
		const giftshopcatalogPage27Item535BuyButton = this.add.zone(634.5, 517.5, 97, 97);
		giftshopcatalogPage27Item535BuyButton.visible = false;

		// giftshopcatalogPage27Item525BuyButton
		const giftshopcatalogPage27Item525BuyButton = this.add.zone(151.5, 653.5, 97, 97);
		giftshopcatalogPage27Item525BuyButton.visible = false;

		// giftshopcatalogPage27Item506BuyButton
		const giftshopcatalogPage27Item506BuyButton = this.add.zone(277.5, 653.5, 97, 97);
		giftshopcatalogPage27Item506BuyButton.visible = false;

		// giftshopcatalogPage27Item536BuyButton
		const giftshopcatalogPage27Item536BuyButton = this.add.zone(396.5, 653.5, 97, 97);
		giftshopcatalogPage27Item536BuyButton.visible = false;

		// giftshopcatalogPage27Item540BuyButton
		const giftshopcatalogPage27Item540BuyButton = this.add.zone(513.5, 653.5, 97, 97);
		giftshopcatalogPage27Item540BuyButton.visible = false;

		// giftshopcatalogPage27Item507BuyButton
		const giftshopcatalogPage27Item507BuyButton = this.add.zone(634.5, 653.5, 97, 97);
		giftshopcatalogPage27Item507BuyButton.visible = false;

		// giftshopcatalogPage27Item542BuyButton
		const giftshopcatalogPage27Item542BuyButton = this.add.zone(152.5, 792.5, 97, 97);
		giftshopcatalogPage27Item542BuyButton.visible = false;

		// giftshopcatalogPage27Item546BuyButton
		const giftshopcatalogPage27Item546BuyButton = this.add.zone(274.5, 792.5, 97, 97);
		giftshopcatalogPage27Item546BuyButton.visible = false;

		// giftshopcatalogPage27Item548BuyButton
		const giftshopcatalogPage27Item548BuyButton = this.add.zone(396.5, 792.5, 97, 97);
		giftshopcatalogPage27Item548BuyButton.visible = false;

		// giftshopcatalogPage27Item530BuyButton
		const giftshopcatalogPage27Item530BuyButton = this.add.zone(512.5, 792.5, 97, 97);
		giftshopcatalogPage27Item530BuyButton.visible = false;

		// giftshopcatalogPage27Item508BuyButton
		const giftshopcatalogPage27Item508BuyButton = this.add.zone(634.5, 792.5, 97, 97);
		giftshopcatalogPage27Item508BuyButton.visible = false;

		// giftshopcatalogPage27Item521BuyButton
		const giftshopcatalogPage27Item521BuyButton = this.add.zone(1341.5, 116.5, 97, 97);
		giftshopcatalogPage27Item521BuyButton.visible = false;

		// giftshopcatalogPage27Item516BuyButton
		const giftshopcatalogPage27Item516BuyButton = this.add.zone(1223.5, 116.5, 97, 97);
		giftshopcatalogPage27Item516BuyButton.visible = false;

		// giftshopcatalogPage27Item544BuyButton
		const giftshopcatalogPage27Item544BuyButton = this.add.zone(1106.5, 116.5, 97, 97);
		giftshopcatalogPage27Item544BuyButton.visible = false;

		// giftshopcatalogPage27Item515BuyButton
		const giftshopcatalogPage27Item515BuyButton = this.add.zone(993.5, 116.5, 97, 97);
		giftshopcatalogPage27Item515BuyButton.visible = false;

		// giftshopcatalogPage27Item523BuyButton
		const giftshopcatalogPage27Item523BuyButton = this.add.zone(880.5, 116.5, 97, 97);
		giftshopcatalogPage27Item523BuyButton.visible = false;

		// giftshopcatalogPage27Item519BuyButton
		const giftshopcatalogPage27Item519BuyButton = this.add.zone(1341.5, 246.5, 97, 97);
		giftshopcatalogPage27Item519BuyButton.visible = false;

		// giftshopcatalogPage27Item541BuyButton
		const giftshopcatalogPage27Item541BuyButton = this.add.zone(1220.5, 246.5, 97, 97);
		giftshopcatalogPage27Item541BuyButton.visible = false;

		// giftshopcatalogPage27Item503BuyButton
		const giftshopcatalogPage27Item503BuyButton = this.add.zone(1109.5, 246.5, 97, 97);
		giftshopcatalogPage27Item503BuyButton.visible = false;

		// giftshopcatalogPage27Item510BuyButton
		const giftshopcatalogPage27Item510BuyButton = this.add.zone(993.5, 246.5, 97, 97);
		giftshopcatalogPage27Item510BuyButton.visible = false;

		// giftshopcatalogPage27Item509BuyButton
		const giftshopcatalogPage27Item509BuyButton = this.add.zone(881.5, 246.5, 97, 97);
		giftshopcatalogPage27Item509BuyButton.visible = false;

		// giftshopcatalogPage27Item545BuyButton
		const giftshopcatalogPage27Item545BuyButton = this.add.zone(880.5, 378.5, 97, 97);
		giftshopcatalogPage27Item545BuyButton.visible = false;

		// giftshopcatalogPage27Item531BuyButton
		const giftshopcatalogPage27Item531BuyButton = this.add.zone(994.5, 378.5, 97, 97);
		giftshopcatalogPage27Item531BuyButton.visible = false;

		// giftshopcatalogPage27Item527BuyButton
		const giftshopcatalogPage27Item527BuyButton = this.add.zone(1111.5, 378.5, 97, 97);
		giftshopcatalogPage27Item527BuyButton.visible = false;

		// giftshopcatalogPage27Item524BuyButton
		const giftshopcatalogPage27Item524BuyButton = this.add.zone(1223.5, 378.5, 97, 97);
		giftshopcatalogPage27Item524BuyButton.visible = false;

		// giftshopcatalogPage27Item501BuyButton
		const giftshopcatalogPage27Item501BuyButton = this.add.zone(1338.5, 378.5, 97, 97);
		giftshopcatalogPage27Item501BuyButton.visible = false;

		// giftshopcatalogPage27Item511BuyButton
		const giftshopcatalogPage27Item511BuyButton = this.add.zone(881.5, 513.5, 97, 97);
		giftshopcatalogPage27Item511BuyButton.visible = false;

		// giftshopcatalogPage27Item528BuyButton
		const giftshopcatalogPage27Item528BuyButton = this.add.zone(994.5, 513.5, 97, 97);
		giftshopcatalogPage27Item528BuyButton.visible = false;

		// giftshopcatalogPage27Item534BuyButton
		const giftshopcatalogPage27Item534BuyButton = this.add.zone(1111.5, 513.5, 97, 97);
		giftshopcatalogPage27Item534BuyButton.visible = false;

		// giftshopcatalogPage27Item512BuyButton
		const giftshopcatalogPage27Item512BuyButton = this.add.zone(1223.5, 513.5, 97, 97);
		giftshopcatalogPage27Item512BuyButton.visible = false;

		// giftshopcatalogPage27Item520BuyButton
		const giftshopcatalogPage27Item520BuyButton = this.add.zone(1341.5, 513.5, 97, 97);
		giftshopcatalogPage27Item520BuyButton.visible = false;

		// giftshopcatalogPage27Item547BuyButton
		const giftshopcatalogPage27Item547BuyButton = this.add.zone(1341.5, 651.5, 97, 97);
		giftshopcatalogPage27Item547BuyButton.visible = false;

		// giftshopcatalogPage27Item522BuyButton
		const giftshopcatalogPage27Item522BuyButton = this.add.zone(1223.5, 651.5, 97, 97);
		giftshopcatalogPage27Item522BuyButton.visible = false;

		// giftshopcatalogPage27Item543BuyButton
		const giftshopcatalogPage27Item543BuyButton = this.add.zone(1110.5, 651.5, 97, 97);
		giftshopcatalogPage27Item543BuyButton.visible = false;

		// giftshopcatalogPage27Item7095BuyButton
		const giftshopcatalogPage27Item7095BuyButton = this.add.zone(992.5, 651.5, 97, 97);
		giftshopcatalogPage27Item7095BuyButton.visible = false;

		// giftshopcatalogPage27Item513BuyButton
		const giftshopcatalogPage27Item513BuyButton = this.add.zone(881.5, 651.5, 97, 97);
		giftshopcatalogPage27Item513BuyButton.visible = false;

		// giftshopcatalogPage27Item537BuyButton
		const giftshopcatalogPage27Item537BuyButton = this.add.zone(877.5, 787.5, 97, 97);
		giftshopcatalogPage27Item537BuyButton.visible = false;

		// giftshopcatalogPage27Item517BuyButton
		const giftshopcatalogPage27Item517BuyButton = this.add.zone(994.5, 787.5, 97, 97);
		giftshopcatalogPage27Item517BuyButton.visible = false;

		// giftshopcatalogPage27Item526BuyButton
		const giftshopcatalogPage27Item526BuyButton = this.add.zone(1111.5, 787.5, 97, 97);
		giftshopcatalogPage27Item526BuyButton.visible = false;

		// giftshopcatalogPage27Item518BuyButton
		const giftshopcatalogPage27Item518BuyButton = this.add.zone(1223.5, 787.5, 97, 97);
		giftshopcatalogPage27Item518BuyButton.visible = false;

		// giftshopcatalogPage27Item539BuyButton
		const giftshopcatalogPage27Item539BuyButton = this.add.zone(1338.5, 787.5, 97, 97);
		giftshopcatalogPage27Item539BuyButton.visible = false;

		// giftshopcatalogPage27Item7182BuyButton
		const giftshopcatalogPage27Item7182BuyButton = this.add.zone(512.5, 256.5, 97, 97);
		giftshopcatalogPage27Item7182BuyButton.visible = false;

		// giftshopcatalogPage27Item7183BuyButton
		const giftshopcatalogPage27Item7183BuyButton = this.add.zone(395.5, 254.5, 97, 97);
		giftshopcatalogPage27Item7183BuyButton.visible = false;

		// giftshopcatalogPage27Item7184BuyButton
		const giftshopcatalogPage27Item7184BuyButton = this.add.zone(276.5, 256.5, 97, 97);
		giftshopcatalogPage27Item7184BuyButton.visible = false;

		// giftshopcatalogPage27Item7185BuyButton
		const giftshopcatalogPage27Item7185BuyButton = this.add.zone(152.5, 253.5, 97, 97);
		giftshopcatalogPage27Item7185BuyButton.visible = false;

		// giftshopcatalogPage27Item7187BuyButton
		const giftshopcatalogPage27Item7187BuyButton = this.add.zone(396.5, 124.5, 97, 97);
		giftshopcatalogPage27Item7187BuyButton.visible = false;

		// giftshopcatalogPage27Item7186BuyButton
		const giftshopcatalogPage27Item7186BuyButton = this.add.zone(283.5, 124.5, 97, 97);
		giftshopcatalogPage27Item7186BuyButton.visible = false;

		// giftshopcatalogPage27Item7189BuyButton
		const giftshopcatalogPage27Item7189BuyButton = this.add.zone(638.5, 124.5, 97, 97);
		giftshopcatalogPage27Item7189BuyButton.visible = false;

		// giftshopcatalogPage28
		const giftshopcatalogPage28 = this.add.image(435, 3, "giftcatalog", "giftcatalog/page28");
		giftshopcatalogPage28.setOrigin(0, 0);
		giftshopcatalogPage28.visible = false;

		// giftshopcatalogCloseButton3
		const giftshopcatalogCloseButton3 = this.add.zone(1167.5, 29, 51, 52);
		giftshopcatalogCloseButton3.visible = false;

		// giftshopcatalogPreviousButton2
		const giftshopcatalogPreviousButton2 = this.add.zone(502, 810, 134, 224);
		giftshopcatalogPreviousButton2.visible = false;

		// giftshopcatalogCoverCoins
		const giftshopcatalogCoverCoins = this.add.image(446, 887, "giftcatalog", "giftcatalog/coins");
		giftshopcatalogCoverCoins.setOrigin(0, 0);

		// giftshopcatalogCoverCoinsText
		const giftshopcatalogCoverCoinsText = this.add.text(635, 935.6, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300"
		});
		giftshopcatalogCoverCoinsText.setOrigin(0.5, 0.5);

		// giftshopcatalogCoins
		const giftshopcatalogCoins = this.add.image(779, 887, "giftcatalog", "giftcatalog/coins");
		giftshopcatalogCoins.setOrigin(0, 0);
		giftshopcatalogCoins.visible = false;

		// giftshopcatalogCoinsText
		const giftshopcatalogCoinsText = this.add.text(968, 935.6, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300"
		});
		giftshopcatalogCoinsText.setOrigin(0.5, 0.5);
		giftshopcatalogCoinsText.visible = false;

		// giftshopcatalogSecretOverlay
		const giftshopcatalogSecretOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		giftshopcatalogSecretOverlay.setOrigin(0, 0);
		giftshopcatalogSecretOverlay.visible = false;

		// giftshopcatalogSecret2
		const giftshopcatalogSecret2 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret2");
		giftshopcatalogSecret2.setOrigin(0, 0);
		giftshopcatalogSecret2.visible = false;

		// giftshopcatalogSecret2Item5132BuyButton
		const giftshopcatalogSecret2Item5132BuyButton = this.add.zone(775.5, 573, 159, 48);
		giftshopcatalogSecret2Item5132BuyButton.visible = false;

		// giftshopcatalogSecret3
		const giftshopcatalogSecret3 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret3");
		giftshopcatalogSecret3.setOrigin(0, 0);
		giftshopcatalogSecret3.visible = false;

		// giftshopcatalogSecret3Item5196BuyButton
		const giftshopcatalogSecret3Item5196BuyButton = this.add.zone(758.5, 564, 159, 48);
		giftshopcatalogSecret3Item5196BuyButton.visible = false;

		// giftshopcatalogSecret4
		const giftshopcatalogSecret4 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret4");
		giftshopcatalogSecret4.setOrigin(0, 0);
		giftshopcatalogSecret4.visible = false;

		// giftshopcatalogSecret4Item368BuyButton
		const giftshopcatalogSecret4Item368BuyButton = this.add.zone(760.5, 449, 159, 48);
		giftshopcatalogSecret4Item368BuyButton.visible = false;

		// giftshopcatalogSecret5
		const giftshopcatalogSecret5 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret5");
		giftshopcatalogSecret5.setOrigin(0, 0);
		giftshopcatalogSecret5.visible = false;

		// giftshopcatalogSecret5Item4638BuyButton
		const giftshopcatalogSecret5Item4638BuyButton = this.add.zone(763.5, 524, 159, 48);
		giftshopcatalogSecret5Item4638BuyButton.visible = false;

		// giftshopcatalogSecret6
		const giftshopcatalogSecret6 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret6");
		giftshopcatalogSecret6.setOrigin(0, 0);
		giftshopcatalogSecret6.visible = false;

		// giftshopcatalogSecret6Item3229BuyButton
		const giftshopcatalogSecret6Item3229BuyButton = this.add.zone(766.5, 497, 159, 48);
		giftshopcatalogSecret6Item3229BuyButton.visible = false;

		// giftshopcatalogSecret7
		const giftshopcatalogSecret7 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret7");
		giftshopcatalogSecret7.setOrigin(0, 0);
		giftshopcatalogSecret7.visible = false;

		// giftshopcatalogSecret7Item6256BuyButton
		const giftshopcatalogSecret7Item6256BuyButton = this.add.zone(764.5, 403, 159, 48);
		giftshopcatalogSecret7Item6256BuyButton.visible = false;

		// giftshopcatalogSecret8
		const giftshopcatalogSecret8 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret8");
		giftshopcatalogSecret8.setOrigin(0, 0);
		giftshopcatalogSecret8.visible = false;

		// giftshopcatalogSecret8Item6257BuyButton
		const giftshopcatalogSecret8Item6257BuyButton = this.add.zone(761.5, 407, 159, 48);
		giftshopcatalogSecret8Item6257BuyButton.visible = false;

		// giftshopcatalogSecret9
		const giftshopcatalogSecret9 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret9");
		giftshopcatalogSecret9.setOrigin(0, 0);
		giftshopcatalogSecret9.visible = false;

		// giftshopcatalogSecret9Item24277BuyButton
		const giftshopcatalogSecret9Item24277BuyButton = this.add.zone(761.5, 604, 159, 48);
		giftshopcatalogSecret9Item24277BuyButton.visible = false;

		// giftshopcatalogSecret10
		const giftshopcatalogSecret10 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret10");
		giftshopcatalogSecret10.setOrigin(0, 0);
		giftshopcatalogSecret10.visible = false;

		// giftshopcatalogSecret10Item24278BuyButton
		const giftshopcatalogSecret10Item24278BuyButton = this.add.zone(761.5, 604, 159, 48);
		giftshopcatalogSecret10Item24278BuyButton.visible = false;

		// giftshopcatalogSecret11
		const giftshopcatalogSecret11 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret11");
		giftshopcatalogSecret11.setOrigin(0, 0);
		giftshopcatalogSecret11.visible = false;

		// giftshopcatalogSecret11Item21001BuyButton
		const giftshopcatalogSecret11Item21001BuyButton = this.add.zone(762.5, 522.5, 133, 45);
		giftshopcatalogSecret11Item21001BuyButton.visible = false;

		// giftshopcatalogSecret12
		const giftshopcatalogSecret12 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret12");
		giftshopcatalogSecret12.setOrigin(0, 0);
		giftshopcatalogSecret12.visible = false;

		// giftshopcatalogSecret12Item21000BuyButton
		const giftshopcatalogSecret12Item21000BuyButton = this.add.zone(762.5, 600.5, 133, 45);
		giftshopcatalogSecret12Item21000BuyButton.visible = false;

		// giftshopcatalogSecret13
		const giftshopcatalogSecret13 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret13");
		giftshopcatalogSecret13.setOrigin(0, 0);
		giftshopcatalogSecret13.visible = false;

		// giftshopcatalogSecret13Item21015BuyButton
		const giftshopcatalogSecret13Item21015BuyButton = this.add.zone(764.5, 524.5, 133, 45);
		giftshopcatalogSecret13Item21015BuyButton.visible = false;

		// giftshopcatalogSecretCloseButton
		const giftshopcatalogSecretCloseButton = this.add.zone(1047, 90, 52, 52);
		giftshopcatalogSecretCloseButton.visible = false;

		const pages = [
			[giftshopcatalogPage1, giftshopcatalogNextButton1, giftshopcatalogCloseButton1, giftshopcatalogCoverCoins, giftshopcatalogCoverCoinsText],
			[giftshopcatalogPage2, giftshopcatalogPenguinColours, giftshopcatalogCloseButton2, giftshopcatalogPage2Item1BuyButton, giftshopcatalogPage2Item2BuyButton, giftshopcatalogPage2Item3BuyButton, giftshopcatalogPage2Item4BuyButton, giftshopcatalogPage2Item5BuyButton, giftshopcatalogPage2Item6BuyButton, giftshopcatalogPage2Item7BuyButton, giftshopcatalogPage2Item8BuyButton, giftshopcatalogPage2Item9BuyButton, giftshopcatalogPage2Item10BuyButton, giftshopcatalogPage2Item11BuyButton, giftshopcatalogPage2Item12BuyButton, giftshopcatalogPage2Item13BuyButton, giftshopcatalogPage2Item15BuyButton, giftshopcatalogPage2Item16BuyButton, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage3, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage3Item9300BuyButton, giftshopcatalogPage3Item9301BuyButton, giftshopcatalogPage3Item9129BuyButton, giftshopcatalogPage3Item9148BuyButton, giftshopcatalogPage3Item9298BuyButton, giftshopcatalogPage3Item9299BuyButton, giftshopcatalogPage3Item9248BuyButton, giftshopcatalogPage3Item9264BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage4, giftshopcatalogGreenPreviews, giftshopcatalogPage4Preview1Button, giftshopcatalogPage4Preview2Button, giftshopcatalogPage4Preview3Button, giftshopcatalogPage4Preview4Button, giftshopcatalogPage4Preview5Button, giftshopcatalogPage4Preview6Button, giftshopcatalogPage4Preview7Button, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage4Item210BuyButton, giftshopcatalogPage4Item1539BuyButton, giftshopcatalogPage4Item717BuyButton, giftshopcatalogPage4Item3154BuyButton, giftshopcatalogPage4Item713BuyButton, giftshopcatalogPage4Item653BuyButton, giftshopcatalogPage4Item203BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage5, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage5Item21020BuyButton, giftshopcatalogPage5Item24303BuyButton, giftshopcatalogPage5Item5527BuyButton, giftshopcatalogPage5SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage6, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage6Item21016BuyButton, giftshopcatalogPage6Item24300BuyButton, giftshopcatalogPage6Item5528BuyButton, giftshopcatalogPage6SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage7, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage7Item21019BuyButton, giftshopcatalogPage7Item24304BuyButton, giftshopcatalogPage7Item6262BuyButton, giftshopcatalogPage7Item5526BuyButton, giftshopcatalogPage7Item6261BuyButton, giftshopcatalogPage7Item21017BuyButton, giftshopcatalogPage7Item24302BuyButton, giftshopcatalogPage7SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage8, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage8Item24044BuyButton, giftshopcatalogPage8Item1786BuyButton, giftshopcatalogPage8Item376BuyButton, giftshopcatalogPage8Item5205BuyButton, giftshopcatalogPage8Item2075BuyButton, giftshopcatalogPage8Item4914BuyButton, giftshopcatalogPage8Item3217BuyButton, giftshopcatalogPage8Item6150BuyButton, giftshopcatalogPage8Item2125BuyButton, giftshopcatalogPage8Item1836BuyButton, giftshopcatalogPage8Secret12Button, giftshopcatalogPage8Secret13Button, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage9, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage9Item1139BuyButton, giftshopcatalogPage9Item4738BuyButton, giftshopcatalogPage9Item358BuyButton, giftshopcatalogPage9Item1497BuyButton, giftshopcatalogPage9Item4739BuyButton, giftshopcatalogPage9Item6208BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage10, giftshopcatalogEyesStyles, giftshopcatalogPage10EyesStyle1Button, giftshopcatalogPage10EyesStyle2Button, giftshopcatalogPage10EyesStyle3Button, giftshopcatalogPage10EyesStyle4Button, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage10EyesBuyButton, giftshopcatalogPage10Item4011BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage11, giftshopcatalogHoodieDesigns, giftshopcatalogPage11HoodieColour0Button, giftshopcatalogPage11HoodieColour1Button, giftshopcatalogPage11HoodieColour2Button, giftshopcatalogPage11HoodieColour3Button, giftshopcatalogPage11HoodieColour4Button, giftshopcatalogPage11HoodieDesign0Button, giftshopcatalogPage11HoodieDesign1Button, giftshopcatalogPage11HoodieDesign2Button, giftshopcatalogPage11HoodieDesign3Button, giftshopcatalogPage11HoodieDesign4Button, giftshopcatalogPage11HoodieBuyButton, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage11SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage12, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage12Item21002BuyButton, giftshopcatalogPage12Item24279BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage13, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage13Item24280BuyButton, giftshopcatalogPage13Item1725BuyButton, giftshopcatalogPage13SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage14, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage14Item21007BuyButton, giftshopcatalogPage14Item21006BuyButton, giftshopcatalogPage14Item21008BuyButton, giftshopcatalogPage14Item24293BuyButton, giftshopcatalogPage14Item1722BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage15, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage15Item21004BuyButton, giftshopcatalogPage15Item21003BuyButton, giftshopcatalogPage15Item21005BuyButton, giftshopcatalogPage15Item24294BuyButton, giftshopcatalogPage15Item1721BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage16, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage16Item21009BuyButton, giftshopcatalogPage16Item21010BuyButton, giftshopcatalogPage16Item24291BuyButton, giftshopcatalogPage16Item24292BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage17, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage17Item24281BuyButton, giftshopcatalogPage17Item24282BuyButton, giftshopcatalogPage17Item24283BuyButton, giftshopcatalogPage17Item24284BuyButton, giftshopcatalogPage17Item24285BuyButton, giftshopcatalogPage17Item24286BuyButton, giftshopcatalogPage17Item24287BuyButton, giftshopcatalogPage17Item24288BuyButton, giftshopcatalogPage17Item24289BuyButton, giftshopcatalogPage17Item24290BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage18, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage18Item1239BuyButton, giftshopcatalogPage18Item1759BuyButton, giftshopcatalogPage18Item1259BuyButton, giftshopcatalogPage18Item5229BuyButton, giftshopcatalogPage18Item5197BuyButton, giftshopcatalogPage18Item5110BuyButton, giftshopcatalogPage18Item6171BuyButton, giftshopcatalogPage18Item6204BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage19, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage19Item1774BuyButton, giftshopcatalogPage19Item1775BuyButton, giftshopcatalogPage19Item1782BuyButton, giftshopcatalogPage19Item24036BuyButton, giftshopcatalogPage19Item24039BuyButton, giftshopcatalogPage19SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage20, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage20Item1083BuyButton, giftshopcatalogPage20Item1776BuyButton, giftshopcatalogPage20Item4119BuyButton, giftshopcatalogPage20Item6035BuyButton, giftshopcatalogPage20Item5423BuyButton, giftshopcatalogPage20Item6260BuyButton, giftshopcatalogPage20Item4660BuyButton, giftshopcatalogPage20Item24299BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage21, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage21Item1154BuyButton, giftshopcatalogPage21Item1157BuyButton, giftshopcatalogPage21Item4231BuyButton, giftshopcatalogPage21Item6216BuyButton, giftshopcatalogPage21Item24040BuyButton, giftshopcatalogPage21SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage22, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage22Item1153BuyButton, giftshopcatalogPage22Item4388BuyButton, giftshopcatalogPage22Item4228BuyButton, giftshopcatalogPage22Item5109BuyButton, giftshopcatalogPage22Item5108BuyButton, giftshopcatalogPage22SecretButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage23, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage23Item1420BuyButton, giftshopcatalogPage23Item4634BuyButton, giftshopcatalogPage23Item1417BuyButton, giftshopcatalogPage23Item2065BuyButton, giftshopcatalogPage23Item4630BuyButton, giftshopcatalogPage23Item3125BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage24, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage24Item1418BuyButton, giftshopcatalogPage24Item4631BuyButton, giftshopcatalogPage24Item5155BuyButton, giftshopcatalogPage24Item1416BuyButton, giftshopcatalogPage24Item4628BuyButton, giftshopcatalogPage24Item5154BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage25, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage25Item4632BuyButton, giftshopcatalogPage25Item1419BuyButton, giftshopcatalogPage25Item2066BuyButton, giftshopcatalogPage25Item4633BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage26, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage26Item1576BuyButton, giftshopcatalogPage26Item4830BuyButton, giftshopcatalogPage26Item1578BuyButton, giftshopcatalogPage26Item4832BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage27, giftshopcatalogCloseButton2, giftshopcatalogPreviousButton1, giftshopcatalogNextButton2, giftshopcatalogPage27Item7188BuyButton, giftshopcatalogPage27Item7148BuyButton, giftshopcatalogPage27Item514BuyButton, giftshopcatalogPage27Item533BuyButton, giftshopcatalogPage27Item502BuyButton, giftshopcatalogPage27Item7096BuyButton, giftshopcatalogPage27Item504BuyButton, giftshopcatalogPage27Item538BuyButton, giftshopcatalogPage27Item529BuyButton, giftshopcatalogPage27Item505BuyButton, giftshopcatalogPage27Item500BuyButton, giftshopcatalogPage27Item535BuyButton, giftshopcatalogPage27Item525BuyButton, giftshopcatalogPage27Item506BuyButton, giftshopcatalogPage27Item536BuyButton, giftshopcatalogPage27Item540BuyButton, giftshopcatalogPage27Item507BuyButton, giftshopcatalogPage27Item542BuyButton, giftshopcatalogPage27Item546BuyButton, giftshopcatalogPage27Item548BuyButton, giftshopcatalogPage27Item530BuyButton, giftshopcatalogPage27Item508BuyButton, giftshopcatalogPage27Item521BuyButton, giftshopcatalogPage27Item516BuyButton, giftshopcatalogPage27Item544BuyButton, giftshopcatalogPage27Item515BuyButton, giftshopcatalogPage27Item523BuyButton, giftshopcatalogPage27Item519BuyButton, giftshopcatalogPage27Item541BuyButton, giftshopcatalogPage27Item503BuyButton, giftshopcatalogPage27Item510BuyButton, giftshopcatalogPage27Item509BuyButton, giftshopcatalogPage27Item545BuyButton, giftshopcatalogPage27Item531BuyButton, giftshopcatalogPage27Item527BuyButton, giftshopcatalogPage27Item524BuyButton, giftshopcatalogPage27Item501BuyButton, giftshopcatalogPage27Item511BuyButton, giftshopcatalogPage27Item528BuyButton, giftshopcatalogPage27Item534BuyButton, giftshopcatalogPage27Item512BuyButton, giftshopcatalogPage27Item520BuyButton, giftshopcatalogPage27Item547BuyButton, giftshopcatalogPage27Item522BuyButton, giftshopcatalogPage27Item543BuyButton, giftshopcatalogPage27Item7095BuyButton, giftshopcatalogPage27Item513BuyButton, giftshopcatalogPage27Item537BuyButton, giftshopcatalogPage27Item517BuyButton, giftshopcatalogPage27Item526BuyButton, giftshopcatalogPage27Item518BuyButton, giftshopcatalogPage27Item539BuyButton, giftshopcatalogPage27Item7182BuyButton, giftshopcatalogPage27Item7183BuyButton, giftshopcatalogPage27Item7184BuyButton, giftshopcatalogPage27Item7185BuyButton, giftshopcatalogPage27Item7187BuyButton, giftshopcatalogPage27Item7186BuyButton, giftshopcatalogPage27Item7189BuyButton, giftshopcatalogCoins, giftshopcatalogCoinsText],
			[giftshopcatalogPage28, giftshopcatalogCloseButton3, giftshopcatalogPreviousButton2]
		];

		const secrets = {
			2: [giftshopcatalogSecretOverlay, giftshopcatalogSecret2, giftshopcatalogSecret2Item5132BuyButton, giftshopcatalogSecretCloseButton],
			3: [giftshopcatalogSecretOverlay, giftshopcatalogSecret3, giftshopcatalogSecret3Item5196BuyButton, giftshopcatalogSecretCloseButton],
			4: [giftshopcatalogSecretOverlay, giftshopcatalogSecret4, giftshopcatalogSecret4Item368BuyButton, giftshopcatalogSecretCloseButton],
			5: [giftshopcatalogSecretOverlay, giftshopcatalogSecret5, giftshopcatalogSecret5Item4638BuyButton, giftshopcatalogSecretCloseButton],
			6: [giftshopcatalogSecretOverlay, giftshopcatalogSecret6, giftshopcatalogSecret6Item3229BuyButton, giftshopcatalogSecretCloseButton],
			7: [giftshopcatalogSecretOverlay, giftshopcatalogSecret7, giftshopcatalogSecret7Item6256BuyButton, giftshopcatalogSecretCloseButton],
			8: [giftshopcatalogSecretOverlay, giftshopcatalogSecret8, giftshopcatalogSecret8Item6257BuyButton, giftshopcatalogSecretCloseButton],
			9: [giftshopcatalogSecretOverlay, giftshopcatalogSecret9, giftshopcatalogSecret9Item24277BuyButton, giftshopcatalogSecretCloseButton],
			10: [giftshopcatalogSecretOverlay, giftshopcatalogSecret10, giftshopcatalogSecret10Item24278BuyButton, giftshopcatalogSecretCloseButton],
			11: [giftshopcatalogSecretOverlay, giftshopcatalogSecret11, giftshopcatalogSecret11Item21001BuyButton, giftshopcatalogSecretCloseButton],
			12: [giftshopcatalogSecretOverlay, giftshopcatalogSecret12, giftshopcatalogSecret12Item21000BuyButton, giftshopcatalogSecretCloseButton],
			13: [giftshopcatalogSecretOverlay, giftshopcatalogSecret13, giftshopcatalogSecret13Item21015BuyButton, giftshopcatalogSecretCloseButton]
		};

		// Setting all interactives sprites starts here
		giftshopcatalogOverlay.setInteractive();
		giftshopcatalogSecretOverlay.setInteractive();
		giftshopcatalogNextButton1.setInteractive({ useHandCursor: true });
		giftshopcatalogCloseButton1.setInteractive({ useHandCursor: true });
		giftshopcatalogCloseButton2.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item1BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item2BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item3BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item4BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item5BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item6BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item7BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item8BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item9BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item10BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item11BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item12BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item13BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item15BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage2Item16BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPreviousButton1.setInteractive({ useHandCursor: true });
		giftshopcatalogNextButton2.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9300BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9301BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9129BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9148BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9298BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9299BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9248BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage3Item9264BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview1Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview2Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview3Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview4Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview5Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview6Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Preview7Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item210BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item1539BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item717BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item3154BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item713BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item653BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage4Item203BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage5Item21020BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage5Item24303BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage5Item5527BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage5SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage6Item21016BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage6Item24300BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage6Item5528BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage6SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item21019BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item24304BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item6262BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item5526BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item6261BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item21017BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7Item24302BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage7SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item24044BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item1786BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item376BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item5205BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item2075BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item4914BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item3217BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item6150BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item2125BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Item1836BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Secret12Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage8Secret13Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage9Item1139BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage9Item4738BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage9Item358BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage9Item1497BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage9Item4739BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage9Item6208BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage10EyesBuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage10Item4011BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage12Item21002BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage12Item24279BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage13Item24280BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage13Item1725BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage13SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage14Item21007BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage14Item21006BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage14Item21008BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage14Item24293BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage14Item1722BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage15Item21004BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage15Item21003BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage15Item21005BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage15Item24294BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage15Item1721BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage16Item21009BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage16Item21010BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage16Item24291BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage16Item24292BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24281BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24282BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24283BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24284BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24285BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24286BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24287BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24288BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24289BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage17Item24290BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item1239BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item1759BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item1259BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item5229BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item5197BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item5110BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item6171BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage18Item6204BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage19Item1774BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage19Item1775BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage19Item1782BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage19Item24036BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage19Item24039BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage19SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item1083BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item1776BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item4119BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item6035BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item5423BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item6260BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item4660BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage20Item24299BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage21Item1154BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage21Item1157BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage21Item4231BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage21Item6216BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage21Item24040BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage21SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage22Item1153BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage22Item4388BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage22Item4228BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage22Item5109BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage22Item5108BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage22SecretButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage23Item1420BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage23Item4634BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage23Item1417BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage23Item2065BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage23Item4630BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage23Item3125BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage24Item1418BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage24Item4631BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage24Item5155BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage24Item1416BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage24Item4628BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage24Item5154BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage25Item4632BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage25Item1419BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage25Item2066BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage25Item4633BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage26Item1576BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage26Item4830BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage26Item1578BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage26Item4832BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7188BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7148BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item514BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item533BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item502BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7096BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item504BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item538BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item529BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item505BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item500BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item535BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item525BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item506BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item536BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item540BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item507BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item542BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item546BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item548BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item530BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item508BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item521BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item516BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item544BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item515BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item523BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item519BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item541BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item503BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item510BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item509BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item545BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item531BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item527BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item524BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item501BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item511BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item528BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item534BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item512BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item520BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item547BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item522BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item543BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7095BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item513BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item537BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item517BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item526BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item518BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item539BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7182BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7183BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7184BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7185BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7187BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7186BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage27Item7189BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogCloseButton3.setInteractive({ useHandCursor: true });
		giftshopcatalogPreviousButton2.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret2Item5132BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret3Item5196BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret4Item368BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret5Item4638BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret6Item3229BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret7Item6256BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret8Item6257BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret9Item24277BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret10Item24278BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret11Item21001BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret12Item21000BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecret13Item21015BuyButton.setInteractive({ useHandCursor: true });
		giftshopcatalogSecretCloseButton.setInteractive({ useHandCursor: true });
		giftshopcatalogPage10EyesStyle1Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage10EyesStyle2Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage10EyesStyle3Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage10EyesStyle4Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieColour0Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieColour1Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieColour2Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieColour3Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieColour4Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieDesign0Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieDesign1Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieDesign2Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieDesign3Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieDesign4Button.setInteractive({ useHandCursor: true });
		giftshopcatalogPage11HoodieBuyButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		giftshopcatalogPage2Item1BuyButton.on("pointerup", () => {
			// TODO: buy item 1
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item2BuyButton.on("pointerup", () => {
			// TODO: buy item 2
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item3BuyButton.on("pointerup", () => {
			// TODO: buy item 3
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item4BuyButton.on("pointerup", () => {
			// TODO: buy item 4
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item5BuyButton.on("pointerup", () => {
			// TODO: buy item 5
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item6BuyButton.on("pointerup", () => {
			// TODO: buy item 6
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item7BuyButton.on("pointerup", () => {
			// TODO: buy item 7
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item8BuyButton.on("pointerup", () => {
			// TODO: buy item 8
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item9BuyButton.on("pointerup", () => {
			// TODO: buy item 9
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item10BuyButton.on("pointerup", () => {
			// TODO: buy item 10
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item11BuyButton.on("pointerup", () => {
			// TODO: buy item 11
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item12BuyButton.on("pointerup", () => {
			// TODO: buy item 12
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item13BuyButton.on("pointerup", () => {
			// TODO: buy item 13
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item15BuyButton.on("pointerup", () => {
			// TODO: buy item 15
			showFeatureNotAdded();
		});

		giftshopcatalogPage2Item16BuyButton.on("pointerup", () => {
			// TODO: buy item 16
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9300BuyButton.on("pointerup", () => {
			// TODO: buy item 9300
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9301BuyButton.on("pointerup", () => {
			// TODO: buy item 9301
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9129BuyButton.on("pointerup", () => {
			// TODO: buy item 9129
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9148BuyButton.on("pointerup", () => {
			// TODO: buy item 9148
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9298BuyButton.on("pointerup", () => {
			// TODO: buy item 9298
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9299BuyButton.on("pointerup", () => {
			// TODO: buy item 9299
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9248BuyButton.on("pointerup", () => {
			// TODO: buy item 9248
			showFeatureNotAdded();
		});

		giftshopcatalogPage3Item9264BuyButton.on("pointerup", () => {
			// TODO: buy item 9264
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item210BuyButton.on("pointerup", () => {
			// TODO: buy item 210
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item1539BuyButton.on("pointerup", () => {
			// TODO: buy item 1539
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item717BuyButton.on("pointerup", () => {
			// TODO: buy item 717
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item3154BuyButton.on("pointerup", () => {
			// TODO: buy item 3154
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item713BuyButton.on("pointerup", () => {
			// TODO: buy item 713
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item653BuyButton.on("pointerup", () => {
			// TODO: buy item 653
			showFeatureNotAdded();
		});

		giftshopcatalogPage4Item203BuyButton.on("pointerup", () => {
			// TODO: buy item 203
			showFeatureNotAdded();
		});

		giftshopcatalogPage5Item21020BuyButton.on("pointerup", () => {
			// TODO: buy item 21020
			showFeatureNotAdded();
		});

		giftshopcatalogPage5Item24303BuyButton.on("pointerup", () => {
			// TODO: buy item 24303
			showFeatureNotAdded();
		});

		giftshopcatalogPage5Item5527BuyButton.on("pointerup", () => {
			// TODO: buy item 5527
			showFeatureNotAdded();
		});

		giftshopcatalogPage6Item21016BuyButton.on("pointerup", () => {
			// TODO: buy item 21016
			showFeatureNotAdded();
		});

		giftshopcatalogPage6Item24300BuyButton.on("pointerup", () => {
			// TODO: buy item 24300
			showFeatureNotAdded();
		});

		giftshopcatalogPage6Item5528BuyButton.on("pointerup", () => {
			// TODO: buy item 5528
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item21019BuyButton.on("pointerup", () => {
			// TODO: buy item 21019
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item24304BuyButton.on("pointerup", () => {
			// TODO: buy item 24304
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item6262BuyButton.on("pointerup", () => {
			// TODO: buy item 6262
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item5526BuyButton.on("pointerup", () => {
			// TODO: buy item 5526
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item6261BuyButton.on("pointerup", () => {
			// TODO: buy item 6261
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item21017BuyButton.on("pointerup", () => {
			// TODO: buy item 21017
			showFeatureNotAdded();
		});

		giftshopcatalogPage7Item24302BuyButton.on("pointerup", () => {
			// TODO: buy item 24302
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item24044BuyButton.on("pointerup", () => {
			// TODO: buy item 24044
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item1786BuyButton.on("pointerup", () => {
			// TODO: buy item 1786
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item376BuyButton.on("pointerup", () => {
			// TODO: buy item 376
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item5205BuyButton.on("pointerup", () => {
			// TODO: buy item 5205
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item2075BuyButton.on("pointerup", () => {
			// TODO: buy item 2075
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item4914BuyButton.on("pointerup", () => {
			// TODO: buy item 4914
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item3217BuyButton.on("pointerup", () => {
			// TODO: buy item 3217
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item6150BuyButton.on("pointerup", () => {
			// TODO: buy item 6150
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item2125BuyButton.on("pointerup", () => {
			// TODO: buy item 2125
			showFeatureNotAdded();
		});

		giftshopcatalogPage8Item1836BuyButton.on("pointerup", () => {
			// TODO: buy item 1836
			showFeatureNotAdded();
		});

		giftshopcatalogPage9Item1139BuyButton.on("pointerup", () => {
			// TODO: buy item 1139
			showFeatureNotAdded();
		});

		giftshopcatalogPage9Item4738BuyButton.on("pointerup", () => {
			// TODO: buy item 4738
			showFeatureNotAdded();
		});

		giftshopcatalogPage9Item358BuyButton.on("pointerup", () => {
			// TODO: buy item 358
			showFeatureNotAdded();
		});

		giftshopcatalogPage9Item1497BuyButton.on("pointerup", () => {
			// TODO: buy item 1497
			showFeatureNotAdded();
		});

		giftshopcatalogPage9Item4739BuyButton.on("pointerup", () => {
			// TODO: buy item 4739
			showFeatureNotAdded();
		});

		giftshopcatalogPage9Item6208BuyButton.on("pointerup", () => {
			// TODO: buy item 6208
			showFeatureNotAdded();
		});

		giftshopcatalogPage10EyesBuyButton.on("pointerup", () => {
			// TODO: buy EYES_ITEMS[giftshopcatalog_eyes_styles.colour]
		});

		giftshopcatalogPage10Item4011BuyButton.on("pointerup", () => {
			// TODO: buy item 4011
			showFeatureNotAdded();
		});

		giftshopcatalogPage12Item21002BuyButton.on("pointerup", () => {
			// TODO: buy item 21002
			showFeatureNotAdded();
		});

		giftshopcatalogPage12Item24279BuyButton.on("pointerup", () => {
			// TODO: buy item 24279
			showFeatureNotAdded();
		});

		giftshopcatalogPage13Item24280BuyButton.on("pointerup", () => {
			// TODO: buy item 24280
			showFeatureNotAdded();
		});

		giftshopcatalogPage13Item1725BuyButton.on("pointerup", () => {
			// TODO: buy item 1725
			showFeatureNotAdded();
		});

		giftshopcatalogPage14Item21007BuyButton.on("pointerup", () => {
			// TODO: buy item 21007
			showFeatureNotAdded();
		});

		giftshopcatalogPage14Item21006BuyButton.on("pointerup", () => {
			// TODO: buy item 21006
			showFeatureNotAdded();
		});

		giftshopcatalogPage14Item21008BuyButton.on("pointerup", () => {
			// TODO: buy item 21008
			showFeatureNotAdded();
		});

		giftshopcatalogPage14Item24293BuyButton.on("pointerup", () => {
			// TODO: buy item 24293
			showFeatureNotAdded();
		});

		giftshopcatalogPage14Item1722BuyButton.on("pointerup", () => {
			// TODO: buy item 1722
			showFeatureNotAdded();
		});

		giftshopcatalogPage15Item21004BuyButton.on("pointerup", () => {
			// TODO: buy item 21004
			showFeatureNotAdded();
		});

		giftshopcatalogPage15Item21003BuyButton.on("pointerup", () => {
			// TODO: buy item 21003
			showFeatureNotAdded();
		});

		giftshopcatalogPage15Item21005BuyButton.on("pointerup", () => {
			// TODO: buy item 21005
			showFeatureNotAdded();
		});

		giftshopcatalogPage15Item24294BuyButton.on("pointerup", () => {
			// TODO: buy item 24294
			showFeatureNotAdded();
		});

		giftshopcatalogPage15Item1721BuyButton.on("pointerup", () => {
			// TODO: buy item 1721
			showFeatureNotAdded();
		});

		giftshopcatalogPage16Item21009BuyButton.on("pointerup", () => {
			// TODO: buy item 21009
			showFeatureNotAdded();
		});

		giftshopcatalogPage16Item21010BuyButton.on("pointerup", () => {
			// TODO: buy item 21010
			showFeatureNotAdded();
		});

		giftshopcatalogPage16Item24291BuyButton.on("pointerup", () => {
			// TODO: buy item 24291
			showFeatureNotAdded();
		});

		giftshopcatalogPage16Item24292BuyButton.on("pointerup", () => {
			// TODO: buy item 24292
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24281BuyButton.on("pointerup", () => {
			// TODO: buy item 24281
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24282BuyButton.on("pointerup", () => {
			// TODO: buy item 24282
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24283BuyButton.on("pointerup", () => {
			// TODO: buy item 24283
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24284BuyButton.on("pointerup", () => {
			// TODO: buy item 24284
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24285BuyButton.on("pointerup", () => {
			// TODO: buy item 24285
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24286BuyButton.on("pointerup", () => {
			// TODO: buy item 24286
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24287BuyButton.on("pointerup", () => {
			// TODO: buy item 24287
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24288BuyButton.on("pointerup", () => {
			// TODO: buy item 24288
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24289BuyButton.on("pointerup", () => {
			// TODO: buy item 24289
			showFeatureNotAdded();
		});

		giftshopcatalogPage17Item24290BuyButton.on("pointerup", () => {
			// TODO: buy item 24290
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item1239BuyButton.on("pointerup", () => {
			// TODO: buy item 1239
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item1759BuyButton.on("pointerup", () => {
			// TODO: buy item 1759
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item1259BuyButton.on("pointerup", () => {
			// TODO: buy item 1259
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item5229BuyButton.on("pointerup", () => {
			// TODO: buy item 5229
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item5197BuyButton.on("pointerup", () => {
			// TODO: buy item 5197
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item5110BuyButton.on("pointerup", () => {
			// TODO: buy item 5110
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item6171BuyButton.on("pointerup", () => {
			// TODO: buy item 6171
			showFeatureNotAdded();
		});

		giftshopcatalogPage18Item6204BuyButton.on("pointerup", () => {
			// TODO: buy item 6204
			showFeatureNotAdded();
		});

		giftshopcatalogPage19Item1774BuyButton.on("pointerup", () => {
			// TODO: buy item 1774
			showFeatureNotAdded();
		});

		giftshopcatalogPage19Item1775BuyButton.on("pointerup", () => {
			// TODO: buy item 1775
			showFeatureNotAdded();
		});

		giftshopcatalogPage19Item1782BuyButton.on("pointerup", () => {
			// TODO: buy item 1782
			showFeatureNotAdded();
		});

		giftshopcatalogPage19Item24036BuyButton.on("pointerup", () => {
			// TODO: buy item 24036
			showFeatureNotAdded();
		});

		giftshopcatalogPage19Item24039BuyButton.on("pointerup", () => {
			// TODO: buy item 24039
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item1083BuyButton.on("pointerup", () => {
			// TODO: buy item 1083
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item1776BuyButton.on("pointerup", () => {
			// TODO: buy item 1776
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item4119BuyButton.on("pointerup", () => {
			// TODO: buy item 4119
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item6035BuyButton.on("pointerup", () => {
			// TODO: buy item 6035
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item5423BuyButton.on("pointerup", () => {
			// TODO: buy item 5423
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item6260BuyButton.on("pointerup", () => {
			// TODO: buy item 6260
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item4660BuyButton.on("pointerup", () => {
			// TODO: buy item 4660
			showFeatureNotAdded();
		});

		giftshopcatalogPage20Item24299BuyButton.on("pointerup", () => {
			// TODO: buy item 24299
			showFeatureNotAdded();
		});

		giftshopcatalogPage21Item1154BuyButton.on("pointerup", () => {
			// TODO: buy item 1154
			showFeatureNotAdded();
		});

		giftshopcatalogPage21Item1157BuyButton.on("pointerup", () => {
			// TODO: buy item 1157
			showFeatureNotAdded();
		});

		giftshopcatalogPage21Item4231BuyButton.on("pointerup", () => {
			// TODO: buy item 4231
			showFeatureNotAdded();
		});

		giftshopcatalogPage21Item6216BuyButton.on("pointerup", () => {
			// TODO: buy item 6216
			showFeatureNotAdded();
		});

		giftshopcatalogPage21Item24040BuyButton.on("pointerup", () => {
			// TODO: buy item 24040
			showFeatureNotAdded();
		});

		giftshopcatalogPage22Item1153BuyButton.on("pointerup", () => {
			// TODO: buy item 1153
			showFeatureNotAdded();
		});

		giftshopcatalogPage22Item4388BuyButton.on("pointerup", () => {
			// TODO: buy item 4388
			showFeatureNotAdded();
		});

		giftshopcatalogPage22Item4228BuyButton.on("pointerup", () => {
			// TODO: buy item 4228
			showFeatureNotAdded();
		});

		giftshopcatalogPage22Item5109BuyButton.on("pointerup", () => {
			// TODO: buy item 5109
			showFeatureNotAdded();
		});

		giftshopcatalogPage22Item5108BuyButton.on("pointerup", () => {
			// TODO: buy item 5108
			showFeatureNotAdded();
		});

		giftshopcatalogPage23Item1420BuyButton.on("pointerup", () => {
			// TODO: buy item 1420
			showFeatureNotAdded();
		});

		giftshopcatalogPage23Item4634BuyButton.on("pointerup", () => {
			// TODO: buy item 4634
			showFeatureNotAdded();
		});

		giftshopcatalogPage23Item1417BuyButton.on("pointerup", () => {
			// TODO: buy item 1417
			showFeatureNotAdded();
		});

		giftshopcatalogPage23Item2065BuyButton.on("pointerup", () => {
			// TODO: buy item 2065
			showFeatureNotAdded();
		});

		giftshopcatalogPage23Item4630BuyButton.on("pointerup", () => {
			// TODO: buy item 4630
			showFeatureNotAdded();
		});

		giftshopcatalogPage23Item3125BuyButton.on("pointerup", () => {
			// TODO: buy item 3125
			showFeatureNotAdded();
		});

		giftshopcatalogPage24Item1418BuyButton.on("pointerup", () => {
			// TODO: buy item 1418
			showFeatureNotAdded();
		});

		giftshopcatalogPage24Item4631BuyButton.on("pointerup", () => {
			// TODO: buy item 4631
			showFeatureNotAdded();
		});

		giftshopcatalogPage24Item5155BuyButton.on("pointerup", () => {
			// TODO: buy item 5155
			showFeatureNotAdded();
		});

		giftshopcatalogPage24Item1416BuyButton.on("pointerup", () => {
			// TODO: buy item 1416
			showFeatureNotAdded();
		});

		giftshopcatalogPage24Item4628BuyButton.on("pointerup", () => {
			// TODO: buy item 4628
			showFeatureNotAdded();
		});

		giftshopcatalogPage24Item5154BuyButton.on("pointerup", () => {
			// TODO: buy item 5154
			showFeatureNotAdded();
		});

		giftshopcatalogPage25Item4632BuyButton.on("pointerup", () => {
			// TODO: buy item 4632
			showFeatureNotAdded();
		});

		giftshopcatalogPage25Item1419BuyButton.on("pointerup", () => {
			// TODO: buy item 1419
			showFeatureNotAdded();
		});

		giftshopcatalogPage25Item2066BuyButton.on("pointerup", () => {
			// TODO: buy item 2066
			showFeatureNotAdded();
		});

		giftshopcatalogPage25Item4633BuyButton.on("pointerup", () => {
			// TODO: buy item 4633
			showFeatureNotAdded();
		});

		giftshopcatalogPage26Item1576BuyButton.on("pointerup", () => {
			// TODO: buy item 1576
			showFeatureNotAdded();
		});

		giftshopcatalogPage26Item4830BuyButton.on("pointerup", () => {
			// TODO: buy item 4830
			showFeatureNotAdded();
		});

		giftshopcatalogPage26Item1578BuyButton.on("pointerup", () => {
			// TODO: buy item 1578
			showFeatureNotAdded();
		});

		giftshopcatalogPage26Item4832BuyButton.on("pointerup", () => {
			// TODO: buy item 4832
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7188BuyButton.on("pointerup", () => {
			// TODO: buy item 7188
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7148BuyButton.on("pointerup", () => {
			// TODO: buy item 7148
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item514BuyButton.on("pointerup", () => {
			// TODO: buy item 514
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item533BuyButton.on("pointerup", () => {
			// TODO: buy item 533
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item502BuyButton.on("pointerup", () => {
			// TODO: buy item 502
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7096BuyButton.on("pointerup", () => {
			// TODO: buy item 7096
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item504BuyButton.on("pointerup", () => {
			// TODO: buy item 504
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item538BuyButton.on("pointerup", () => {
			// TODO: buy item 538
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item529BuyButton.on("pointerup", () => {
			// TODO: buy item 529
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item505BuyButton.on("pointerup", () => {
			// TODO: buy item 505
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item500BuyButton.on("pointerup", () => {
			// TODO: buy item 500
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item535BuyButton.on("pointerup", () => {
			// TODO: buy item 535
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item525BuyButton.on("pointerup", () => {
			// TODO: buy item 525
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item506BuyButton.on("pointerup", () => {
			// TODO: buy item 506
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item536BuyButton.on("pointerup", () => {
			// TODO: buy item 536
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item540BuyButton.on("pointerup", () => {
			// TODO: buy item 540
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item507BuyButton.on("pointerup", () => {
			// TODO: buy item 507
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item542BuyButton.on("pointerup", () => {
			// TODO: buy item 542
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item546BuyButton.on("pointerup", () => {
			// TODO: buy item 546
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item548BuyButton.on("pointerup", () => {
			// TODO: buy item 548
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item530BuyButton.on("pointerup", () => {
			// TODO: buy item 530
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item508BuyButton.on("pointerup", () => {
			// TODO: buy item 508
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item521BuyButton.on("pointerup", () => {
			// TODO: buy item 521
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item516BuyButton.on("pointerup", () => {
			// TODO: buy item 516
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item544BuyButton.on("pointerup", () => {
			// TODO: buy item 544
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item515BuyButton.on("pointerup", () => {
			// TODO: buy item 515
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item523BuyButton.on("pointerup", () => {
			// TODO: buy item 523
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item519BuyButton.on("pointerup", () => {
			// TODO: buy item 519
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item541BuyButton.on("pointerup", () => {
			// TODO: buy item 541
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item503BuyButton.on("pointerup", () => {
			// TODO: buy item 503
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item510BuyButton.on("pointerup", () => {
			// TODO: buy item 510
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item509BuyButton.on("pointerup", () => {
			// TODO: buy item 509
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item545BuyButton.on("pointerup", () => {
			// TODO: buy item 545
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item531BuyButton.on("pointerup", () => {
			// TODO: buy item 531
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item527BuyButton.on("pointerup", () => {
			// TODO: buy item 527
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item524BuyButton.on("pointerup", () => {
			// TODO: buy item 524
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item501BuyButton.on("pointerup", () => {
			// TODO: buy item 501
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item511BuyButton.on("pointerup", () => {
			// TODO: buy item 511
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item528BuyButton.on("pointerup", () => {
			// TODO: buy item 528
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item534BuyButton.on("pointerup", () => {
			// TODO: buy item 534
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item512BuyButton.on("pointerup", () => {
			// TODO: buy item 512
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item520BuyButton.on("pointerup", () => {
			// TODO: buy item 520
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item547BuyButton.on("pointerup", () => {
			// TODO: buy item 547
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item522BuyButton.on("pointerup", () => {
			// TODO: buy item 522
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item543BuyButton.on("pointerup", () => {
			// TODO: buy item 543
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7095BuyButton.on("pointerup", () => {
			// TODO: buy item 7095
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item513BuyButton.on("pointerup", () => {
			// TODO: buy item 513
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item537BuyButton.on("pointerup", () => {
			// TODO: buy item 537
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item517BuyButton.on("pointerup", () => {
			// TODO: buy item 517
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item526BuyButton.on("pointerup", () => {
			// TODO: buy item 526
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item518BuyButton.on("pointerup", () => {
			// TODO: buy item 518
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item539BuyButton.on("pointerup", () => {
			// TODO: buy item 539
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7182BuyButton.on("pointerup", () => {
			// TODO: buy item 7182
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7183BuyButton.on("pointerup", () => {
			// TODO: buy item 7183
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7184BuyButton.on("pointerup", () => {
			// TODO: buy item 7184
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7185BuyButton.on("pointerup", () => {
			// TODO: buy item 7185
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7187BuyButton.on("pointerup", () => {
			// TODO: buy item 7187
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7186BuyButton.on("pointerup", () => {
			// TODO: buy item 7186
			showFeatureNotAdded();
		});

		giftshopcatalogPage27Item7189BuyButton.on("pointerup", () => {
			// TODO: buy item 7189
			showFeatureNotAdded();
		});

		giftshopcatalogSecret2Item5132BuyButton.on("pointerup", () => {
			// TODO: buy item 5132
			showFeatureNotAdded();
		});

		giftshopcatalogSecret3Item5196BuyButton.on("pointerup", () => {
			// TODO: buy item 5196
			showFeatureNotAdded();
		});

		giftshopcatalogSecret4Item368BuyButton.on("pointerup", () => {
			// TODO: buy item 368
			showFeatureNotAdded();
		});

		giftshopcatalogSecret5Item4638BuyButton.on("pointerup", () => {
			// TODO: buy item 4638
			showFeatureNotAdded();
		});

		giftshopcatalogSecret6Item3229BuyButton.on("pointerup", () => {
			// TODO: buy item 3229
			showFeatureNotAdded();
		});

		giftshopcatalogSecret7Item6256BuyButton.on("pointerup", () => {
			// TODO: buy item 6256
			showFeatureNotAdded();
		});

		giftshopcatalogSecret8Item6257BuyButton.on("pointerup", () => {
			// TODO: buy item 6257
			showFeatureNotAdded();
		});

		giftshopcatalogSecret9Item24277BuyButton.on("pointerup", () => {
			// TODO: buy item 24277
			showFeatureNotAdded();
		});

		giftshopcatalogSecret10Item24278BuyButton.on("pointerup", () => {
			// TODO: buy item 24278
			showFeatureNotAdded();
		});

		giftshopcatalogSecret11Item21001BuyButton.on("pointerup", () => {
			// TODO: buy item 21001
			showFeatureNotAdded();
		});

		giftshopcatalogSecret12Item21000BuyButton.on("pointerup", () => {
			// TODO: buy item 21000
			showFeatureNotAdded();
		});

		giftshopcatalogSecret13Item21015BuyButton.on("pointerup", () => {
			// TODO: buy item 21015
			showFeatureNotAdded();
		});

		giftshopcatalogPage5SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 9);
		});

		giftshopcatalogPage6SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 10);
		});

		giftshopcatalogPage7SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 11);
		});

		giftshopcatalogPage8Secret13Button.on("pointerup", () => {
			showCatalogSecret(secrets, 13);
		});

		giftshopcatalogPage8Secret12Button.on("pointerup", () => {
			showCatalogSecret(secrets, 12);
		});

		giftshopcatalogPage11SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 2);
		});

		giftshopcatalogPage13SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 3);
		});

		giftshopcatalogPage19SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 4);
		});

		giftshopcatalogPage21SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 2);
		});

		giftshopcatalogPage22SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 5);
		});

		giftshopcatalogSecretCloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		giftshopcatalogCloseButton1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopcatalogCloseButton2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopcatalogCloseButton3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopcatalogNextButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		giftshopcatalogNextButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		giftshopcatalogPreviousButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		giftshopcatalogPreviousButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		giftshopcatalogPage10EyesStyle1Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogEyesStyles, "1");
		});

		giftshopcatalogPage10EyesStyle2Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogEyesStyles, "2");
		});

		giftshopcatalogPage10EyesStyle3Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogEyesStyles, "3");
		});

		giftshopcatalogPage10EyesStyle4Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogEyesStyles, "4");
		});

		giftshopcatalogPage11HoodieColour0Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, 0, null);
		});

		giftshopcatalogPage11HoodieColour1Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, 1, null);
		});

		giftshopcatalogPage11HoodieColour2Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, 2, null);
		});

		giftshopcatalogPage11HoodieColour3Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, 3, null);
		});

		giftshopcatalogPage11HoodieColour4Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, 4, null);
		});

		giftshopcatalogPage11HoodieDesign0Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, null, 0);
		});

		giftshopcatalogPage11HoodieDesign1Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, null, 1);
		});

		giftshopcatalogPage11HoodieDesign2Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, null, 2);
		});

		giftshopcatalogPage11HoodieDesign3Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, null, 3);
		});

		giftshopcatalogPage11HoodieDesign4Button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalogHoodieDesigns, null, 4);
		});

		giftshopcatalogPage11HoodieBuyButton.on("pointerup", () => {
			// TODO: buy HOODIE_ITEMS[giftshopcatalog_hoodie_designs.hoodieColour][giftshopcatalog_hoodie_designs.hoodieDesign]
		});

		giftshopcatalogPage2Item1BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "1");
		});

		giftshopcatalogPage2Item2BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "2");
		});

		giftshopcatalogPage2Item3BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "3");
		});

		giftshopcatalogPage2Item4BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "4");
		});

		giftshopcatalogPage2Item5BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "5");
		});

		giftshopcatalogPage2Item6BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "6");
		});

		giftshopcatalogPage2Item7BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "7");
		});

		giftshopcatalogPage2Item8BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "8");
		});

		giftshopcatalogPage2Item9BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "9");
		});

		giftshopcatalogPage2Item10BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "10");
		});

		giftshopcatalogPage2Item11BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "11");
		});

		giftshopcatalogPage2Item12BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "12");
		});

		giftshopcatalogPage2Item13BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "13");
		});

		giftshopcatalogPage2Item15BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "15");
		});

		giftshopcatalogPage2Item16BuyButton.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogPenguinColours, "16");
		});

		giftshopcatalogPage4Preview1Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "1");
		});

		giftshopcatalogPage4Preview2Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "2");
		});

		giftshopcatalogPage4Preview3Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "3");
		});

		giftshopcatalogPage4Preview4Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "4");
		});

		giftshopcatalogPage4Preview5Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "5");
		});

		giftshopcatalogPage4Preview6Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "6");
		});

		giftshopcatalogPage4Preview7Button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalogGreenPreviews, "7");
		});

		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_GIFT_SHOP);
	}
}
